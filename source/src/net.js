// Liaison entre téléphones : un mini client MQTT (QoS 0) sur WebSocket.
// Chaque message part par plusieurs relais publics à la fois et les doublons sont
// ignorés : la partie continue si un relais tombe, et le plus rapide gagne.
const RELAYS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt']; // le dernier passe par le port 443, le seul ouvert sur beaucoup de wifi d'hôtel
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
const forced = local && new URLSearchParams(location.search).get('relay');
const enc = new TextEncoder(), dec = new TextDecoder();

const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
function packet(type, body) {
  const len = []; let n = body.length;
  do { let d = n % 128; n = n >> 7; if (n) d |= 128; len.push(d); } while (n);
  const out = new Uint8Array(1 + len.length + body.length);
  out[0] = type; out.set(len, 1); out.set(body, 1 + len.length);
  return out;
}

class Relay {
  constructor(url, topic, onText, onState) {
    Object.assign(this, { url, topic, onText, onState, ready: false, wait: 500, closed: false });
    this.open();
  }
  open() {
    if (this.closed) return;
    this.buf = new Uint8Array(0); this.lastIn = Date.now();
    let ws;
    try { ws = this.ws = new WebSocket(this.url, 'mqtt'); } catch { return this.retry(); }
    ws.binaryType = 'arraybuffer';
    ws.onopen = () => ws.send(packet(0x10, [...str('MQTT'), 4, 2, 0, 30, ...str('tg' + Math.random().toString(36).slice(2, 14))]));
    ws.onmessage = e => { if (this.ws === ws) this.read(new Uint8Array(e.data)); };
    ws.onclose = () => { if (this.ws === ws) this.retry(); };
    clearInterval(this.beat);
    this.beat = setInterval(() => {
      if (Date.now() - this.lastIn > 16000) return this.kick();
      if (this.ready && ws.readyState === 1) ws.send(packet(0xC0, []));
    }, 5000);
  }
  retry() {
    clearInterval(this.beat); clearTimeout(this.timer);
    this.ready = false; this.onState();
    if (this.closed) return;
    this.timer = setTimeout(() => this.open(), this.wait);
    this.wait = Math.min(this.wait * 1.7, 8000);
  }
  // Abandonne la connexion actuelle et en ouvre une autre tout de suite.
  kick() {
    const old = this.ws; this.ws = null; try { old?.close(); } catch {}
    this.wait = 500; clearTimeout(this.timer); clearInterval(this.beat);
    this.ready = false; this.onState(); this.open();
  }
  read(chunk) {
    this.lastIn = Date.now();
    const all = new Uint8Array(this.buf.length + chunk.length);
    all.set(this.buf); all.set(chunk, this.buf.length);
    let p = 0;
    while (p + 2 <= all.length) {
      let q = p + 1, len = 0, mul = 1, b;
      do { if (q >= all.length) { this.buf = all.slice(p); return; } b = all[q++]; len += (b & 127) * mul; mul *= 128; } while (b & 128 && mul < 3e8);
      if (q + len > all.length) break;
      const kind = all[p] >> 4, body = all.subarray(q, q + len);
      if (kind === 2) {
        if (body[1] !== 0) { this.ws.close(); return; }
        this.ws.send(packet(0x82, [0, 1, ...str(this.topic), 0]));
      } else if (kind === 9) { this.ready = true; this.wait = 500; this.onState(); }
      else if (kind === 3) { const t = body[0] << 8 | body[1]; this.onText(dec.decode(body.subarray(2 + t))); }
      p = q + len;
    }
    this.buf = all.slice(p);
  }
  send(text) {
    if (this.ready && this.ws?.readyState === 1 && this.ws.bufferedAmount < 60000)
      this.ws.send(packet(0x30, [...str(this.topic), ...enc.encode(text)]));
  }
  close() { this.closed = true; clearInterval(this.beat); clearTimeout(this.timer); try { this.ws?.close(); } catch {} }
}

