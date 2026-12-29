/* basakbal.com: oyun kartlarını ve oyun sayfasını js/oyunlar.js listesinden kurar. Bu dosyayı değiştirmen gerekmez. */
(function () {
  var O = window.OYUNLAR || [];
  var E = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var yayinda = function (g) { return g.durum === 'yayinda'; };
  var cip = function (g) { return yayinda(g) ? '<span class="chip">Yayında</span>' : '<span class="chip dev">Yakında</span>'; };
  var url = function (g) { return 'oyun.html?o=' + encodeURIComponent(g.slug); };
  var magazalar = function (g) {
    var m = [['App Store', g.appStore], ['Google Play', g.googlePlay]];
    return m.map(function (x) {
      return x[1]
        ? '<a class="store" href="' + E(x[1]) + '" target="_blank" rel="noopener">' + x[0] + '</a>'
        : '<span class="store">' + x[0] + ' · yakında</span>';
    }).join('');
  };

  /* Ana sayfa */
  var liste = document.getElementById('oyun-listesi');
  if (liste) {
    var one = O.filter(function (g) { return g.oneCikan; })[0];
    var h = '';
    if (one) {
      h += '<article class="feat pano"><div class="pic"><img src="' + E(one.kapak) + '" alt="' + E(one.kartAlt) + '"></div><div class="body">' +
        '<div class="title"><img src="img/simge.webp" alt=""><div><span class="kicker">Mesai:</span><h3>' + E(one.ad) + '</h3></div></div>' +
        cip(one) + '<p>' + E(one.kisa) + '</p><a class="more" href="' + url(one) + '">Oyunu incele →</a>' +
        '<div class="stores">' + magazalar(one) + (one.gizlilik ? '<a class="pp" href="gizlilik.html">Gizlilik</a>' : '') + '</div></div></article>';
    }
    h += '<div class="games">';
    O.forEach(function (g) {
      if (g === one) return;
      h += '<article class="game pano"><div class="pic"><img src="' + E(g.kart) + '" alt="' + E(g.kartAlt) + '" loading="lazy">' +
        (g.logo ? '<img class="logo" src="' + E(g.logo) + '" alt="">' : '') + '</div><div class="body">' +
        '<span class="kicker">Mesai:</span><h3>' + E(g.ad) + '</h3>' + cip(g) + '<p>' + E(g.kisa) + '</p><div class="stores">' +
        (yayinda(g) ? magazalar(g) : '<span class="store soft">iOS ve Android için</span>') +
        (g.gizlilik ? '<a class="pp" href="gizlilik.html">Gizlilik</a>' : '') +
        '<a class="more" href="' + url(g) + '">Oyunu incele →</a></div></div></article>';
    });
    h += '</div>';
    liste.innerHTML = h;
  }

  /* Oyun sayfası */
  var sayfa = document.getElementById('oyun-sayfasi');
  if (sayfa) {
    var slug = new URLSearchParams(location.search).get('o') || location.hash.slice(1);
    var g = O.filter(function (x) { return x.slug === slug; })[0];
    if (!g) {
      sayfa.innerHTML = '<header class="band ghero"><div class="txt"><a class="crumb" href="index.html#oyunlar">← Tüm oyunlar</a>' +
        '<h1 class="st">Oyun bulunamadı</h1><p class="lead pano">Aradığın oyun burada yok. Tüm oyunlara ana sayfadan bakabilirsin.</p></div></header>';
      return;
    }
    document.title = 'Mesai: ' + g.ad + ' · Başak Bal';
    var md = document.querySelector('meta[name=description]');
    if (md) md.setAttribute('content', g.uzun);

    var s = g.sanat || [g.kart, g.kartAlt, 'cerceve'];
    var art = '<figure class="art' + (s[2] === 'cerceve' ? ' framed' : '') + '">' +
      (g.logo ? '<img class="logo" src="' + E(g.logo) + '" alt="Mesai: ' + E(g.ad) + '">' : '') +
      '<img src="' + E(s[0]) + '" alt="' + E(s[1]) + '"></figure>';
    var kunye = (g.kunye || []).map(function (k) { return '<span><b>' + E(k[0]) + '</b>' + E(k[1]) + '</span>'; }).join('');
    var ozl = (g.ozellikler || []).map(function (f) {
      var im = f[0].indexOf('|') > -1
        ? '<div class="img pair">' + f[0].split('|').map(function (x) { return '<img src="' + E(x) + '" alt="">'; }).join('') + '</div>'
        : '<div class="img ' + E(f[1]) + '"><img src="' + E(f[0]) + '" alt=""></div>';
      return '<article class="pano">' + im + '<div class="t"><h3>' + E(f[2]) + '</h3><p>' + E(f[3]) + '</p></div></article>';
    }).join('');
    var gal = (g.galeri || []).map(function (x) {
      return '<figure><img src="' + E(x[0]) + '" alt="' + E(x[1]) + '" loading="lazy"><figcaption>' + E(x[1]) + '</figcaption></figure>';
    }).join('');
    var bilgi = (g.bilgi || []).map(function (b) { return '<dt>' + E(b[0]) + '</dt><dd>' + E(b[1]) + '</dd>'; }).join('');
    var diger = O.filter(function (x) { return x !== g; }).map(function (x) {
      return '<a class="other pano" href="' + url(x) + '"><img src="' + E(x.kart) + '" alt=""><span><small>Mesai:</small><b>' + E(x.ad) +
        '</b><small>' + (yayinda(x) ? 'Yayında' : 'Yakında') + '</small></span></a>';
    }).join('');

    sayfa.innerHTML =
      '<header class="band ghero"><div class="txt"><a class="crumb" href="index.html#oyunlar">← Tüm oyunlar</a>' +
      '<h1 class="st"><small class="g">Mesai:</small>' + E(g.ad) + '</h1>' + cip(g) +
      '<p class="lead pano">' + E(g.uzun) + '</p><div class="stores">' + magazalar(g) + '</div><div class="facts">' + kunye + '</div></div>' + art + '</header>' +
      '<main>' +
      (ozl ? '<section class="band games-band"><div class="wrap"><div class="head"><h2 class="st">Neler var</h2></div><div class="feats">' + ozl + '</div></div></section>' : '') +
      (gal ? '<section class="band uni"><div class="wrap" style="display:block"><div class="head"><h2 class="st">Görüntüler</h2></div>' +
        '<div class="gal" id="gal" tabindex="0" aria-label="Oyun görüntüleri">' + gal + '</div>' +
        '<div class="gal-btns"><button class="btn alt" id="geri" type="button" aria-label="Önceki">‹</button><button class="btn alt" id="ileri" type="button" aria-label="Sonraki">›</button></div></div></section>' : '') +
      '<section class="band about-band"><div class="wrap two"><div class="pano"><h3>Bilgiler</h3><dl class="dl">' + bilgi + '</dl></div>' +
      '<div class="pano"><h3>Destek' + (g.gizlilik ? ' ve gizlilik' : '') + '</h3><p>Soru, hata bildirimi ya da verilerinin silinmesi için yaz.</p>' +
      '<a class="mail" href="mailto:hi@basakbal.com">hi@basakbal.com</a>' +
      (g.gizlilik ? '<a class="btn main" href="gizlilik.html" style="align-self:flex-start">Gizlilik politikası</a>' : '') + '</div></div></section>' +
      (diger ? '<section class="band games-band"><div class="wrap"><div class="head"><h2 class="st">Diğer oyunlar</h2></div><div class="others">' + diger + '</div></div></section>' : '') +
      '</main>';

    var gl = document.getElementById('gal');
    if (gl) {
      var step = function (d) {
        var f = gl.querySelector('figure');
        gl.scrollBy({ left: d * ((f ? f.offsetWidth : 300) + 22), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
      document.getElementById('geri').addEventListener('click', function () { step(-1); });
      document.getElementById('ileri').addEventListener('click', function () { step(1); });
      gl.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      });
    }
  }
})();
