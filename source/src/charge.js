// Charge le jeu en insistant : sur un mauvais réseau, on voit toujours où ça en est, jamais une page blanche.
(function () {
  var n = 0, t, dit = function (m, b) { var c = document.getElementById('charge'); if (!c) return; c.textContent = m; if (b) { var x = document.createElement('button'); x.textContent = 'Réessayer'; x.style.marginTop = '16px'; x.onclick = function () { location.reload(); }; c.appendChild(x); } };
  function essaie() {
    var s = document.createElement('script'), fini = false, rate = function () { if (fini) return; fini = true; clearTimeout(t); s.onload = null; if (++n < 4) { dit('Le réseau est capricieux, Kader insiste…'); setTimeout(essaie, n * 1200); } else dit('Impossible de charger le jeu sur ce réseau. Essaie sans le wifi, ou avec un autre wifi.', true); };
    s.src = 'game.js?v=__VER__' + (n ? '&e=' + n : ''); s.onerror = rate; s.onload = function () { fini = true; clearTimeout(t); }; document.body.appendChild(s); t = setTimeout(function () { if (!fini) dit('Connexion lente, ça arrive…'); t = setTimeout(function () { if (window.__tg) return; s.remove(); rate(); }, 22000); }, 6000);
  }
  window.addEventListener('error', function (e) { if (e.message && !/deja/.test(e.message) && document.getElementById('charge')) dit('Le jeu n\'a pas pu démarrer : ' + e.message, true); });
  essaie(); if ('serviceWorker' in navigator && (location.protocol === 'https:' || /[?&]sw\b/.test(location.search))) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {}); });
})();
