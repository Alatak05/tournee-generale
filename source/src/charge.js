// Charge le jeu en insistant : sur un mauvais réseau, on voit toujours où ça en est, jamais une page blanche.
// Tant que des données arrivent, on attend, même longtemps : recommencer à zéro sur une connexion lente ne finirait jamais.
(function () {
  var n = 0, TAILLE = +'__TAILLE__', dit = function (m, b) { var c = document.getElementById('charge'); if (!c) return; c.textContent = m; if (b) { var x = document.createElement('button'); x.textContent = 'Réessayer'; x.style.marginTop = '16px'; x.onclick = function () { location.reload(); }; c.appendChild(x); } };
  function apres() {
    var i = document.createElement('link'); i.rel = 'icon'; i.href = 'icone-192.png'; document.head.appendChild(i);
    // La copie pour les prochaines fois se fait une fois le jeu ouvert, pour ne pas ralentir la première.
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || /[?&]sw\b/.test(location.search))) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
  }
  function essaie() {
    var x = new XMLHttpRequest(), t, debut = Date.now(), fini = false;
    function rate() { if (fini) return; fini = true; clearTimeout(t); x.abort(); if (++n < 4) { dit('Le réseau est capricieux, Kader insiste…'); setTimeout(essaie, n * 1200); } else dit('Impossible de charger le jeu sur ce réseau. Essaie sans le wifi, ou avec un autre wifi.', true); }
    function vit() { clearTimeout(t); t = setTimeout(rate, 30000); }
    x.open('GET', 'game.js?v=__VER__' + (n ? '&e=' + n : '')); vit(); x.onerror = rate;
    setTimeout(function () { if (!fini && !x.responseText) dit('Connexion très lente, ça arrive…'); }, 6000);
    x.onprogress = function (e) { if (fini) return; vit(); if (Date.now() - debut > 1500) dit('Kader ouvre L\'Alogène… ' + Math.min(99, Math.round(e.loaded / TAILLE * 100)) + ' %'); };
    x.onload = function () { if (fini) return; if (x.status !== 200) return rate(); fini = true; clearTimeout(t); dit('Kader ouvre L\'Alogène…'); var s = document.createElement('script'); s.text = x.responseText; document.body.appendChild(s); if (window.__tg) setTimeout(apres, 3000); };
    x.send();
  }
  window.addEventListener('error', function (e) { if (e.message && document.getElementById('charge')) dit('Le jeu n\'a pas pu démarrer : ' + e.message, true); });
  essaie();
})();
