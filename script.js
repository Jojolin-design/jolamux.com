// jolamux.com — synced Dec 12, 2026 from the Muse preview Spaces.
// Each page's preview script runs only on its own page (body.pg-<page>).

/* ===== index.html ===== */
if (document.body.classList.contains("pg-index")) {
(function(){
  // Global nav: one underline bar that slides to the hovered/focused link
  // and returns to the active link when the pointer leaves the nav.
  var nav = document.querySelector('.main-nav');
  if (nav) {
    var ind = nav.querySelector('.nav-underline');
    var links = nav.querySelectorAll('a');
    var activeLink = nav.querySelector('a.active');
    var place = function(link){
      ind.style.left = (link.offsetLeft + 10) + 'px';
      ind.style.width = Math.max(link.offsetWidth - 20, 0) + 'px';
      // Sit at the bottom of the link's own row, so a wrapped (two-row) nav
      // underlines the hovered/active link on its row, not the nav's bottom edge.
      ind.style.top = (link.offsetTop + link.offsetHeight - 1) + 'px';
    };
    var toActive = function(){ if (activeLink) place(activeLink); };
    for (var k = 0; k < links.length; k++) {
      (function(link){
        link.addEventListener('mouseenter', function(){ place(link); });
        link.addEventListener('focus', function(){ place(link); });
      })(links[k]);
    }
    nav.addEventListener('mouseleave', toActive);
    nav.addEventListener('focusout', function(e){ if (!nav.contains(e.relatedTarget)) toActive(); });
    window.addEventListener('resize', toActive);
    window.addEventListener('load', toActive);
    toActive();
    nav.classList.add('has-indicator');
  }

  var track = document.getElementById('carTrack');
  var slides = track.children.length;
  var dotsWrap = document.getElementById('carDots');
  var idx = 0, timer = null;
  var dots = [];
  for (var i = 0; i < slides; i++) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role','tab');
    b.setAttribute('aria-label','Go to story slide ' + (i+1));
    (function(n){ b.addEventListener('click', function(){ go(n); restart(); }); })(i);
    dotsWrap.appendChild(b);
    dots.push(b);
  }
  function go(n){
    idx = (n + slides) % slides;
    track.style.transform = 'translateX(' + (-idx * 100) + '%)';
    for (var j = 0; j < dots.length; j++) dots[j].setAttribute('aria-current', j === idx ? 'true' : 'false');
  }
  function restart(){ if (timer) clearInterval(timer); if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { timer = setInterval(function(){ go(idx+1); }, 6000); } }
  document.getElementById('carPrev').addEventListener('click', function(){ go(idx-1); restart(); });
  document.getElementById('carNext').addEventListener('click', function(){ go(idx+1); restart(); });
  var carousel = document.getElementById('storyCarousel');
  carousel.addEventListener('mouseenter', function(){ if (timer) clearInterval(timer); });
  carousel.addEventListener('mouseleave', restart);
  carousel.addEventListener('keydown', function(e){ if (e.key === 'ArrowLeft'){ go(idx-1); restart(); } if (e.key === 'ArrowRight'){ go(idx+1); restart(); } });
  // touch swipe
  var startX = null;
  carousel.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
  carousel.addEventListener('touchend', function(e){ if (startX === null) return; var dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 40) { go(dx < 0 ? idx+1 : idx-1); restart(); } startX = null; }, {passive:true});
  go(0); restart();

  // "Read more" expands the extra hero paragraph in place with a smooth
  // height/opacity transition; clicking again collapses it.
  var seeMoreBtn = document.getElementById('seeMoreBtn');
  var heroMore = document.getElementById('heroMore');
  if (seeMoreBtn && heroMore) {
    seeMoreBtn.addEventListener('click', function(){
      var open = heroMore.classList.toggle('open');
      seeMoreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      heroMore.setAttribute('aria-hidden', open ? 'false' : 'true');
      seeMoreBtn.textContent = open ? 'Read less' : 'Read more';
    });
  }

  document.getElementById('toTop').addEventListener('click', function(){ window.scrollTo({top:0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); });

  document.getElementById('helloForm').addEventListener('submit', function(e){
    e.preventDefault();
    var email = document.getElementById('f-email').value.trim();
    var name = document.getElementById('f-name').value.trim();
    var msg = document.getElementById('f-msg').value.trim();
    var subject = encodeURIComponent('Hello from ' + name);
    var body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
    window.location.href = 'mailto:jo.lamhsu@gmail.com?subject=' + subject + '&body=' + body;
  });
})();
}

