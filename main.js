document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var header = document.querySelector('header.site');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      header.classList.toggle('open');
    });
  }

  // mark active nav link
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // reveal-on-scroll for cards/sections
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // booking form basic client-side handling (formsubmit.co posts natively;
  // this just improves the UX after submit if opened without redirect)
  var forms = document.querySelectorAll('form.booking');
  forms.forEach(function (form) {
    form.addEventListener('submit', function () {
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.textContent = 'Sending…';
        btn.disabled = true;
      }
    });
  });

  // package "Select This Package" buttons pre-check matching service boxes
  var pkgButtons = document.querySelectorAll('.pkg-select');
  pkgButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wanted = (btn.getAttribute('data-services') || '').split(',').map(function (s) { return s.trim(); });
      var boxes = document.querySelectorAll('#serviceChecks input[type="checkbox"], #briefServiceChecks input[type="checkbox"]');
      boxes.forEach(function (box) {
        box.checked = wanted.indexOf(box.value) !== -1;
      });
    });
  });

  // consultation vs brand-brief path toggle
  var pathButtons = document.querySelectorAll('.path-btn');
  var consultationForm = document.getElementById('consultationForm');
  var briefForm = document.getElementById('briefForm');
  var descConsultation = document.getElementById('pathDescConsultation');
  var descBrief = document.getElementById('pathDescBrief');
  if (pathButtons.length && consultationForm && briefForm) {
    pathButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var path = btn.getAttribute('data-path');
        pathButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var showBrief = path === 'brief';
        consultationForm.style.display = showBrief ? 'none' : '';
        briefForm.style.display = showBrief ? '' : 'none';
        if (descConsultation) descConsultation.style.display = showBrief ? 'none' : '';
        if (descBrief) descBrief.style.display = showBrief ? '' : 'none';
      });
    });
  }

  // color palette swatch picker — fills Primary/Secondary/Accent color inputs
  var paletteGrid = document.getElementById('paletteGrid');
  var colorPrimary = document.getElementById('colorPrimary');
  var colorSecondary = document.getElementById('colorSecondary');
  var colorAccent = document.getElementById('colorAccent');
  var hexPrimary = document.getElementById('hexPrimary');
  var hexSecondary = document.getElementById('hexSecondary');
  var hexAccent = document.getElementById('hexAccent');

  function syncHexLabels() {
    if (colorPrimary && hexPrimary) hexPrimary.textContent = colorPrimary.value.toUpperCase();
    if (colorSecondary && hexSecondary) hexSecondary.textContent = colorSecondary.value.toUpperCase();
    if (colorAccent && hexAccent) hexAccent.textContent = colorAccent.value.toUpperCase();
  }

  if (colorPrimary && colorSecondary && colorAccent) {
    [colorPrimary, colorSecondary, colorAccent].forEach(function (input) {
      input.addEventListener('input', syncHexLabels);
    });
    syncHexLabels();
  }

  if (paletteGrid && colorPrimary && colorSecondary && colorAccent) {
    var swatches = paletteGrid.querySelectorAll('.palette-swatch');
    swatches.forEach(function (swatch) {
      swatch.addEventListener('click', function () {
        swatches.forEach(function (s) { s.classList.remove('selected'); });
        swatch.classList.add('selected');
        var primary = swatch.getAttribute('data-primary');
        var secondary = swatch.getAttribute('data-secondary');
        var accent = swatch.getAttribute('data-accent');
        if (primary) {
          colorPrimary.value = primary;
          colorSecondary.value = secondary;
          colorAccent.value = accent;
          syncHexLabels();
        }
      });
    });
  }
});

// tap-to-enlarge lightbox for portfolio images
document.addEventListener('DOMContentLoaded', function () {
  var lb = document.getElementById('lightbox');
  if (!lb) return;
  var lbImg = lb.querySelector('img');
  document.querySelectorAll('img[data-zoom]').forEach(function (img) {
    img.addEventListener('click', function () {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  function close() { lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; }
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close(); });
});
