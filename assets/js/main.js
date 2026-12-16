/* FinFlowra site — shared layout and behaviour (no dependencies).
 *
 * To add a product, consulting service or job opening, add it to SITE below:
 * the header, footer, contact-form and application-form options update on every page.
 * Then add its content section to products.html, consulting.html or careers.html.
 */
var SITE = {
  email: 'hello@finflowra.com',
  careersEmail: 'hello@finflowra.com', // change to a dedicated careers inbox if you have one

  products: [
    { id: 'blackrock',     name: 'BlackRock',     sub: 'Core Banking OS' },
    { id: 'lendflexi',     name: 'LendFlexi',     sub: 'Loan Origination & Management' },
    { id: 'paypro',        name: 'PayPro',        sub: 'Payment Gateway', isNew: true },
    { id: 'reconpro',      name: 'ReconPro',      sub: 'Reconciliation' },
    { id: 'disputepro',    name: 'DisputePro',    sub: 'Disputes & Chargebacks' },
    { id: 'onboardstudio', name: 'OnboardStudio', sub: 'KYC / KYB Onboarding' },
    { id: 'riskengine',    name: 'RiskEngine',    sub: 'Customer Risk Rating & Alerts' }
  ],

  consulting: [
    { id: 'product-engineering', name: 'FinTech Product Engineering' },
    { id: 'payments',            name: 'Payment Gateway & Processing' },
    { id: 'core-banking',        name: 'Core Banking & BaaS' },
    { id: 'cloud-native',        name: 'Microservices & Cloud-Native' },
    { id: 'ai-engineering',      name: 'AI-Driven Engineering' },
    { id: 'payment-security',    name: 'PCI DSS & Payment Security' },
    { id: 'modernization',       name: 'Integration & Modernization' }
  ],

  jobs: [
    { id: 'senior-pm-payment-gateway', title: 'Senior Product Manager – Payment Gateway' },
    { id: 'lead-engineer-ai-coding',   title: 'Lead Engineer – AI-Assisted Coding' },
    { id: 'software-engineering-intern', title: 'Software Engineering Intern (3 openings)' }
  ],

  nav: [
    { href: 'index.html',      label: 'Home',       page: 'home' },
    { href: 'products.html',   label: 'Products',   page: 'products' },
    { href: 'index.html#platform', label: 'Platform' },
    { href: 'consulting.html', label: 'Consulting', page: 'consulting' },
    { href: 'about.html',      label: 'About Us',   page: 'about' },
    { href: 'careers.html',    label: 'Careers',    page: 'careers' },
    { href: 'index.html#contact', label: 'Contact Us' }
  ]
};