/* ===== uxui.html ===== */
if (document.body.classList.contains("pg-uxui")) {
(function(){
  // Global nav: one underline that slides to the hovered link (same as homepage)
  var nav = document.querySelector('.main-nav');
  if (nav) {
    var navLinks = nav.querySelectorAll('a');
    var activeLink = nav.querySelector('a.active') || navLinks[0];
    if (activeLink) {
      var indicator = document.createElement('span');
      indicator.className = 'nav-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      nav.appendChild(indicator);
      // The underline sits 10px in from each side of the link, as before,
      // and 1px below the link's bottom edge, flush with the nav's bottom line.
      // offsetTop follows the link's own row when the nav wraps.
      function moveTo(link, animate) {
        if (!animate) indicator.style.transition = 'none';
        indicator.style.left = (link.offsetLeft + 10) + 'px';
        indicator.style.width = (link.offsetWidth - 20) + 'px';
        indicator.style.top = (link.offsetTop + link.offsetHeight - 2) + 'px';
        if (!animate) {
          void indicator.offsetWidth; // force reflow so the next move animates
          indicator.style.transition = '';
        }
      }
      moveTo(activeLink, false);
      var i;
      for (i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('mouseenter', function(){ moveTo(this, true); });
        navLinks[i].addEventListener('focus', function(){ moveTo(this, true); });
      }
      nav.addEventListener('mouseleave', function(){ moveTo(activeLink, true); });
      nav.addEventListener('focusout', function(){ moveTo(activeLink, true); });
      window.addEventListener('resize', function(){ moveTo(activeLink, false); });
      window.addEventListener('load', function(){ moveTo(activeLink, false); });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function(){ moveTo(activeLink, false); });
      }
    }
  }

  var listView = document.getElementById('listView');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lastProject = null;

  function showDetail(id){
    var detail = document.getElementById('detail-' + id);
    if (!detail) return;
    lastProject = document.getElementById('proj-' + id);
    listView.hidden = true;
    var open = document.querySelector('.detail:not([hidden])');
    if (open && open !== detail) open.hidden = true;
    detail.hidden = false;
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
    var h = detail.querySelector('h1');
    if (h) h.focus({preventScroll: true});
    document.title = h.textContent.trim() + ' — Jo Lam Portfolio';
  }

  function showList(){
    var open = document.querySelector('.detail:not([hidden])');
    if (open) open.hidden = true;
    listView.hidden = false;
    document.title = 'UX/UI — Jo Lam Portfolio';
    if (lastProject) {
      lastProject.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'start'});
      var btn = lastProject.querySelector('[data-detail]');
      if (btn) btn.focus({preventScroll: true});
    } else {
      window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
    }
  }

  var i, btns = document.querySelectorAll('[data-detail]');
  for (i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function(){
      showDetail(this.getAttribute('data-detail'));
    });
  }
  var backs = document.querySelectorAll('[data-back]');
  for (i = 0; i < backs.length; i++) {
    backs[i].addEventListener('click', showList);
  }

  // The UX/UI nav link points at this page itself: from a case-study view
  // it returns to the project list; from the list it goes back to the top.
  var navUxui = document.getElementById('navUxui');
  if (navUxui) {
    navUxui.addEventListener('click', function(e){
      e.preventDefault();
      if (document.querySelector('.detail:not([hidden])')) {
        showList();
      } else {
        window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
      }
    });
  }

  // Access-code gate: protected projects open this modal instead of
  // navigating straight to their detail pages.
  // SHA-256 of the access code, so the code itself never ships in the page.
  var ACCESS_CODE_HASH = '28e6fffdee85b7c0a3608b2be6231f6abadd454406426280e90fef5a58f12e39';

  // Synchronous SHA-256. Do NOT use the WebCrypto API here: it is only
  // available in secure contexts, so in embedded previews / sandboxed
  // frames it is undefined and every code — including the correct one —
  // was rejected. This plain-JS version works in any context.
  function sha256Hex(input) {
    var K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    // UTF-8 encode, then pad to a multiple of 64 bytes.
    var utf8 = unescape(encodeURIComponent(input));
    var bytes = [];
    var b;
    for (b = 0; b < utf8.length; b++) bytes.push(utf8.charCodeAt(b) & 0xff);
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    // 64-bit big-endian bit length (inputs here are short, high word is 0
    // unless the input is enormous).
    var hi = Math.floor(bitLen / 4294967296);
    var lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
    bytes.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);
    var w = new Array(64);
    var chunk, t;
    for (chunk = 0; chunk < bytes.length; chunk += 64) {
      for (t = 0; t < 16; t++) {
        var o = chunk + t * 4;
        w[t] = ((bytes[o] << 24) | (bytes[o + 1] << 16) | (bytes[o + 2] << 8) | bytes[o + 3]) >>> 0;
      }
      for (t = 16; t < 64; t++) {
        var s0 = (rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3)) >>> 0;
        var s1 = (rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10)) >>> 0;
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      var a = H[0], bb = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
        var ch = ((e & f) ^ (~e & g)) >>> 0;
        var temp1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        var S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
        var maj = ((a & bb) ^ (a & c) ^ (bb & c)) >>> 0;
        var temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e;
        e = (d + temp1) >>> 0;
        d = c; c = bb; bb = a;
        a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + bb) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    var hex = '';
    for (b = 0; b < 8; b++) hex += ('00000000' + H[b].toString(16)).slice(-8);
    return hex;
  }
  var accessModal = document.getElementById('accessModal');
  var accessForm = document.getElementById('accessForm');
  var accessInput = document.getElementById('accessCode');
  var accessError = document.getElementById('accessError');
  var accessProject = document.getElementById('accessProject');
  var accessCopy = document.getElementById('accessCopy');
  var accessSubmit = document.getElementById('accessSubmit');
  var accessGo = document.getElementById('accessGo');
  var accessEye = document.getElementById('accessEye');
  var pendingHref = null;

  function setAccessCodeVisible(visible) {
    accessInput.type = visible ? 'text' : 'password';
    if (accessEye) {
      accessEye.setAttribute('aria-pressed', visible ? 'true' : 'false');
      accessEye.setAttribute('aria-label', visible ? 'Hide access code' : 'Show access code');
      accessEye.querySelector('.eye-off-icon').hidden = visible;
      accessEye.querySelector('.eye-icon').hidden = !visible;
    }
  }
  if (accessEye) {
    accessEye.addEventListener('click', function(){
      setAccessCodeVisible(accessInput.type === 'password');
      accessInput.focus();
    });
  }
  var accessTrigger = null;

  function openAccessModal(link) {
    pendingHref = link.getAttribute('href');
    accessTrigger = link;
    accessProject.textContent = link.getAttribute('data-project') || '';
    accessCopy.textContent = 'Enter the access code to view this project.';
    accessInput.value = '';
    setAccessCodeVisible(false);
    accessInput.disabled = false;
    accessInput.removeAttribute('aria-invalid');
    accessError.hidden = true;
    accessSubmit.hidden = false;
    accessSubmit.disabled = false;
    accessSubmit.textContent = 'View project';
    accessGo.hidden = true;
    accessGo.removeAttribute('href');
    accessModal.hidden = false;
    document.body.classList.add('modal-open');
    accessInput.focus();
  }

  function resetAccessModal() {
    accessModal.hidden = true;
    document.body.classList.remove('modal-open');
    pendingHref = null;
    accessInput.value = '';
    setAccessCodeVisible(false);
    accessInput.disabled = false;
    accessInput.removeAttribute('aria-invalid');
    accessError.hidden = true;
    accessSubmit.hidden = false;
    accessSubmit.disabled = false;
    accessSubmit.textContent = 'View project';
    accessGo.hidden = true;
    accessGo.removeAttribute('href');
    accessTrigger = null;
  }

  function closeAccessModal() {
    var trigger = accessTrigger;
    resetAccessModal();
    if (trigger) trigger.focus({preventScroll: true});
  }

  // Returning to this catalog from a project detail page (e.g. via the
  // UX/UI item in the global nav) must land on the plain project list,
  // not on the access modal again. The modal is still open at the moment
  // the visitor leaves for the detail page, so the browser can restore
  // this page from its back/forward cache with the modal still showing.
  // Reset it whenever the page is shown; it only reopens when a gated
  // "Take a look" button is clicked again.
  window.addEventListener('pageshow', resetAccessModal);

  // Likewise, leave the catalog clean behind when heading to the detail
  // page. Deliberately no preventDefault and the link's href is left in
  // place, so the visitor's own activation of the link still navigates.
  accessGo.addEventListener('click', function(){
    accessModal.hidden = true;
    document.body.classList.remove('modal-open');
    accessInput.value = '';
  });

  // Remember the unlock for the browser session only: once the correct
  // code is entered, sessionStorage holds the flag until the tab/session
  // ends, so the modal does not appear again for either protected
  // project. Only a plain flag is stored — never the code or its hash.
  // Storage can be unavailable (or throw) in sandboxed frames, so keep
  // an in-memory copy as a fallback for the current page.
  var ACCESS_UNLOCK_KEY = 'jolamux-access-unlocked';
  var sessionUnlocked = false;

  function rememberUnlock() {
    sessionUnlocked = true;
    try {
      window.sessionStorage.setItem(ACCESS_UNLOCK_KEY, '1');
    } catch (err) { /* in-memory flag above still covers this page */ }
    for (var j = 0; j < gated.length; j++) {
      gated[j].removeAttribute('aria-haspopup');
    }
  }

  function unlockRemembered() {
    if (sessionUnlocked) return true;
    try {
      if (window.sessionStorage.getItem(ACCESS_UNLOCK_KEY) === '1') {
        sessionUnlocked = true;
        return true;
      }
    } catch (err) { /* storage unavailable: fall through to the modal */ }
    return false;
  }

  var gated = document.querySelectorAll('[data-access-gate]');
  for (i = 0; i < gated.length; i++) {
    if (unlockRemembered()) gated[i].removeAttribute('aria-haspopup');
    gated[i].addEventListener('click', function(e){
      // Already unlocked this session: let the real link navigate
      // straight to the project, no modal.
      if (unlockRemembered()) return;
      e.preventDefault();
      openAccessModal(this);
    });
  }

  var closers = accessModal.querySelectorAll('[data-access-close]');
  for (i = 0; i < closers.length; i++) {
    closers[i].addEventListener('click', closeAccessModal);
  }

  document.addEventListener('keydown', function(e){
    if (accessModal.hidden) return;
    if (e.key === 'Escape') {
      closeAccessModal();
    } else if (e.key === 'Tab') {
      // Keep focus inside the dialog while it is open.
      var all = accessModal.querySelectorAll('button, input, a[href]');
      var focusable = [];
      for (var j = 0; j < all.length; j++) {
        if (!all[j].hidden && !all[j].disabled) focusable.push(all[j]);
      }
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  function rejectAccessCode() {
    accessInput.setAttribute('aria-invalid', 'true');
    accessError.hidden = false;
    accessInput.select();
    accessInput.focus();
  }

  // Trim stray spaces and ignore case, so an auto-capitalized first
  // letter on a phone keyboard does not lock the visitor out.
  function accessCodeIsCorrect() {
    var entered = accessInput.value.trim().toLowerCase();
    return !!(entered && pendingHref && sha256Hex(entered) === ACCESS_CODE_HASH);
  }

  // One Enter (or one click) with the correct code must open the project
  // immediately. In the sandboxed preview frame, every script-initiated
  // navigation is silently ignored: a synthetic link click, setting
  // location.href, and even a native form submission all leave the modal
  // sitting there (the old code showed the opening state, then only a
  // second Enter -- on a fallback link focused ~900ms later -- went
  // through). The one navigation the frame accepts is the visitor's own
  // activation of a real link, like the ungated "Take a look" buttons.
  // So validate as the code is typed: the moment it is correct, swap the
  // submit button for the real "View project" link and move focus to it.
  // The visitor's next Enter is then a genuine activation of that link
  // and navigates on the first press; a click on it does the same. If
  // the code is edited back to something wrong, the submit button (and
  // its error handling) returns.
  function syncAccessAction() {
    if (accessCodeIsCorrect()) {
      rememberUnlock();
      accessInput.removeAttribute('aria-invalid');
      accessError.hidden = true;
      accessGo.setAttribute('href', pendingHref);
      accessSubmit.hidden = true;
      accessGo.hidden = false;
      if (document.activeElement === accessInput) {
        accessGo.focus({preventScroll: true});
      }
    } else {
      accessSubmit.hidden = false;
      accessGo.hidden = true;
      accessGo.removeAttribute('href');
    }
  }

  accessInput.addEventListener('input', function(){
    accessInput.removeAttribute('aria-invalid');
    accessError.hidden = true;
    syncAccessAction();
  });

  // The form itself never navigates. Submitting it (Enter or click with
  // a wrong or empty code) just shows the error; a correct code has
  // already swapped in the link above, so this only runs as a safety net
  // if focus somehow returned to the field after the code validated.
  accessForm.addEventListener('submit', function(e){
    e.preventDefault();
    if (accessCodeIsCorrect()) {
      syncAccessAction();
      accessGo.focus({preventScroll: true});
    } else {
      rejectAccessCode();
    }
  });

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== ar.html ===== */
if (document.body.classList.contains("pg-ar")) {
(function(){
  // Global nav: one underline that slides to the hovered link (same as homepage)
  var nav = document.querySelector('.main-nav');
  if (nav) {
    var navLinks = nav.querySelectorAll('a');
    var activeLink = nav.querySelector('a.active') || navLinks[0];
    if (activeLink) {
      var indicator = document.createElement('span');
      indicator.className = 'nav-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      nav.appendChild(indicator);
      // The underline sits 10px in from each side of the link, as before,
      // and 1px below the link's bottom edge, flush with the nav's bottom line.
      // offsetTop follows the link's own row when the nav wraps.
      function moveTo(link, animate) {
        if (!animate) indicator.style.transition = 'none';
        indicator.style.left = (link.offsetLeft + 10) + 'px';
        indicator.style.width = (link.offsetWidth - 20) + 'px';
        indicator.style.top = (link.offsetTop + link.offsetHeight - 2) + 'px';
        if (!animate) {
          void indicator.offsetWidth; // force reflow so the next move animates
          indicator.style.transition = '';
        }
      }
      moveTo(activeLink, false);
      var i;
      for (i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('mouseenter', function(){ moveTo(this, true); });
        navLinks[i].addEventListener('focus', function(){ moveTo(this, true); });
      }
      nav.addEventListener('mouseleave', function(){ moveTo(activeLink, true); });
      nav.addEventListener('focusout', function(){ moveTo(activeLink, true); });
      window.addEventListener('resize', function(){ moveTo(activeLink, false); });
      window.addEventListener('load', function(){ moveTo(activeLink, false); });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function(){ moveTo(activeLink, false); });
      }
    }
  }

  var listView = document.getElementById('listView');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lastProject = null;

  function showDetail(id){
    var detail = document.getElementById('detail-' + id);
    if (!detail) return;
    lastProject = document.getElementById('proj-' + id);
    listView.hidden = true;
    var open = document.querySelector('.detail:not([hidden])');
    if (open && open !== detail) open.hidden = true;
    detail.hidden = false;
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
    var h = detail.querySelector('h1');
    if (h) h.focus({preventScroll: true});
    document.title = h.textContent.trim() + ' — Jo Lam Portfolio';
  }

  function showList(){
    var open = document.querySelector('.detail:not([hidden])');
    if (open) open.hidden = true;
    listView.hidden = false;
    document.title = 'AR — Jo Lam Portfolio';
    if (lastProject) {
      lastProject.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'start'});
      var btn = lastProject.querySelector('[data-detail]');
      if (btn) btn.focus({preventScroll: true});
    } else {
      window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
    }
  }

  var i, btns = document.querySelectorAll('[data-detail]');
  for (i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function(){
      showDetail(this.getAttribute('data-detail'));
    });
  }
  var backs = document.querySelectorAll('[data-back]');
  for (i = 0; i < backs.length; i++) {
    backs[i].addEventListener('click', showList);
  }

  // The AR nav link points at this page itself: from a case-study view it
  // returns to the project list; from the list it goes back to the top.
  var navAr = document.getElementById('navAr');
  if (navAr) {
    navAr.addEventListener('click', function(e){
      e.preventDefault();
      if (document.querySelector('.detail:not([hidden])')) {
        showList();
      } else {
        window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
      }
    });
  }

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== infographics.html ===== */
if (document.body.classList.contains("pg-infographics")) {
(function(){
  // Global nav: one underline that slides to the hovered link (same as homepage)
  var nav = document.querySelector('.main-nav');
  if (nav) {
    var navLinks = nav.querySelectorAll('a');
    var activeLink = nav.querySelector('a.active') || navLinks[0];
    if (activeLink) {
      var indicator = document.createElement('span');
      indicator.className = 'nav-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      nav.appendChild(indicator);
      // The underline sits 10px in from each side of the link, as before,
      // and 1px below the link's bottom edge, flush with the nav's bottom line.
      // offsetTop follows the link's own row when the nav wraps.
      function moveTo(link, animate) {
        if (!animate) indicator.style.transition = 'none';
        indicator.style.left = (link.offsetLeft + 10) + 'px';
        indicator.style.width = (link.offsetWidth - 20) + 'px';
        indicator.style.top = (link.offsetTop + link.offsetHeight - 2) + 'px';
        if (!animate) {
          void indicator.offsetWidth; // force reflow so the next move animates
          indicator.style.transition = '';
        }
      }
      moveTo(activeLink, false);
      var i;
      for (i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('mouseenter', function(){ moveTo(this, true); });
        navLinks[i].addEventListener('focus', function(){ moveTo(this, true); });
      }
      nav.addEventListener('mouseleave', function(){ moveTo(activeLink, true); });
      nav.addEventListener('focusout', function(){ moveTo(activeLink, true); });
      window.addEventListener('resize', function(){ moveTo(activeLink, false); });
      window.addEventListener('load', function(){ moveTo(activeLink, false); });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function(){ moveTo(activeLink, false); });
      }
    }
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lightbox — click a tile to see the piece full screen, as on the live site
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbClose = document.getElementById('lbClose');
  var lastTile = null;

  function openLightbox(tile){
    lastTile = tile;
    lbImg.src = tile.getAttribute('data-full');
    lbImg.alt = tile.getAttribute('data-title');
    lightbox.setAttribute('aria-label', tile.getAttribute('data-title') + ' — full view');
    lightbox.hidden = false;
    document.body.classList.add('lb-open');
    lbClose.focus();
  }

  function closeLightbox(){
    lightbox.hidden = true;
    document.body.classList.remove('lb-open');
    lbImg.removeAttribute('src');
    if (lastTile) lastTile.focus();
  }

  var tiles = document.querySelectorAll('.tile');
  for (var i = 0; i < tiles.length; i++) {
    tiles[i].addEventListener('click', function(){ openLightbox(this); });
  }
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e){
    if (e.target !== lbImg) closeLightbox();
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  // The Infographics nav link points at this page itself: it closes the
  // lightbox if one is open, and returns to the top of the gallery.
  var navInfo = document.getElementById('navInfo');
  if (navInfo) {
    navInfo.addEventListener('click', function(e){
      e.preventDefault();
      if (!lightbox.hidden) closeLightbox();
      window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
    });
  }

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== about.html ===== */
if (document.body.classList.contains("pg-about")) {
(function(){
  // Global nav: one underline bar that slides to the hovered/focused link
  // and returns to the active link when the pointer leaves the nav.
  var nav = document.querySelector('.main-nav');
  if (nav) {
    var ind = nav.querySelector('.nav-underline');
    var links = nav.querySelectorAll('a');
    var activeLink = nav.querySelector('a.active');
    var place = function(link){
      ind.style.left = (link.offsetLeft + 10) + 'px';
      ind.style.width = Math.max(link.offsetWidth - 20, 0) + 'px';
      ind.style.top = (link.offsetTop + link.offsetHeight - 1) + 'px';
    };
    var toActive = function(){ if (activeLink) place(activeLink); };
    for (var k = 0; k < links.length; k++) {
      (function(link){
        link.addEventListener('mouseenter', function(){ place(link); });
        link.addEventListener('focus', function(){ place(link); });
      })(links[k]);
    }
    nav.addEventListener('mouseleave', toActive);
    nav.addEventListener('focusout', function(e){ if (!nav.contains(e.relatedTarget)) toActive(); });
    window.addEventListener('resize', toActive);
    window.addEventListener('load', toActive);
    toActive();
    nav.classList.add('has-indicator');
  }

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top:0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  });
})();
}

/* ===== ai-assistant.html ===== */
if (document.body.classList.contains("pg-ai-assistant")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), dot or thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var mode = root.getAttribute('data-carousel');
    var navBox = root.querySelector(mode === 'thumbs' ? '.car-thumbs' : '.car-dots');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        if (mode === 'thumbs'){
          var img = slides[n].querySelector('img').cloneNode();
          img.alt = 'Thumbnail ' + (n + 1);
          img.removeAttribute('loading');
          b.appendChild(img);
        }
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== data-sharing.html ===== */
if (document.body.classList.contains("pg-data-sharing")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), dot or thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var mode = root.getAttribute('data-carousel');
    var navBox = root.querySelector(mode === 'thumbs' ? '.car-thumbs' : '.car-dots');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        if (mode === 'thumbs'){
          var img = slides[n].querySelector('img').cloneNode();
          img.alt = 'Thumbnail ' + (n + 1);
          img.removeAttribute('loading');
          b.appendChild(img);
        }
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== data-lineage.html ===== */
if (document.body.classList.contains("pg-data-lineage")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), dot or thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var mode = root.getAttribute('data-carousel');
    var navBox = root.querySelector(mode === 'thumbs' ? '.car-thumbs' : '.car-dots');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        if (mode === 'thumbs'){
          var img = slides[n].querySelector('img').cloneNode();
          img.alt = 'Thumbnail ' + (n + 1);
          img.removeAttribute('loading');
          b.appendChild(img);
        }
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== cs-ticket-tool.html ===== */
if (document.body.classList.contains("pg-cs-ticket-tool")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), dot or thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var mode = root.getAttribute('data-carousel');
    var navBox = root.querySelector(mode === 'thumbs' ? '.car-thumbs' : '.car-dots');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        if (mode === 'thumbs'){
          var img = slides[n].querySelector('img').cloneNode();
          img.alt = 'Thumbnail ' + (n + 1);
          img.removeAttribute('loading');
          b.appendChild(img);
        }
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== data-viz-simplification.html ===== */
if (document.body.classList.contains("pg-data-viz-simplification")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), dot or thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var mode = root.getAttribute('data-carousel');
    var navBox = root.querySelector(mode === 'thumbs' ? '.car-thumbs' : '.car-dots');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        if (mode === 'thumbs'){
          var img = slides[n].querySelector('img').cloneNode();
          img.alt = 'Thumbnail ' + (n + 1);
          img.removeAttribute('loading');
          b.appendChild(img);
        }
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== streamlining-data-transformation.html ===== */
if (document.body.classList.contains("pg-streamlining-data-transformation")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var navBox = root.querySelector('.car-thumbs');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        var img = slides[n].querySelector('img').cloneNode();
        img.alt = 'Thumbnail ' + (n + 1);
        img.removeAttribute('loading');
        b.appendChild(img);
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== data-etl-ux-design.html ===== */
if (document.body.classList.contains("pg-data-etl-ux-design")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousel: prev/next arrows (disabled at the ends, like the live
     Embla carousel), thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var navBox = root.querySelector('.car-thumbs');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        var img = slides[n].querySelector('img').cloneNode();
        img.alt = 'Thumbnail ' + (n + 1);
        img.removeAttribute('loading');
        b.appendChild(img);
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== monopoly-architect-ar.html ===== */
if (document.body.classList.contains("pg-monopoly-architect-ar")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (AR).
     The logo always leads back to the homepage; the AR nav item and
     breadcrumb lead back to the AR project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 2;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), dot or thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var mode = root.getAttribute('data-carousel');
    var thumbAlt = root.getAttribute('data-thumb-alt') || 'Thumbnail';
    var navBox = root.querySelector(mode === 'thumbs' ? '.car-thumbs' : '.car-dots');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        if (mode === 'thumbs'){
          var img = slides[n].querySelector('img').cloneNode();
          img.alt = thumbAlt + ' ' + (n + 1);
          img.removeAttribute('loading');
          b.appendChild(img);
        }
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== deux-ex-machina.html ===== */
if (document.body.classList.contains("pg-deux-ex-machina")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (AR).
     The logo always leads back to the homepage; the AR nav item and
     breadcrumb lead back to the AR project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 2;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousel: prev/next arrows (disabled at the ends, like the live
     Embla carousel), thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var navBox = root.querySelector('.car-thumbs');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        var img = slides[n].querySelector('img').cloneNode();
        img.alt = 'Thumbnail ' + (n + 1);
        img.removeAttribute('loading');
        b.appendChild(img);
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== ar-data-visualization.html ===== */
if (document.body.classList.contains("pg-ar-data-visualization")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (AR).
     The logo always leads back to the homepage; the AR nav item and
     breadcrumb lead back to the AR project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 2;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousel: prev/next arrows (disabled at the ends, like the live
     Embla carousel), thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var navBox = root.querySelector('.car-thumbs');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        var img = slides[n].querySelector('img').cloneNode();
        img.alt = 'Thumbnail ' + (n + 1);
        img.removeAttribute('loading');
        b.appendChild(img);
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== foodie-ar-recipe-game.html ===== */
if (document.body.classList.contains("pg-foodie-ar-recipe-game")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (AR).
     The logo always leads back to the homepage; the AR nav item and
     breadcrumb lead back to the AR project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 2;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousel), thumbnail navigation, arrow keys, swipe. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var navBox = root.querySelector('.car-thumbs');
    var idx = 0, navBtns = [];
    for (var j = 0; j < slides.length; j++){
      (function(n){
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
        var img = slides[n].querySelector('img').cloneNode();
        img.alt = 'Thumbnail ' + (n + 1);
        img.removeAttribute('loading');
        b.appendChild(img);
        b.addEventListener('click', function(){ go(n); });
        navBox.appendChild(b);
        navBtns.push(b);
      })(j);
    }
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      for (var k = 0; k < navBtns.length; k++){
        if (k === idx) navBtns[k].classList.add('active'); else navBtns[k].classList.remove('active');
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}

/* ===== agent2agent.html ===== */
if (document.body.classList.contains("pg-agent2agent")) {
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav: sliding underline follows hover, returns to the active item (UX/UI).
     The logo always leads back to the homepage; the UX/UI nav item and
     breadcrumb lead back to the UX/UI project catalog page. */
  var nav = document.getElementById('mainNav');
  var indicator = document.getElementById('navIndicator');
  var btns = nav.querySelectorAll('[data-nav]');
  var ACTIVE = 1;
  function moveTo(btn){
    if(!btn) return;
    indicator.style.left = btn.offsetLeft + 'px';
    indicator.style.width = btn.offsetWidth + 'px';
  }
  function toActive(){ moveTo(btns[ACTIVE]); }
  for (var i = 0; i < btns.length; i++){
    (function(btn){
      btn.addEventListener('mouseenter', function(){ moveTo(btn); });
      btn.addEventListener('focus', function(){ moveTo(btn); });
    })(btns[i]);
  }
  nav.addEventListener('mouseleave', toActive);
  window.addEventListener('resize', toActive);
  window.addEventListener('load', toActive);
  toActive();

  /* Carousels: prev/next arrows (disabled at the ends, like the live
     Embla carousels), dot and/or thumbnail navigation, a slide counter
     where present, arrow keys, and swipe. The process carousel's slides
     are also clickable, advancing to the next slide. */
  function initCarousel(root){
    var track = root.querySelector('.car-track');
    var slides = root.querySelectorAll('.car-slide');
    var prev = root.querySelector('.car-btn.prev');
    var next = root.querySelector('.car-btn.next');
    var mode = root.getAttribute('data-carousel');
    var countEl = root.querySelector('.car-count');
    var navSets = [];
    function buildNav(box, thumbs){
      if (!box) return;
      var set = [];
      for (var j = 0; j < slides.length; j++){
        (function(n){
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
          if (thumbs){
            var img = slides[n].querySelector('img').cloneNode();
            img.alt = 'Thumbnail ' + (n + 1);
            img.removeAttribute('loading');
            b.appendChild(img);
          }
          b.addEventListener('click', function(){ go(n); });
          box.appendChild(b);
          set.push(b);
        })(j);
      }
      navSets.push(set);
    }
    if (mode === 'dots' || mode === 'both') buildNav(root.querySelector('.car-dots'), false);
    if (mode === 'thumbs' || mode === 'both') buildNav(root.querySelector('.car-thumbs'), true);
    var idx = 0;
    function render(){
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      prev.disabled = idx === 0;
      next.disabled = idx === slides.length - 1;
      if (countEl) countEl.textContent = (idx + 1) + ' / ' + slides.length;
      for (var s = 0; s < navSets.length; s++){
        for (var k = 0; k < navSets[s].length; k++){
          if (k === idx) navSets[s][k].classList.add('active'); else navSets[s][k].classList.remove('active');
        }
      }
    }
    function go(n){ idx = Math.max(0, Math.min(slides.length - 1, n)); render(); }
    prev.addEventListener('click', function(){ go(idx - 1); });
    next.addEventListener('click', function(){ go(idx + 1); });
    if (root.hasAttribute('data-clickable')){
      for (var m = 0; m < slides.length; m++){
        slides[m].style.cursor = 'pointer';
        slides[m].addEventListener('click', function(){
          go(idx === slides.length - 1 ? 0 : idx + 1);
        });
      }
    }
    root.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft'){ e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    root.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    render();
  }
  var cars = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < cars.length; c++) initCarousel(cars[c]);

  document.getElementById('toTop').addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  });
})();
}
