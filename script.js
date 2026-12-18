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

  // ==================== POPULATE HOME PAGE A-TO-Z LIVE SITE SECTIONS ====================
  function populateHomeSections() {
    // 1. All 24 Rich Live-Matched Tour Package Cards (with Route, Itinerary, Multi-Vehicle Prices, Inclusions & Call/WhatsApp/Details)
    const allToursEl = document.getElementById('homeAllToursBlock');
    const richCards = window.RICH_TOUR_CARDS || [];
    if (allToursEl && richCards.length) {
      let currentFilter = 'all';
      let showAll = false;

      function getDaysNum(d) {
        const m = String(d || '').match(/(\d+)/);
        return m ? parseInt(m[1], 10) : 1;
      }

      function renderRichCards() {
        const filtered = richCards.filter((c) => {
          const n = getDaysNum(c.days);
          if (currentFilter === '1') return n === 1;
          if (currentFilter === '2') return n === 2;
          if (currentFilter === '3-4') return n >= 3 && n <= 4;
          if (currentFilter === '5+') return n >= 5;
          return true;
        });
        const visible = showAll || currentFilter !== 'all' ? filtered : filtered.slice(0, 6);

        allToursEl.innerHTML = `
          <div class="section-header" style="margin-top:34px;margin-bottom:18px;">
            <h3 class="section-title" style="font-size:1.45rem;">Explore All 24 Temple Tour Packages (Detailed Rates &amp; Itineraries)</h3>
            <p class="section-subtitle">Complete route, itinerary, vehicle-wise transparent pricing &amp; inclusions</p>
          </div>
          <div class="filter-pills" id="homeTourFilterBar">
            <button type="button" class="filter-pill ${currentFilter === 'all' ? 'active' : ''}" data-tf="all">All Packages (${richCards.length})</button>
            <button type="button" class="filter-pill ${currentFilter === '1' ? 'active' : ''}" data-tf="1">1 Day Tours</button>
            <button type="button" class="filter-pill ${currentFilter === '2' ? 'active' : ''}" data-tf="2">2 Days Tours</button>
            <button type="button" class="filter-pill ${currentFilter === '3-4' ? 'active' : ''}" data-tf="3-4">3 – 4 Days</button>
            <button type="button" class="filter-pill ${currentFilter === '5+' ? 'active' : ''}" data-tf="5+">5 – 7 Days</button>
          </div>
          <div class="rich-tour-grid">
            ${visible
              .map(
                (c) => `
              <article class="rich-tour-card">
                <a href="${c.slug}" data-route="${c.slug}" class="rich-tour-media">
                  <img src="${c.img}" alt="${c.title}" loading="lazy" />
                  <span class="rich-badge-days"><i class="fa-regular fa-calendar"></i> ${c.days}</span>
                  <span class="rich-badge-pop">★ Most Popular</span>
                </a>
                <div class="rich-tour-body">
                  <h3><a href="${c.slug}" data-route="${c.slug}">${c.title}</a></h3>
                  ${c.route ? `<div class="rich-tour-route"><i class="fa-solid fa-route"></i> ${c.route}</div>` : ''}
                  ${c.itinerary ? `<p class="rich-tour-itin"><strong>Itinerary:</strong> ${c.itinerary}</p>` : ''}
                  <div class="rich-tour-prices">
                    ${c.prices
                      .slice(0, 4)
                      .map((p) => `<div class="rich-price-pill"><span>🚘 ${p.vehicle}</span><strong>${p.price}</strong></div>`)
                      .join('')}
                  </div>
                  ${c.inclusions ? `<div class="rich-tour-inc">${c.inclusions}</div>` : ''}
                  <div class="rich-tour-actions">
                    <a href="tel:+${WHATSAPP_NUMBER}" class="btn btn-outline-warm"><i class="fa-solid fa-phone"></i> Call</a>
                    <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Namaste! I want to book ' + c.title)}" target="_blank" rel="noopener" class="btn btn-green"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
                    <a href="${c.slug}" data-route="${c.slug}" class="btn btn-orange">Details →</a>
                  </div>
                </div>
              </article>`
              )
              .join('')}
          </div>
          ${
            currentFilter === 'all' && filtered.length > 6
              ? `<div class="view-all-wrap">
                  <button type="button" class="btn btn-outline-warm" id="toggleRichToursBtn">
                    <span>${showAll ? 'Show Fewer Packages' : `Show All ${filtered.length} Detailed Tour Packages`}</span>
                    <i class="fa-solid ${showAll ? 'fa-arrow-up' : 'fa-arrow-down'}"></i>
                  </button>
                </div>`
              : ''
          }
        `;

        allToursEl.querySelectorAll('#homeTourFilterBar .filter-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            currentFilter = btn.getAttribute('data-tf');
            renderRichCards();
          });
        });

        const toggleBtn = document.getElementById('toggleRichToursBtn');
        if (toggleBtn) {
          toggleBtn.addEventListener('click', () => {
            showAll = !showAll;
            renderRichCards();
          });
        }
      }

      renderRichCards();
    }

    // 2. Tirupati Balaji Darshan Packages & All 19 Tirumala Darshan Types
    const darshanEl = document.getElementById('homeDarshanGrid');
    if (darshanEl) {
      darshanEl.innerHTML = `
        <div class="hub-cards-grid" style="margin-bottom:20px;">
          <a href="/tour/1-day-tirupati-balaji-darshan-package-from-tirupati" data-route="/tour/1-day-tirupati-balaji-darshan-package-from-tirupati" class="hub-link-card">
            <h3>1 Day Tirupati Balaji Darshan Package</h3>
            <div class="hub-link-meta"><span class="hub-link-price">From ₹3,500</span><span class="hub-link-arrow">View Itinerary →</span></div>
          </a>
          <a href="/tour/2-days-tirupati-darshan-package-from-tirupati" data-route="/tour/2-days-tirupati-darshan-package-from-tirupati" class="hub-link-card">
            <h3>2 Days Tirupati Balaji Darshan Package</h3>
            <div class="hub-link-meta"><span class="hub-link-price">From ₹6,200</span><span class="hub-link-arrow">View Itinerary →</span></div>
          </a>
          <a href="/tirumala/srivani-darshan" data-route="/tirumala/srivani-darshan" class="hub-link-card">
            <h3>Srivani Trust VIP Break Darshan</h3>
            <div class="hub-link-meta"><span class="hub-link-price">VIP Guide</span><span class="hub-link-arrow">Open Guide →</span></div>
          </a>
          <a href="/tirumala/seegrah-darshan" data-route="/tirumala/seegrah-darshan" class="hub-link-card">
            <h3>₹300 Special Entry (Seegrah) Darshan</h3>
            <div class="hub-link-meta"><span class="hub-link-price">SED Guide</span><span class="hub-link-arrow">Open Guide →</span></div>
          </a>
        </div>
        <h3 class="home-sublabel"><i class="fa-solid fa-om"></i> Complete Tirumala &amp; Darshan Info (19 Guides)</h3>
        <div class="home-pill-grid">
          ${G.DARSHAN_INFO.map((d) => `<a href="${d.slug}" data-route="${d.slug}" class="home-pill-link"><i class="fa-solid fa-om"></i><span>${d.name}</span></a>`).join('')}
        </div>`;
    }

    // 3. Complete 11-Vehicle Fleet Strip (Etios, Ertiga, Innova Crysta, Tempo 12/17/20, Urbania 12/16, Bus 27/40/50)
    const fleetEl = document.getElementById('homeFullFleetBlock');
    if (fleetEl) {
      const extraFleet = [
        { name: 'Tempo 12 Seater', route: '/tempo-traveller-rental-in-tirupati', price: '₹26/km' },
        { name: 'Tempo 17 Seater', route: '/tempo-traveller-rental-in-tirupati', price: '₹28/km' },
        { name: 'Tempo 20 Seater', route: '/tempo-traveller-rental-in-tirupati', price: '₹30/km' },
        { name: 'Urbania 12 Seater', route: '/urbania-traveller-rental-in-tirupati', price: '₹32/km' },
        { name: 'Urbania 16 Seater', route: '/urbania-traveller-rental-in-tirupati', price: '₹35/km' },
        { name: 'Bus 27 Seater', route: '/bus-rental-in-tirupati', price: '₹42/km' },
        { name: 'Bus 40 Seater', route: '/bus-rental-in-tirupati', price: '₹48/km' },
        { name: 'Bus 50 Seater', route: '/bus-rental-in-tirupati', price: '₹55/km' },
        { name: 'Innova Crysta Rental', route: '/innova-crysta-rental-in-tirupati', price: '₹19/km' },
        { name: 'Car for Rent (Day Rentals)', route: '/car-for-rent-in-tirupati-day-rentals', price: '₹1,800/day' }
      ];
      fleetEl.innerHTML = `
        <h3 class="home-sublabel"><i class="fa-solid fa-bus"></i> Group Fleet: Tempo Traveller, Force Urbania &amp; Luxury Buses</h3>
        <div class="home-pill-grid">
          ${extraFleet.map((f) => `<a href="${f.route}" data-route="${f.route}" class="home-pill-link"><i class="fa-solid fa-car-side"></i><span>${f.name} — ${f.price}</span></a>`).join('')}
        </div>`;
    }

    // 4. All 12 Tirupati Cab Routes
    const cabRoutesEl = document.getElementById('homeCabRoutesGrid');
    if (cabRoutesEl) {
      cabRoutesEl.innerHTML = `<div class="hub-cards-grid">${G.CAB_ROUTES.map(
        (r) => `
          <a href="${r.slug}" data-route="${r.slug}" class="hub-link-card">
            <h3>${r.name} Taxi</h3>
            <div class="hub-link-meta"><span class="hub-link-price">${r.dist} • ${r.price}</span><span class="hub-link-arrow">Book →</span></div>
          </a>`
      ).join('')}</div>`;
    }

    // 5. All 10 Service Packages + 9 Taxi Rentals + 10 SEO Guides
    const servicesEl = document.getElementById('homeServicesGrid');
    if (servicesEl) {
      servicesEl.innerHTML = `
        <div class="hub-cards-grid" style="margin-bottom:20px;">
          ${G.SERVICE_PACKAGES.map(
            (s) => `
            <a href="${s.slug}" data-route="${s.slug}" class="hub-link-card">
              <h3>${s.name}</h3>
              <div class="hub-link-meta"><span class="hub-link-price">${s.price}</span><span class="hub-link-arrow">Explore →</span></div>
            </a>`
          ).join('')}
        </div>
        <h3 class="home-sublabel"><i class="fa-solid fa-taxi"></i> Premium Taxi &amp; Vehicle Rental Services in Tirupati</h3>
        <div class="home-pill-grid">
          ${G.TAXI_RENTALS.concat(G.SEO_PAGES).map((t) => `<a href="${t.slug}" data-route="${t.slug}" class="home-pill-link"><i class="fa-solid fa-check"></i><span>${t.name}</span></a>`).join('')}
        </div>`;
    }

    // 6. All 16 City to Tirupati Packages
    const citiesEl = document.getElementById('homeCitiesGrid');
    if (citiesEl) {
      citiesEl.innerHTML = `<div class="hub-cards-grid">${G.CITY_TO_TIRUPATI.map(
        (c) => `
          <a href="${c.slug}" data-route="${c.slug}" class="hub-link-card">
            <h3>${c.city} to Tirupati</h3>
            <div class="hub-link-meta"><span class="hub-link-price">${c.price}</span><span class="hub-link-arrow">Package →</span></div>
          </a>`
      ).join('')}</div>`;
    }

    // 7. Pick Your Perfect Plan (5) + All 20 Destinations
    const destEl = document.getElementById('homeDestinationsGrid');
    if (destEl) {
      const plans = [
        { name: 'Balaji Darshan Packages', slug: '/services/balaji-darshan-packages', icon: 'fa-gopuram' },
        { name: 'Beach Packages', slug: '/tour/beach', icon: 'fa-umbrella-beach' },
        { name: 'Heritage Tour Packages', slug: '/places/heritage-tour-packages', icon: 'fa-landmark' },
        { name: 'Taxi Packages', slug: '/services', icon: 'fa-taxi' },
        { name: 'Temple Tour Packages', slug: '/places/temple-tour-packages', icon: 'fa-om' }
      ];
      destEl.innerHTML = `
        <div class="home-plan-grid">
          ${plans
            .map(
              (p) => `
            <a href="${p.slug}" data-route="${p.slug}" class="home-plan-card">
              <i class="fa-solid ${p.icon}"></i>
              <strong>${p.name}</strong>
              <span>Explore Plan →</span>
            </a>`
            )
            .join('')}
        </div>
        <h3 class="home-sublabel"><i class="fa-solid fa-map-location-dot"></i> All 20 Pilgrim &amp; Tourist Destinations</h3>
        <div class="home-pill-grid">
          ${G.DESTINATIONS.map((d) => `<a href="${d.slug}" data-route="${d.slug}" class="home-pill-link"><i class="fa-solid fa-location-dot"></i><span>${d.name} (${d.dist})</span></a>`).join('')}
        </div>`;
    }

    // 8. Updated News And Blog From Travelers
    const blogEl = document.getElementById('homeBlogGrid');
    if (blogEl) {
      const featuredPosts = [
        { title: 'Pancha Bhoota Lingas: Complete Guide to Shiva’s Five Element Temples', slug: '/pancha-bhoota-lingas', img: 'assets/pkg-pancha-linga.jpg', tag: 'Pilgrimage Guide' },
        { title: 'Innova Crysta Rental in Tirupati with Driver: Rates, Routes & Booking', slug: '/innova-crysta-rental-in-tirupati', img: 'assets/car-innova.jpg', tag: 'Fleet Guide' },
        { title: 'Tirupati VIP Break Darshan: Srivani Ticket Booking, Cost & Timings', slug: '/tirupati-vip-break-darshan', img: 'assets/hero-tirupati.jpg', tag: 'Darshan Guide' },
        { title: 'Wedding Bus Rental in Tirupati: Complete Group Booking Guide', slug: '/wedding-bus-rental-in-tirupati', img: 'assets/car-tempo.jpg', tag: 'Group Travel' },
        { title: 'Tirupati Airport Taxi: Pickup & Drop Guide (Renigunta - TIR)', slug: '/tirupati-airport-taxi-pickup-drop-guide', img: 'assets/car-ertiga.jpg', tag: 'Airport Guide' },
        { title: 'Local Packages in Tirupati Guide: Cover Top Temples in 1 Day', slug: '/local-packages-in-tirupati-guide', img: 'assets/pkg-tirupati.jpg', tag: 'Local Sightseeing' }
      ];
      blogEl.innerHTML = `<div class="blog-grid" style="margin-top:0;">${featuredPosts
        .map(
          (b) => `
          <article class="blog-card">
            <img src="${b.img}" alt="${b.title}" loading="lazy" />
            <div class="blog-body">
              <span class="blog-tag">${b.tag}</span>
              <h3>${b.title}</h3>
              <a href="${b.slug}" data-route="${b.slug}" class="blog-read-link">Read Full Guide <i class="fa-solid fa-arrow-right"></i></a>
            </div>
          </article>`
        )
        .join('')}</div>`;
    }
  }

  populateHomeSections();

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

  function renderDetailPage(rawData) {
    // Enrich any /tour/... page with exact live Route, Itinerary, Multi-Vehicle Prices & Inclusions!
    const liveMatch = (window.RICH_TOUR_CARDS || []).find((c) => c.slug === rawData.slug);
    const data = liveMatch
      ? {
          ...rawData,
          title: liveMatch.title,
          price: (liveMatch.prices[0] && liveMatch.prices[0].price) || rawData.price,
          priceNote: `${liveMatch.days} • Private AC Taxi`,
          highlightsTitle: `${liveMatch.title} — Route, Itinerary & Inclusions`,
          highlights: [
            liveMatch.route ? `Route: ${liveMatch.route}` : null,
            liveMatch.itinerary ? `Itinerary: ${liveMatch.itinerary}` : null,
            liveMatch.inclusions ? `Inclusions & Exclusions: ${liveMatch.inclusions}` : null,
            'Doorstep pickup & drop from Tirupati Railway Station, Airport, Bus Stand or Hotel',
            '24/7 Tirupati Travel Expert Support (Mr. Sarath): +91 86886 24758'
          ].filter(Boolean),
          tableTitle: 'Vehicle & Transparent Package Prices',
          tableHeaders: ['Vehicle Type', 'Duration', 'Package Price'],
          tableRows: liveMatch.prices.map((p) => [p.vehicle, liveMatch.days, p.price])
        }
      : rawData;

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