(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var page = document.body.getAttribute('data-page') || '';

  /* ---------- shared line icons ---------- */
  var ICONS = {
    bank: '<path d="M3 10h18L12 4 3 10zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    loan: '<path d="M3 17l5-5 4 4 8-9"/><path d="M15 7h5v5"/>',
    recon: '<path d="M4 7h11M4 7l3-3M4 7l3 3M20 17H9m11 0l-3-3m3 3l-3 3"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M15 10h3M15 13h3"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    dispute: '<path d="M9 4h6l1 2h3v14H5V6h3l1-2z"/><path d="M9 11h6M9 15h4"/>',
    pay: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    doc: '<path d="M14 3H6v18h12V7l-4-4z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4l2-2z"/><path d="M10 21h4"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    log: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    cloud: '<path d="M7 18a5 5 0 01-.6-9.96A6 6 0 0118 9a4.5 4.5 0 01-.5 9H7z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 15c2 .6 3.2 2.3 3.5 5"/>',
    api: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    scale: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0V8zM12 17v4"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    store: '<path d="M4 9l1.5-5h13L20 9M4 9h16M4 9v11h16V9M9 20v-6h6v6"/>',
    route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 000-7H9a3.5 3.5 0 010-7h6.5"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
    grad: '<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v5"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    refresh: '<path d="M20 11a8 8 0 00-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0014.3 4.9L20 16M20 20v-4h-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  var sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<linearGradient id="aiGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1fa463"/><stop offset="1" stop-color="#8bd346"/></linearGradient>';
  Object.keys(ICONS).forEach(function (k) {
    sprite += '<symbol id="i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</symbol>';
  });
  document.body.insertAdjacentHTML('afterbegin', sprite + '</defs></svg>');
  var icon = function (k) { return '<svg aria-hidden="true"><use href="#i-' + k + '"/></svg>'; };

  /* ---------- header ---------- */
  var header = $('#site-header');
  if (header) {
    var links = SITE.nav.map(function (n) {
      var cur = n.page && n.page === page ? ' aria-current="page"' : '';
      return '<a href="' + n.href + '"' + cur + '>' + esc(n.label) + '</a>';
    }).join('');
    header.className = 'site-header';
    header.innerHTML =
      '<div class="wrap nav">' +
        '<a href="index.html" class="brand" aria-label="FinFlowra home"><img src="assets/img/finflowra-mark.png" alt="" width="40" height="40"><span class="brand-word">Fin<span>Flowra</span></span></a>' +
        '<div class="nav-right">' +
          '<nav class="nav-links" id="nav" aria-label="Main">' + links +
            '<a href="index.html#contact" class="btn btn-primary btn-sm" data-demo="">Book a Demo</a></nav>' +
          '<button class="icon-btn theme-btn" id="themeBtn" type="button" aria-label="Switch to dark theme">' +
            '<span class="sun">' + icon('moon') + '</span><span class="moon">' + icon('sun') + '</span></button>' +
          '<button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">' + icon('menu') + '</button>' +
        '</div>' +
      '</div>';
  }

  /* ---------- footer ---------- */
  var footer = $('#site-footer');
  if (footer) {
    var li = function (href, text) { return '<li><a href="' + href + '">' + esc(text) + '</a></li>'; };
    footer.className = 'footer';
    footer.innerHTML =
      '<div class="wrap">' +
        '<div><div class="f-brand"><img src="assets/img/finflowra-mark.png" alt="" width="34" height="34">FinFlowra</div>' +
          '<p>Enterprise-grade, AI-ready banking, lending and payments software for banks, NBFCs, payment gateways and payment orchestrators.</p></div>' +
        '<div><h4>Products</h4><ul>' + SITE.products.map(function (p) { return li('products.html#' + p.id, p.name); }).join('') + '</ul></div>' +
        '<div><h4>Consulting</h4><ul>' + SITE.consulting.map(function (c) { return li('consulting.html#' + c.id, c.name); }).join('') + '</ul></div>' +
        '<div><h4>Company</h4><ul>' + li('about.html', 'About Us') + li('about.html#leadership', 'Leadership') + li('index.html#platform', 'Platform') + li('index.html#ai', 'FinFlowra AI') +
          li('index.html#trust', 'Security & Trust') + li('careers.html', 'Careers') + li('index.html#contact', 'Contact Us') + '</ul></div>' +
        '<div><h4>Careers</h4><ul>' + SITE.jobs.map(function (j) { return li('careers.html#' + j.id, j.title); }).join('') + '</ul></div>' +
        '<div class="f-bottom"><span>© <span id="year"></span> FinFlowra. All rights reserved.</span>' +
          '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a></div>' +
      '</div>';
    $('#year').textContent = new Date().getFullYear();
  }

  /* ---------- form options from config ---------- */
  var productSelect = $('#f-product');
  if (productSelect) {
    productSelect.innerHTML = '<option value="">General enquiry</option>' +
      SITE.products.map(function (p) { return '<option>' + esc(p.name) + '</option>'; }).join('') +
      '<option>Consulting Services</option>';
  }
  var roleSelect = $('#a-role');
  if (roleSelect) {
    roleSelect.innerHTML = SITE.jobs.map(function (j) { return '<option value="' + j.id + '">' + esc(j.title) + '</option>'; }).join('') +
      '<option value="general">General application</option>';
  }

  /* ---------- theme ---------- */
  var root = document.documentElement, themeBtn = $('#themeBtn');
  var syncThemeBtn = function () {
    if (themeBtn) themeBtn.setAttribute('aria-label', root.getAttribute('data-theme') === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  };
  if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', 'light');
  syncThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('ff-theme', next); } catch (e) { /* storage unavailable */ }
      syncThemeBtn();
    });
  }

  /* ---------- mobile menu ---------- */
  var nav = $('#nav'), menuBtn = $('#menuBtn');
  var setMenu = function (open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = icon(open ? 'close' : 'menu');
  };
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false); });
  }

  /* ---------- product filters (home overview + products page) ---------- */
  var filters = $$('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-f');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      $$('[data-cat]').forEach(function (c) { c.hidden = !(f === 'all' || c.getAttribute('data-cat').split(' ').indexOf(f) > -1); });
    });
  });

  /* ---------- "demo" buttons preselect the product in the contact form ---------- */
  var selectProduct = function (name) {
    if (!productSelect) return;
    productSelect.value = name || '';
    var n = $('#f-name');
    setTimeout(function () { if (n) n.focus({ preventScroll: true }); }, 500);
  };
  $$('[data-demo]').forEach(function (b) {
    var p = b.getAttribute('data-demo');
    if (productSelect) {
      b.addEventListener('click', function () { selectProduct(p); });
    } else if (p) {
      // on other pages, carry the product to the home page's contact form
      b.setAttribute('href', 'index.html?product=' + encodeURIComponent(p) + '#contact');
    }
  });
  var qp = /[?&]product=([^&#]+)/.exec(location.search);
  if (qp && productSelect) selectProduct(decodeURIComponent(qp[1].replace(/\+/g, ' ')));

  /* ---------- apply buttons preselect the role ---------- */
  $$('[data-apply]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (roleSelect) roleSelect.value = b.getAttribute('data-apply');
      var n = $('#a-name');
      setTimeout(function () { if (n) n.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- forms open the visitor's email app with the details filled in ---------- */
  var validEmail = function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); };
  var demoForm = $('#demoForm');
  if (demoForm) {
    demoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = $('#formNote');
      var name = $('#f-name').value.trim(), email = $('#f-email').value.trim();
      if (!name || !validEmail(email)) { note.textContent = 'Please enter your name and a valid work email.'; return; }
      var product = productSelect.value || 'General enquiry';
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nCompany: ' + $('#f-company').value.trim() +
        '\nInterested in: ' + product + '\n\n' + $('#f-msg').value.trim();
      window.location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Demo request: ' + product) +
        '&body=' + encodeURIComponent(body);
      note.textContent = 'Your email app should open with the request ready to send. If it doesn’t, email us at ' + SITE.email + '.';
    });
  }
  var applyForm = $('#applyForm');
  if (applyForm) {
    applyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = $('#applyNote');
      var name = $('#a-name').value.trim(), email = $('#a-email').value.trim();
      if (!name || !validEmail(email)) { note.textContent = 'Please enter your name and a valid email.'; return; }
      var role = roleSelect.options[roleSelect.selectedIndex].text;
      var body = 'Role: ' + role + '\nName: ' + name + '\nEmail: ' + email + '\nPhone: ' + $('#a-phone').value.trim() +
        '\nLinkedIn / portfolio: ' + $('#a-link').value.trim() + '\nTotal experience: ' + $('#a-exp').value.trim() +
        '\n\n' + $('#a-msg').value.trim() + '\n\n(Please attach your CV to this email.)';
      window.location.href = 'mailto:' + SITE.careersEmail + '?subject=' + encodeURIComponent('Application: ' + role + ' – ' + name) +
        '&body=' + encodeURIComponent(body);
      note.textContent = 'Your email app should open with your application ready. Attach your CV and send it to ' + SITE.careersEmail + '.';
    });
  }

  /* ---------- sticky sub-navigation highlights the section in view ---------- */
  var subLinks = $$('.subnav a');
  if (subLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    subLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          subLinks.forEach(function (a) { a.classList.remove('active'); });
          var a = byId[en.target.id], bar = a.parentNode;
          a.classList.add('active');
          // keep the active link visible in the horizontally scrolling bar, without moving the page
          bar.scrollLeft = a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2;
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) so.observe(el); });
  }

  /* ---------- reveal on scroll ---------- */
  var items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