export class Room {
  constructor(code, me, onMessage, onState) {
    this.me = me; this.seq = 0; this.run = Math.random().toString(36).slice(2, 6); this.seen = new Set();
    const text = t => {
      let m; try { m = JSON.parse(t); } catch { return; }
      if (!m || typeof m !== 'object' || typeof m.f !== 'string' || m.f === me || m.f.length > 20) return;
      const key = m.f + m.r + m.q;
      if (this.seen.has(key)) return;
      this.seen.add(key); if (this.seen.size > 1500) this.seen = new Set([...this.seen].slice(-500));
      onMessage(m);
    };
    const state = () => onState(this.connected);
    this.relays = [];
    this.relays = (forced ? forced.split(',') : RELAYS).map(u => new Relay(u, 'tournee-generale/v1/' + code, text, state));
    this.wake = () => { if (!document.hidden) this.relays.forEach(r => { if (!r.ready || Date.now() - r.lastIn > 7000) r.kick(); }); };
    document.addEventListener('visibilitychange', this.wake);
    addEventListener('online', this.wake);
  }
  get connected() { return this.relays.some(r => r.ready); }
  send(m) { const t = JSON.stringify({ ...m, f: this.me, r: this.run, q: this.seq++ }); this.relays.forEach(r => r.send(t)); }
  close() {
    document.removeEventListener('visibilitychange', this.wake); removeEventListener('online', this.wake);
    this.relays.forEach(r => r.close());
  }
}

// Lien direct entre deux téléphones (WebRTC), plus rapide que les relais. S'il ne s'ouvre pas,
// la partie continue par les relais : le reste du jeu ne voit pas la différence.
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };
export class Direct {
  constructor(id, host, signal, onMessage) { Object.assign(this, { id, host, signal, onMessage, tries: 0, last: 0 }); if (host) this.offer(); }
  // Un canal peut rester « ouvert » alors que plus rien ne passe (changement de Wi-Fi, réseau coupé) :
  // il ne compte que s'il a reçu quelque chose récemment. Sinon tout repasse par les relais.
  get open() { return this.dc?.readyState === 'open' && performance.now() - this.last < 2200; }
  fresh() { this.close(); const pc = this.pc = new RTCPeerConnection(ICE); pc.ondatachannel = e => this.use(e.channel); return pc; }
  use(dc) { this.dc = dc; dc.onopen = () => { this.last = performance.now(); }; if (dc.readyState === 'open') dc.onopen(); dc.onmessage = e => { this.last = performance.now(); try { this.onMessage(JSON.parse(e.data)); } catch {} }; }
  async full(pc) { if (pc.iceGatheringState !== 'complete') await new Promise(r => { const t = setTimeout(r, 1500); pc.onicegatheringstatechange = () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }; }); return pc.localDescription.sdp; }
  async offer() {
    if (typeof RTCPeerConnection === 'undefined' ) return; this.tries++;
    try { const pc = this.fresh(); this.use(pc.createDataChannel('g', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); const sdp = await this.full(pc); if (this.pc === pc) this.signal({ k: 'o', sdp }); } catch {}
    this.veille();
  }
  // Surveille le lien toute la partie : s'il tombe, on en propose un autre, de moins en moins souvent.
  veille() { clearTimeout(this.timer); if (this.ended) return this.close(); if (this.open) this.tries = 0; this.timer = setTimeout(() => this.open ? this.veille() : this.offer(), this.open ? 3000 : Math.min(60000, 7000 * 1.5 ** this.tries)); }
  async got(m) {
    try { if (m.k === 'o' && !this.host) { const pc = this.fresh(); await pc.setRemoteDescription({ type: 'offer', sdp: String(m.sdp) }); await pc.setLocalDescription(await pc.createAnswer()); const sdp = await this.full(pc); if (this.pc === pc) this.signal({ k: 'a', sdp }); } else if (m.k === 'a' && this.host && this.pc?.signalingState === 'have-local-offer') await this.pc.setRemoteDescription({ type: 'answer', sdp: String(m.sdp) }); } catch {}
  }
  send(text) {
    if (!this.open) { const t = performance.now(); if (this.dc?.readyState === 'open' && t - (this.essai || 0) > 1000) { this.essai = t; try { this.dc.send('0'); } catch {} } return false; } // un petit signe, pour savoir si le lien revit
    if (this.dc.bufferedAmount > 60000) return false; try { this.dc.send(text); return true; } catch { return false; }
  }
  close() { try { this.dc?.close(); this.pc?.close(); } catch {} this.dc = this.pc = null; }
  end() { this.ended = true; clearTimeout(this.timer); this.close(); }
}
