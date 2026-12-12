// Global nav: one underline that slides to the hovered link
(function () {
  var nav = document.querySelector('.main-nav');
  if (!nav) return;
  var links = nav.querySelectorAll('a');
  var active = nav.querySelector('a.active') || links[0];
  if (!active) return;

  var indicator = document.createElement('span');
  indicator.className = 'nav-indicator';
  nav.appendChild(indicator);

  function moveTo(link, animate) {
    if (!animate) indicator.style.transition = 'none';
    indicator.style.left = link.offsetLeft + 'px';
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.top = (link.offsetTop + link.offsetHeight - 3) + 'px';
    if (!animate) {
      // force reflow so the next move animates
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  }

  moveTo(active, false);
  links.forEach(function (link) {
    link.addEventListener('mouseenter', function () { moveTo(link, true); });
  });
  nav.addEventListener('mouseleave', function () { moveTo(active, true); });
  window.addEventListener('resize', function () { moveTo(active, false); });
})();

// Welcome "See more" expand/collapse
(function () {
  var btn = document.getElementById('see-more-btn');
  var more = document.getElementById('welcome-more');
  if (!btn || !more) return;
  btn.addEventListener('click', function () {
    var open = more.classList.toggle('open');
    btn.textContent = open ? 'See less' : 'See more';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Generic carousels: any .carousel[data-carousel] gets prev/next chevrons,
// dots (data-dots) or a thumbnail strip (data-thumbs). Arrows disable at
// the ends; chevrons are centred on the image via .car-stage (see styles.css).
document.querySelectorAll('.carousel[data-carousel]').forEach(function (carousel) {
  var track = carousel.querySelector('.carousel-track');
  var slides = carousel.querySelectorAll('.slide');
  if (!track || !slides.length) return;
  var index = 0;
  var prevBtn = carousel.querySelector('.prev');
  var nextBtn = carousel.querySelector('.next');
  var dotsWrap = carousel.querySelector('.carousel-dots');
  var thumbsWrap = carousel.querySelector('.carousel-thumbs');
  var countEl = carousel.querySelector('.car-count');
  var dots = [], thumbs = [];

  if (dotsWrap) {
    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.addEventListener('click', function () { goTo(i); });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });
  }
  if (thumbsWrap) {
    slides.forEach(function (slide, i) {
      var img = slide.querySelector('img');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      if (img) {
        var thumb = document.createElement('img');
        thumb.src = img.src;
        thumb.alt = 'Thumbnail ' + (i + 1);
        btn.appendChild(thumb);
      } else {
        btn.textContent = String(i + 1);
      }
      btn.addEventListener('click', function () { goTo(i); });
      thumbsWrap.appendChild(btn);
      thumbs.push(btn);
    });
  }

  function goTo(i) {
    index = Math.max(0, Math.min(i, slides.length - 1));
    track.style.transform = 'translateX(-' + index * 100 + '%)';
    dots.forEach(function (d, j) { d.classList.toggle('active', j === index); });
    thumbs.forEach(function (t, j) { t.classList.toggle('active', j === index); });
    if (countEl) countEl.textContent = (index + 1) + ' / ' + slides.length;
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === slides.length - 1;
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });
  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') goTo(index - 1);
    if (e.key === 'ArrowRight') goTo(index + 1);
  });
  var touchX = null;
  carousel.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
  goTo(0);
});

// Jo's Story carousel
(function () {
  var carousel = document.getElementById('story-carousel');
  if (!carousel) return;
  var track = carousel.querySelector('.carousel-track');
  var slides = carousel.querySelectorAll('.slide');
  var dotsWrap = carousel.querySelector('.carousel-dots');
  var index = 0;

  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.addEventListener('click', function () { goTo(i); });
    dotsWrap.appendChild(dot);
  });
  var dots = dotsWrap.querySelectorAll('button');

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + index * 100 + '%)';
    dots.forEach(function (d, j) { d.classList.toggle('active', j === index); });
  }

  carousel.querySelector('.prev').addEventListener('click', function () { goTo(index - 1); });
  carousel.querySelector('.next').addEventListener('click', function () { goTo(index + 1); });
  goTo(0);
})();

// Whole-tile click: cards with data-href navigate to that page
document.querySelectorAll('[data-href]').forEach(function (el) {
  el.addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    window.location.href = el.getAttribute('data-href');
  });
});

/* Access-code gate: two UX/UI projects require a code before opening */
(function () {

  // SHA-256 (compact implementation) so the access code is never stored in plain text.
  function sha256(ascii) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var mathPow = Math.pow, maxWord = mathPow(2, 32), i, j, result = '';
    var words = [], asciiBitLength = ascii.length * 8;
    var hash = sha256.h = sha256.h || [], k = sha256.k = sha256.k || [];
    var primeCounter = k.length, isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii.length; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return; // ASCII only
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 = hash[7]
          + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25))
          + ((e & hash[5]) ^ ((~e) & hash[6]))
          + k[i]
          + (w[i] = (i < 16) ? w[i] : (
              w[i - 16]
              + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3))
              + w[i - 7]
              + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))
            ) | 0);
        var temp2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }
  var ACCESS_CODE_HASH = '28e6fffdee85b7c0a3608b2be6231f6abadd454406426280e90fef5a58f12e39';

  var overlay = document.getElementById('gateOverlay');
  if (!overlay) return;
  var input = document.getElementById('gateInput');
  var error = document.getElementById('gateError');
  var target = null;

  function open(href) {
    target = href;
    input.value = '';
    error.hidden = true;
    overlay.hidden = false;
    input.focus();
  }
  function close() {
    overlay.hidden = true;
    target = null;
  }
  function submit() {
    if (sha256(input.value.trim().toLowerCase()) === ACCESS_CODE_HASH) {
      try { sessionStorage.setItem('jolamux-unlocked', '1'); } catch (err) {}
      window.location.href = target;
    } else {
      error.hidden = false;
      input.select();
    }
  }

  document.querySelectorAll('a.gated').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var unlocked = false;
      try { unlocked = sessionStorage.getItem('jolamux-unlocked') === '1'; } catch (err) {}
      if (unlocked) return; // already unlocked this session: navigate directly
      e.preventDefault();
      open(link.getAttribute('href'));
    });
  });
  document.getElementById('gateSubmit').addEventListener('click', submit);
  document.getElementById('gateCancel').addEventListener('click', close);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') submit();
  });
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) close();
  });
})();
