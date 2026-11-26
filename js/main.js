// Jeffery Electrical Services: theme, menu, scroll effects, enquiry form
(function () {
  var root = document.documentElement, body = document.body;
  var KEY = 'jeffery-theme';
  var motion = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  /* ---------- Theme (first value is set inline in <head>, before first paint) ---------- */
  var modeBtn = document.querySelector('.mode'), themeMeta = document.querySelector('meta[name="theme-color"]');
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(t) {
    var label = t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    root.setAttribute('data-theme', t);
    modeBtn.setAttribute('aria-label', label);
    modeBtn.title = label;
    themeMeta.content = t === 'dark' ? '#0a1326' : '#ffffff';
  }
  function toggleTheme() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (!motion.matches) { root.classList.add('theme-fade'); setTimeout(function () { root.classList.remove('theme-fade'); }, 450); }
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
  }
  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  each('.mode, .wall-switch', function (b) { b.addEventListener('click', toggleTheme); });
  if (window.matchMedia) {
    var dark = matchMedia('(prefers-color-scheme: dark)');
    if (dark.addEventListener) dark.addEventListener('change', function (e) { if (!stored()) apply(e.matches ? 'dark' : 'light'); });
  }

  /* ---------- Phone menu ---------- */
  var header = document.querySelector('.top'), menuBtn = document.querySelector('.menu-btn'), nav = document.getElementById('site-nav');
  var closing;
  function setMenu(open) {
    clearTimeout(closing);
    body.classList.toggle('menu-closing', !open && isOpen());
    closing = setTimeout(function () { body.classList.remove('menu-closing'); }, 260);
    body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  function isOpen() { return body.classList.contains('menu-open'); }
  menuBtn.addEventListener('click', function () { setMenu(!isOpen()); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', function (e) { if (isOpen() && !e.target.closest('.nav, .menu-btn')) setMenu(false); });
  header.addEventListener('focusout', function (e) { if (isOpen() && e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false); });
  window.addEventListener('resize', function () { if (isOpen() && window.innerWidth > 860) setMenu(false); });

  /* ---------- Header and back to top ---------- */
  var up = document.querySelector('.to-top'), ticking = false;
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    body.classList.toggle('show-up', window.scrollY > 500);
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  up.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: motion.matches ? 'auto' : 'smooth' });
    document.querySelector('.brand').focus({ preventScroll: true });
  });

  /* ---------- Fade in on scroll (only for things below the screen at load) ---------- */
  if (!motion.matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.style.setProperty('--delay', Math.min(n++, 6) * 80 + 'ms');
        el.classList.add('is-in');
        setTimeout(function () { el.classList.remove('reveal', 'is-in'); el.style.removeProperty('--delay'); }, 1500);
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.05 });
    each('.section h2, .section .lead, .board > li, .cable, .steps > li, .local, .hours .wrap > *, .contact-list > li, .panel', function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- Picking a service starts the enquiry ---------- */
  var message = document.querySelector('textarea[name="message"]'), lastFill = '';
  each('.breaker', function (b) {
    b.addEventListener('click', function () {
      if (message.value !== lastFill) return; // keep anything they've typed
      var job = b.getAttribute('data-job');
      lastFill = message.value = job ? job + ': ' : '';
    });
  });

  /* ---------- Enquiry form (mockup: opens the visitor's own email app, filled in) ---------- */
  each('form[data-to]', function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [], blank = null;
      Array.prototype.forEach.call(form.elements, function (f) {
        if (!f.name) return;
        f.value = f.value.trim();
        if (f.required && !f.value && !blank) blank = f;
        if (f.value) lines.push(f.getAttribute('data-label') + ': ' + f.value.replace(/\r?\n/g, '\r\n'));
      });
      if (blank) { form.reportValidity(); return; }
      var link = document.createElement('a');
      link.href = 'mailto:' + form.getAttribute('data-to') + '?subject=' + encodeURIComponent('Website enquiry') + '&body=' + encodeURIComponent(lines.join('\r\n'));
      link.hidden = true;
      body.appendChild(link);
      link.click();
      link.remove();
      form.querySelector('.form-status').innerHTML = 'Your email app should open with the enquiry filled in. If it doesn&rsquo;t, call <a href="tel:+61428356092">0428 356 092</a>.';
    });
  });

  each('.year', function (y) { y.textContent = new Date().getFullYear(); });
})();
