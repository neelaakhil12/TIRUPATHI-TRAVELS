/* ==========================================================================
   TIRUPATI BALAJI TOURS & TRAVELS — Complete 137-Page Clean URL Router
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '918688624758';
  const CATALOG = window.TIRUPATI_CATALOG;
  const ALL_PAGES = CATALOG.ALL_PAGES;
  const ALIASES = CATALOG.ROUTE_ALIASES;
  const G = CATALOG.GROUPS;

  // ==================== BUILD MEGA DROPDOWNS FROM CATALOG ====================
  function buildMegaMenu(containerId, columns) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = `<div class="mega-grid">${columns
      .map(
        (col) => `
      <div class="mega-col">
        <h4>${col.title}</h4>
        ${col.items.map((item) => `<a href="${item.slug}" data-route="${item.slug}">${item.name}</a>`).join('')}
        ${col.more ? `<a href="${col.more.slug}" data-route="${col.more.slug}" class="mega-view-all">${col.more.label} →</a>` : ''}
      </div>`
      )
      .join('')}</div>`;
  }

  buildMegaMenu('megaTaxiServices', [
    {
      title: 'Taxi & Vehicle Rental (9)',
      items: G.TAXI_RENTALS.map((x) => ({ name: x.name, slug: x.slug }))
    },
    {
      title: 'Tirupati Cab Routes (12)',
      items: G.CAB_ROUTES.slice(0, 8).map((x) => ({ name: x.name, slug: x.slug })),
      more: { label: 'All 12 Cab Routes', slug: '/services' }
    },
    {
      title: 'Service Packages (10)',
      items: G.SERVICE_PACKAGES.slice(0, 8).map((x) => ({ name: x.name, slug: x.slug })),
      more: { label: 'All Services & Guides', slug: '/services' }
    }
  ]);

  buildMegaMenu('megaTourPackages', [
    {
      title: 'Popular Temple Tours (26)',
      items: G.TOUR_PACKAGES.slice(0, 9).map((x) => ({ name: x.name, slug: x.slug })),
      more: { label: 'View All 26 Packages', slug: '/trip' }
    },
    {
      title: 'City to Tirupati (16)',
      items: G.CITY_TO_TIRUPATI.slice(0, 9).map((x) => ({ name: `${x.city} to Tirupati`, slug: x.slug })),
      more: { label: 'All 16 Cities', slug: '/trip' }
    },
    {
      title: 'Package Categories (6)',
      items: G.LISTING_CATEGORIES.map((x) => ({ name: x.name, slug: x.slug }))
    }
  ]);

  buildMegaMenu('megaDestinations', [
    {
      title: 'Andhra & Tamil Nadu',
      items: G.DESTINATIONS.slice(0, 10).map((x) => ({ name: x.name, slug: x.slug }))
    },
    {
      title: 'South India & Kerala',
      items: G.DESTINATIONS.slice(10, 20).map((x) => ({ name: x.name, slug: x.slug })),
      more: { label: 'All 20 Destinations', slug: '/places' }
    }
  ]);

  buildMegaMenu('megaDarshan', [
    {
      title: 'Free & Privilege Darshans',
      items: G.DARSHAN_INFO.slice(0, 10).map((x) => ({ name: x.name, slug: x.slug }))
    },
    {
      title: 'Special Darshans & Sevas',
      items: G.DARSHAN_INFO.slice(10, 19).map((x) => ({ name: x.name, slug: x.slug }))
    }
  ]);

  // ==================== HUB & DETAIL PAGE RENDERERS ====================
  const pageViews = document.querySelectorAll('.page-view[data-page]');
  const subPageView = document.getElementById('subPageView');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link[data-route]');
  const bottomNavLinks = document.querySelectorAll('.mobile-bottom-nav .bottom-nav-item[data-route]');

  function renderHubGroup(title, items) {
    return `
      <div class="hub-group-block">
        <h2 class="hub-group-title">${title} <span class="hub-count-pill">${items.length} Pages</span></h2>
        <div class="hub-cards-grid">
          ${items
            .map((item) => {
              const slug = item.slug || CATALOG.slugify(item.name);
              const metaLeft = item.price || item.dist || item.days || item.tag || 'View Page';
              return `
                <a href="${slug}" data-route="${slug}" class="hub-link-card" data-search-text="${(item.name + ' ' + slug).toLowerCase()}">
                  <h3>${item.name}</h3>
                  <div class="hub-link-meta">
                    <span class="hub-link-price">${metaLeft}</span>
                    <span class="hub-link-arrow">Open →</span>
                  </div>
                </a>`;
            })
            .join('')}
        </div>
      </div>`;
  }

  function renderHubPage(pageObj) {
    let groupsHtml = '';
    const slug = pageObj.slug;

    if (slug === '/services') {
      groupsHtml =
        renderHubGroup('Taxi & Vehicle Rental', G.TAXI_RENTALS) +
        renderHubGroup('Tirupati Cab Routes', G.CAB_ROUTES) +
        renderHubGroup('Service Packages', G.SERVICE_PACKAGES) +
        renderHubGroup('Tirupati Local & SEO Guides', G.SEO_PAGES);
    } else if (slug === '/destinations' || slug === '/places') {
      groupsHtml =
        renderHubGroup('All 20 Pilgrimage & Sightseeing Destinations', G.DESTINATIONS) +
        renderHubGroup('Direct Cab Routes from Tirupati', G.CAB_ROUTES);
    } else if (
      slug === '/trip' ||
      slug === '/places/temple-tour-packages' ||
      slug === '/tour/beach' ||
      slug === '/places/heritage-tour-packages' ||
      slug === '/activities'
    ) {
      let filteredTours = G.TOUR_PACKAGES;
      if (slug === '/tour/beach') {
        filteredTours = G.TOUR_PACKAGES.filter((p) => /pondicherry|mahabalipuram|south india|tamil nadu/i.test(p.name));
      } else if (slug === '/places/heritage-tour-packages') {
        filteredTours = G.TOUR_PACKAGES.filter((p) => /kanchipuram|mahabalipuram|madurai|tamil nadu|south india|pancha/i.test(p.name));
      }
      groupsHtml =
        renderHubGroup(`${pageObj.title}`, filteredTours) +
        renderHubGroup('City to Tirupati Packages', G.CITY_TO_TIRUPATI.map((c) => ({ name: `${c.city} to Tirupati`, slug: c.slug, price: c.price }))) +
        renderHubGroup('Service Packages', G.SERVICE_PACKAGES) +
        renderHubGroup('Browse by Category', G.LISTING_CATEGORIES);
    } else if (slug === '/tirumala') {
      groupsHtml =
        renderHubGroup('Tirumala & Darshan Info Guide (19 Pages)', G.DARSHAN_INFO) +
        renderHubGroup('Popular Tirupati Darshan Packages', G.TOUR_PACKAGES.slice(0, 6));
    } else if (slug === '/blog') {
      groupsHtml =
        renderHubGroup('Latest Travel & Pilgrimage Blog Posts', G.BLOG_POSTS) +
        renderHubGroup('Tirumala Darshan Guides', G.DARSHAN_INFO.slice(0, 8)) +
        renderHubGroup('Tirupati Travel Guides', G.SEO_PAGES);
    }

    subPageView.innerHTML = `
      <section class="inner-page-banner">
        <div class="container">
          <div class="breadcrumb">
            <a href="/home" data-route="/home">Home</a>
            <span>/</span>
            <strong>${pageObj.title}</strong>
          </div>
          <h1>${pageObj.title}</h1>
          <p>${pageObj.subtitle || 'Browse all dedicated pages — click any card to open its full clean-URL page with fares, itinerary & instant booking.'}</p>
        </div>
      </section>
      <section class="inner-section">
        <div class="container">
          <div class="hub-search-bar">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="search" id="hubFilterInput" placeholder="Search routes, temples, packages or darshan guides..." />
          </div>
          ${groupsHtml}
        </div>
      </section>
    `;

    const searchInput = document.getElementById('hubFilterInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        subPageView.querySelectorAll('.hub-link-card').forEach((card) => {
          const text = card.getAttribute('data-search-text') || '';
          card.style.display = !q || text.includes(q) ? '' : 'none';
        });
      });
    }
  }

  function renderDetailPage(data) {
    const tableHeadersHtml = (data.tableHeaders || []).map((h) => `<th>${h}</th>`).join('');
    const tableRowsHtml = (data.tableRows || [])
      .map((row) => `<tr>${row.map((cell, i) => `<td>${i === row.length - 1 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`)
      .join('');
    const highlightsHtml = (data.highlights || [])
      .map((item) => `<li><i class="fa-solid fa-circle-check"></i><span>${item}</span></li>`)
      .join('');

    const sameCat = Object.values(ALL_PAGES)
      .filter((p) => p.category === data.category && p.slug !== data.slug)
      .slice(0, 6);
    const relatedHtml = sameCat
      .map((r) => `<a href="${r.slug}" data-route="${r.slug}"><span>${r.name}</span><i class="fa-solid fa-arrow-right"></i></a>`)
      .join('');

    const factsHtml = data.facts
      ? `<div class="facts-strip">${data.facts
          .map((f) => `<div class="fact-box"><small>${f.label}</small><strong>${f.value}</strong></div>`)
          .join('')}</div>`
      : '';

    const isPolicy = data.type === 'policy';
    const faqs = data.faqs || [
      { q: `How do I book ${data.name}?`, a: 'Click Book Now or WhatsApp +91 86886 24758 with your travel date, passenger count & pickup point for instant confirmation.' },
      { q: 'Are your vehicles AC and well-maintained?', a: 'Yes! Every Sedan, Ertiga, Innova Crysta, Tempo Traveller, Urbania & Bus is sanitized, AC-equipped, and driven by experienced pilgrimage chauffeurs.' },
      { q: 'Is pricing transparent with no hidden charges?', a: '100% transparent! You receive complete fare, driver batta & toll details upfront before confirming.' }
    ];
    const faqsHtml = faqs
      .map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`)
      .join('');

    subPageView.innerHTML = `
      <section class="inner-page-banner">
        <div class="container">
          <div class="breadcrumb">
            <a href="/home" data-route="/home">Home</a>
            <span>/</span>
            ${data.parent && data.parent !== '/home' ? `<a href="${data.parent}" data-route="${data.parent}">${data.parentLabel}</a><span>/</span>` : ''}
            <strong>${data.name}</strong>
          </div>
          <h1>${data.title}</h1>
          <p>${data.subtitle}</p>
        </div>
      </section>

      <section class="inner-section">
        <div class="container subpage-grid">
          <div>
            ${factsHtml}

            <div class="subpage-card">
              <img src="${data.image || 'assets/hero-tirupati.jpg'}" alt="${data.title}" class="subpage-hero-img" />
              <h2>${data.highlightsTitle || 'Overview & Highlights'}</h2>
              <ul class="subpage-list">${highlightsHtml}</ul>
            </div>

            ${
              !isPolicy
                ? `<div class="subpage-card">
                    <h2>From Booking to Return — Your Journey Made Easy</h2>
                    <div class="process-steps-grid">
                      <div class="process-step"><span class="step-num">1</span><h4>Book a Car</h4><p>Share date &amp; route on WhatsApp or Call</p></div>
                      <div class="process-step"><span class="step-num">2</span><h4>Get Vehicle</h4><p>Clean AC cab arrives at your doorstep</p></div>
                      <div class="process-step"><span class="step-num">3</span><h4>Enjoy Trip</h4><p>Hassle-free darshan &amp; sightseeing</p></div>
                      <div class="process-step"><span class="step-num">4</span><h4>Return Back</h4><p>Safe, punctual drop-off with transparent bill</p></div>
                    </div>
                  </div>`
                : ''
            }

            ${
              tableRowsHtml
                ? `<div class="subpage-card">
                    <h2>${data.tableTitle || 'Tariff & Details'}</h2>
                    <div style="overflow-x:auto;">
                      <table class="tariff-table">
                        <thead><tr>${tableHeadersHtml}</tr></thead>
                        <tbody>${tableRowsHtml}</tbody>
                      </table>
                    </div>
                  </div>`
                : ''
            }

            ${
              !isPolicy
                ? `<div class="subpage-card">
                    <h2>Meet Our Awesome Fleet</h2>
                    <div class="mini-fleet-grid">
                      <button type="button" class="mini-fleet-card" data-select-vehicle="Sedan (4 Seater)" data-vehicle-rate="₹12/km"><img src="assets/car-sedan.jpg" alt="Sedan" /><strong>Etios / Dzire</strong><span>4 Seater • ₹12/km</span></button>
                      <button type="button" class="mini-fleet-card" data-select-vehicle="Ertiga (6 Seater)" data-vehicle-rate="₹16/km"><img src="assets/car-ertiga.jpg" alt="Ertiga" /><strong>Maruti Ertiga</strong><span>6 Seater • ₹16/km</span></button>
                      <button type="button" class="mini-fleet-card" data-select-vehicle="Innova Crysta (7 Seater)" data-vehicle-rate="₹19/km"><img src="assets/car-innova.jpg" alt="Innova Crysta" /><strong>Innova Crysta</strong><span>7 Seater • ₹19/km</span></button>
                      <button type="button" class="mini-fleet-card" data-select-vehicle="Tempo Traveller (12 - 16 Seater)" data-vehicle-rate="₹26/km"><img src="assets/car-tempo.jpg" alt="Tempo Traveller" /><strong>Tempo / Urbania</strong><span>12–17S • ₹26/km</span></button>
                    </div>
                  </div>

                  <div class="subpage-card">
                    <h2>Why Choose Tirupati Balaji Tours &amp; Travels</h2>
                    <div class="why-choose-grid">
                      <div class="why-card"><i class="fa-solid fa-couch"></i><h4>Comfort &amp; Luxury</h4><p>Well-cushioned AC vehicles ideal for families &amp; seniors.</p></div>
                      <div class="why-card"><i class="fa-solid fa-user-tie"></i><h4>Experienced Drivers</h4><p>Polite, multi-lingual Tirumala ghat-road specialists.</p></div>
                      <div class="why-card"><i class="fa-solid fa-indian-rupee-sign"></i><h4>Transparent Pricing</h4><p>Clear fares upfront with zero hidden charges.</p></div>
                      <div class="why-card"><i class="fa-solid fa-headset"></i><h4>24/7 Support</h4><p>Live Tirupati travel desk assistance around the clock.</p></div>
                      <div class="why-card"><i class="fa-solid fa-route"></i><h4>Customizable Packages</h4><p>Flexible timings &amp; stopovers tailored to your plan.</p></div>
                      <div class="why-card"><i class="fa-solid fa-sparkles"></i><h4>Hygienic Fleet</h4><p>Clean, sanitized interiors inspected before every trip.</p></div>
                    </div>
                  </div>

                  <div class="subpage-card">
                    <h2>Frequently Asked Questions</h2>
                    <div class="faq-list">${faqsHtml}</div>
                  </div>`
                : ''
            }
          </div>

          <aside class="subpage-sticky-box">
            <span class="modal-badge"><i class="fa-solid fa-om"></i> Instant WhatsApp Confirmation</span>
            <h3 style="font-family:'Montserrat',sans-serif;color:var(--navy);font-size:1.18rem;margin-top:4px;">${data.name}</h3>
            <div class="subpage-price-tag">
              <strong>${data.price || 'Best Quote'}</strong>
              <span>${data.priceNote || '24/7 Support'}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <button type="button" class="btn btn-orange btn-block" data-book-package="${data.title}" data-package-price="${data.price || 'Best Fare'}">
                <i class="fa-regular fa-calendar-check"></i> Book Now
              </button>
              <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Namaste! I would like details and booking for ' + data.title)}" target="_blank" rel="noopener" class="btn btn-green btn-block">
                <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
              </a>
              <a href="tel:+${WHATSAPP_NUMBER}" class="btn btn-outline-warm btn-block">
                <i class="fa-solid fa-phone"></i> Call +91 86886 24758
              </a>
            </div>
            ${
              relatedHtml
                ? `<div class="related-links-box">
                    <h4>More in ${data.category}</h4>
                    ${relatedHtml}
                  </div>`
                : ''
            }
          </aside>
        </div>
      </section>
    `;
  }

  // ==================== CLEAN URL ROUTER ====================
  function normalizeRoute(pathname) {
    let clean = (pathname || '/home').toLowerCase().replace(/\/+$/, '') || '/home';
    if (ALIASES[clean]) clean = ALIASES[clean];
    return ALL_PAGES[clean] ? clean : '/home';
  }

  function getActiveTopNav(pageObj) {
    const s = pageObj.slug;
    if (s === '/home') return '/home';
    if (s === '/about-us') return '/about-us';
    if (s === '/contact-us') return '/contact-us';
    if (s === '/blog' || pageObj.category === 'Blog') return '/blog';
    if (s === '/tirumala' || pageObj.category === 'Tirumala & Darshan Info') return '/tirumala';
    if (s === '/destinations' || s === '/places' || pageObj.category === 'Destinations') return '/places';
    if (
      s === '/services' ||
      pageObj.category === 'Tirupati Cab Routes' ||
      pageObj.category === 'Taxi & Vehicle Rental' ||
      pageObj.category === 'Service Packages' ||
      pageObj.category === 'Tirupati Travel Guides'
    ) {
      return '/services';
    }
    return '/trip';
  }

  function renderRoute(route, { push = false, replace = false } = {}) {
    const target = normalizeRoute(route);
    const pageObj = ALL_PAGES[target];

    const currentFull = window.location.pathname + window.location.hash;
    if (push && currentFull !== target) {
      window.history.pushState({ route: target }, '', target);
    } else if (replace || window.location.hash || window.location.pathname !== target) {
      window.history.replaceState({ route: target }, '', target);
    }

    const staticViews = ['/home', '/about-us', '/contact-us'];
    const isStatic = staticViews.includes(target);

    pageViews.forEach((view) => {
      const key = view.getAttribute('data-page');
      const show = isStatic ? key === target : key === '__subpage__';
      view.hidden = !show;
      view.classList.toggle('active', show);
    });

    if (!isStatic) {
      if (pageObj.type && pageObj.type.startsWith('hub-')) {
        renderHubPage(pageObj);
      } else {
        renderDetailPage(pageObj);
      }
    }

    document.title = `${pageObj.title} | Tirupati Balaji Tours & Travels`;

    const activeNav = getActiveTopNav(pageObj);
    desktopNavLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-route') === activeNav);
    });
    bottomNavLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-route') === activeNav);
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Initial load
  renderRoute(window.location.pathname, { replace: true });

  window.addEventListener('popstate', () => {
    renderRoute(window.location.pathname, { replace: false });
  });

  // Global delegated click handler
  document.addEventListener('click', (e) => {
    const routeLink = e.target.closest('a[data-route]');
    if (routeLink && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
      e.preventDefault();
      const route = routeLink.getAttribute('data-route');
      const parentDropdown = routeLink.closest('.has-dropdown');
      if (parentDropdown) {
        parentDropdown.classList.add('dropdown-closing');
        setTimeout(() => parentDropdown.classList.remove('dropdown-closing'), 260);
      }
      closeDrawer();
      renderRoute(route, { push: true });
      return;
    }

    const pkgBtn = e.target.closest('[data-book-package]');
    if (pkgBtn) {
      const pkgName = pkgBtn.getAttribute('data-book-package');
      const pkgPrice = pkgBtn.getAttribute('data-package-price');
      openBookingModal({
        title: `Book ${pkgName}`,
        subtitle: `Starting from ${pkgPrice} (Private AC Taxi). Fill in your trip details below.`,
        service: `${pkgName} (${pkgPrice})`,
        notes: ''
      });
      return;
    }

    const vehicleCard = e.target.closest('[data-select-vehicle]');
    if (vehicleCard) {
      const vehicleName = vehicleCard.getAttribute('data-select-vehicle');
      const rate = vehicleCard.getAttribute('data-vehicle-rate');
      openBookingModal({
        title: `Book ${vehicleName}`,
        subtitle: `Well-maintained AC ${vehicleName} starting at ${rate}.`,
        service: `Taxi Rental — ${vehicleName}`,
        vehicle: vehicleName,
        notes: ''
      });
      return;
    }

    const openBookingBtn = e.target.closest('[data-open-booking]');
    if (openBookingBtn) {
      closeDrawer();
      openBookingModal({
        title: 'Book Your Divine Journey',
        subtitle: 'Get instant confirmation & transparent pricing via WhatsApp.',
        service: 'Tirupati Darshan / Taxi Booking',
        notes: ''
      });
    }
  });

  // ==================== DEFAULT DATES & HEADER ====================
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  ['travelDate', 'taxiPageDate', 'mDate'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.min = todayStr;
      el.value = tomorrowStr;
    }
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  });

  // ==================== MOBILE DRAWER ====================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const bottomMoreBtn = document.getElementById('bottomMoreBtn');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    mobileDrawerOverlay.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileDrawerOverlay.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (bottomMoreBtn) bottomMoreBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (mobileDrawerOverlay) mobileDrawerOverlay.addEventListener('click', closeDrawer);

  // ==================== BOOKING MODAL ====================
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingModalBtn = document.getElementById('closeBookingModal');
  const bookingModalTitle = document.getElementById('bookingModalTitle');
  const bookingModalSubtitle = document.getElementById('bookingModalSubtitle');
  const modalBookingForm = document.getElementById('modalBookingForm');
  const modalSuccess = document.getElementById('modalSuccess');
  const modalSuccessText = document.getElementById('modalSuccessText');
  const whatsappDirectLink = document.getElementById('whatsappDirectLink');
  const mService = document.getElementById('mService');
  const mVehicle = document.getElementById('mVehicle');
  const mDate = document.getElementById('mDate');
  const mNotes = document.getElementById('mNotes');

  function openBookingModal({ title, subtitle, service, vehicle, date, notes } = {}) {
    if (title) bookingModalTitle.textContent = title;
    if (subtitle) bookingModalSubtitle.textContent = subtitle;
    if (service) mService.value = service;
    if (vehicle) mVehicle.value = vehicle;
    if (date && mDate) mDate.value = date;
    if (notes !== undefined) mNotes.value = notes;

    modalBookingForm.hidden = false;
    modalSuccess.hidden = true;
    bookingModal.classList.add('open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    bookingModal.classList.remove('open');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBookingModalBtn) closeBookingModalBtn.addEventListener('click', closeBookingModal);
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBookingModal();
    });
  }

  const taxiSearchForm = document.getElementById('taxiSearchForm');
  if (taxiSearchForm) {
    taxiSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const tripType = document.getElementById('tripType').value;
      const pickup = document.getElementById('pickupLocation').value.trim() || 'Tirupati';
      const dest = document.getElementById('destination').value.trim();
      const date = document.getElementById('travelDate').value;

      openBookingModal({
        title: 'Get Best Fare Quote',
        subtitle: `${tripType}: ${pickup} → ${dest}`,
        service: `${tripType} (${pickup} to ${dest})`,
        date,
        notes: `Pickup: ${pickup}, Destination: ${dest}`
      });
    });
  }

  if (modalBookingForm) {
    modalBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('mName').value.trim();
      const phone = document.getElementById('mPhone').value.trim();
      const service = mService.value.trim();
      const vehicle = mVehicle.value;
      const date = mDate.value;
      const passengers = document.getElementById('mPassengers').value;
      const notes = mNotes.value.trim();

      const msgLines = [
        'Namaste Tirupati Balaji Tours & Travels!',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service/Package: ${service}`,
        `Vehicle: ${vehicle}`,
        `Travel Date: ${date}`,
        `Passengers: ${passengers}`,
        notes ? `Notes: ${notes}` : ''
      ].filter(Boolean);

      whatsappDirectLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgLines.join('\n'))}`;
      modalSuccessText.textContent = `Thank you, ${name}! Click below to send your ${service} booking directly on WhatsApp for instant confirmation.`;
      modalBookingForm.hidden = true;
      modalSuccess.hidden = false;
    });
  }

  // Contact page form
  const contactPageForm = document.getElementById('contactPageForm');
  const contactFormStatus = document.getElementById('contactFormStatus');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const phone = document.getElementById('cPhone').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const service = document.getElementById('cService').value;
      const message = document.getElementById('cMessage').value.trim();

      const msg = [
        'Namaste Tirupati Balaji Tours & Travels!',
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : '',
        `Inquiry: ${service}`,
        `Message: ${message}`
      ].filter(Boolean).join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      contactFormStatus.hidden = false;
      contactFormStatus.innerHTML = `Thank you, ${name}! <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;color:#0e5a24;">Click here if WhatsApp did not open automatically →</a>`;
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  // Mobile carousel dots
  const carousel = document.getElementById('packagesCarousel');
  const dots = document.querySelectorAll('#packageDots .dot');
  if (carousel && dots.length) {
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        const card = carousel.children[idx];
        if (card) card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      });
    });

    carousel.addEventListener('scroll', () => {
      const cardWidth = carousel.children[0]?.offsetWidth || 260;
      const activeIdx = Math.min(dots.length - 1, Math.max(0, Math.round(carousel.scrollLeft / (cardWidth + 14))));
      dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeDrawer();
    }
  });
});
