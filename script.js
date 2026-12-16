/* ==========================================================================
   TIRUPATI BALAJI TOURS & TRAVELS — Clean URL Router & Dropdown Sub-Pages
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '918688624758';

  const MAIN_ROUTES = {
    '/home': 'Tirupati Balaji Tours & Travels | Divine Tirupati Darshan & Taxi Services',
    '/taxi-services': 'Taxi Services in Tirupati | Tirupati Balaji Tours & Travels',
    '/tour-packages': 'Temple Tour Packages | Tirupati Balaji Tours & Travels',
    '/destinations': 'Popular Pilgrimage Destinations | Tirupati Balaji Tours & Travels',
    '/darshan-guide': 'Tirupati Balaji Darshan Guide | Tirupati Balaji Tours & Travels',
    '/about-us': 'About Us | Tirupati Balaji Tours & Travels',
    '/blog': 'Pilgrimage Travel Blog | Tirupati Balaji Tours & Travels',
    '/contact': 'Contact Us | Tirupati Balaji Tours & Travels'
  };

  const SUB_PAGES = {
    '/taxi-services/local-taxi': {
      parent: '/taxi-services',
      parentLabel: 'Taxi Services',
      title: 'Local Tirupati Taxi',
      subtitle: 'Comfortable AC cabs for Tirupati local temples, Tirumala Ghat Road drops, hotels, railway station & city sightseeing.',
      price: '₹1,800',
      priceNote: 'starts for 8 Hrs / 80 Km (Sedan AC)',
      image: 'assets/pkg-tirupati.jpg',
      highlightsTitle: 'Local Sightseeing Highlights',
      highlights: [
        'Covers Sri Padmavathi Ammavari Temple (Tiruchanoor), Govindaraja Swamy & ISKCON Temple',
        'Includes Kapila Theertham, Srinivasa Mangapuram & Vakulamatha Temple options',
        'Clean AC Sedan, Ertiga, Innova Crysta & Tempo Traveller available 24/7',
        'Courteous local drivers fluent in Telugu, Tamil, Kannada, Hindi & English',
        'Zero hidden charges — transparent driver batta and parking info upfront'
      ],
      tableTitle: 'Local Tirupati Taxi Packages',
      tableHeaders: ['Vehicle Type', 'Seating', 'Half Day (4h/40km)', 'Full Day (8h/80km)'],
      tableRows: [
        ['Sedan (Dzire / Etios)', '4 Seater', '₹1,200', '₹1,800'],
        ['Maruti Ertiga', '6 Seater', '₹1,600', '₹2,400'],
        ['Toyota Innova Crysta', '7 Seater', '₹2,000', '₹3,000'],
        ['Tempo Traveller', '12 – 16 Seater', '₹3,200', '₹4,500']
      ],
      related: [
        { label: 'Outstation Taxi', route: '/taxi-services/outstation-taxi' },
        { label: 'Tirupati Airport Transfer', route: '/taxi-services/airport-transfer' },
        { label: 'Fleet & Tariff', route: '/taxi-services/fleet-tariff' }
      ]
    },
    '/taxi-services/outstation-taxi': {
      parent: '/taxi-services',
      parentLabel: 'Taxi Services',
      title: 'Outstation Taxi from Tirupati',
      subtitle: 'Safe, punctual one-way and round-trip AC cabs from Tirupati to Chennai, Bangalore, Vellore, Arunachalam, Hyderabad & Kanchipuram.',
      price: '₹12/km',
      priceNote: 'transparent per-km outstation tariff',
      image: 'assets/pkg-arunachalam.jpg',
      highlightsTitle: 'Why Book Outstation Cabs With Us',
      highlights: [
        'Popular routes: Tirupati ↔ Chennai, Bangalore, Vellore, Arunachalam, Kanchipuram & Pondicherry',
        'Experienced highway & temple-route drivers for smooth family and senior-citizen travel',
        'Well-serviced AC vehicles with ample luggage carrier space',
        'Flexible pickup times from Tirupati Railway Station, Bus Stand, Airport or Hotels',
        '24/7 live support desk throughout your multi-day pilgrimage'
      ],
      tableTitle: 'Outstation Per-Km Tariff',
      tableHeaders: ['Vehicle', 'Seating', 'Rate / Km', 'Driver Batta / Day'],
      tableRows: [
        ['Sedan AC', '4 Seater', '₹12 / km', '₹400'],
        ['Ertiga AC', '6 Seater', '₹16 / km', '₹500'],
        ['Innova Crysta AC', '7 Seater', '₹19 / km', '₹500'],
        ['Tempo Traveller AC', '12 – 16 Seater', '₹26 / km', '₹700']
      ],
      related: [
        { label: 'Local Tirupati Taxi', route: '/taxi-services/local-taxi' },
        { label: 'Tirupati Airport Transfer', route: '/taxi-services/airport-transfer' },
        { label: 'Fleet & Tariff', route: '/taxi-services/fleet-tariff' }
      ]
    },
    '/taxi-services/airport-transfer': {
      parent: '/taxi-services',
      parentLabel: 'Taxi Services',
      title: 'Tirupati Airport Transfer (Renigunta - TIR)',
      subtitle: 'On-time Tirupati Airport pickups & drops directly to Tirupati City Hotels, Tirumala Hills, Sri Kalahasti & Vellore.',
      price: '₹1,100',
      priceNote: 'flat fare Airport to Tirupati City (Sedan AC)',
      image: 'assets/hero-tirupati.jpg',
      highlightsTitle: 'Airport Transfer Features',
      highlights: [
        'Flight-status tracking — your driver waits even if your flight is delayed',
        'Direct Airport to Tirumala Balaji Hills drop via Alipiri Ghat Road (~60 mins)',
        'Direct Airport to Tirupati City Hotels pickup/drop (~25 mins)',
        'Meet & Greet placard pickup right outside Renigunta Arrival Gate',
        'Instant driver name, vehicle number & phone shared via WhatsApp'
      ],
      tableTitle: 'Tirupati Airport Fixed Transfer Fares',
      tableHeaders: ['Route', 'Sedan (4S)', 'Ertiga (6S)', 'Innova Crysta (7S)'],
      tableRows: [
        ['Airport ↔ Tirupati City', '₹1,100', '₹1,500', '₹1,900'],
        ['Airport ↔ Tirumala Hills', '₹1,900', '₹2,500', '₹3,000'],
        ['Airport ↔ Sri Kalahasti', '₹1,400', '₹1,900', '₹2,300'],
        ['Airport ↔ Vellore / Sripuram', '₹3,200', '₹4,200', '₹5,000']
      ],
      related: [
        { label: 'Local Tirupati Taxi', route: '/taxi-services/local-taxi' },
        { label: 'Outstation Taxi', route: '/taxi-services/outstation-taxi' },
        { label: 'Fleet & Tariff', route: '/taxi-services/fleet-tariff' }
      ]
    },
    '/taxi-services/fleet-tariff': {
      parent: '/taxi-services',
      parentLabel: 'Taxi Services',
      title: 'Our Fleet & Transparent Tariff',
      subtitle: 'Choose from our well-maintained, sanitized AC fleet for solo devotees, families, and large pilgrimage groups.',
      price: '₹12/km',
      priceNote: 'all vehicles sanitized & GPS tracked',
      image: 'assets/car-innova.jpg',
      highlightsTitle: 'Fleet Quality Standards',
      highlights: [
        'Sedan (Swift Dzire / Toyota Etios) — Ideal for couples & small families (up to 4 passengers)',
        'Maruti Ertiga — Comfortable 6-seater MPV for medium family pilgrimages',
        'Toyota Innova Crysta — Premium 7-seater with captain seats & extra legroom for long tours',
        'Tempo Traveller (12–16 Seater) — Push-back seats, full AC & music system for large groups',
        'All vehicles carry valid Andhra Pradesh & Tamil Nadu interstate permits'
      ],
      tableTitle: 'Complete Vehicle Comparison',
      tableHeaders: ['Vehicle', 'Capacity', 'AC & Comfort', 'Starting Fare'],
      tableRows: [
        ['Sedan', '4 Passengers + 2 Bags', 'Full AC', '₹12 / km'],
        ['Ertiga', '6 Passengers + 3 Bags', 'Dual AC', '₹16 / km'],
        ['Innova Crysta', '7 Passengers + 4 Bags', 'Premium Dual AC', '₹19 / km'],
        ['Tempo Traveller', '12 – 16 Passengers', 'Luxury Push-back AC', '₹26 / km']
      ],
      related: [
        { label: 'Local Tirupati Taxi', route: '/taxi-services/local-taxi' },
        { label: 'Outstation Taxi', route: '/taxi-services/outstation-taxi' },
        { label: 'Tirupati Airport Transfer', route: '/taxi-services/airport-transfer' }
      ]
    },
    '/tour-packages/tirupati-darshan': {
      parent: '/tour-packages',
      parentLabel: 'Tour Packages',
      title: 'Tirupati Darshan Tour (1 Day)',
      subtitle: 'Our Bestseller 1-Day Private Taxi pilgrimage covering Tirumala Sri Venkateswara Swamy & sacred Tirupati local temples.',
      price: '₹3,500',
      priceNote: '1 Day • Private AC Taxi',
      image: 'assets/pkg-tirupati.jpg',
      highlightsTitle: '1-Day Itinerary & Inclusions',
      highlights: [
        'Pickup from Tirupati Railway Station, Bus Stand, Airport or Hotel',
        'Drive up Tirumala Hills & drop at nearest Darshan Reporting Complex',
        'Visit Sri Varaha Swamy Temple & Tirumala local viewpoints (time permitting)',
        'Return downhill to visit Sri Padmavathi Ammavari Temple (Tiruchanoor)',
        'Optional stop at Govindaraja Swamy, Kapila Theertham & ISKCON Temple',
        'Includes Private AC Vehicle, Fuel, Driver Batta & Tirumala Ghat Permit'
      ],
      tableTitle: 'Package Pricing by Vehicle',
      tableHeaders: ['Vehicle', 'Max Passengers', 'Duration', 'Package Price'],
      tableRows: [
        ['Sedan AC', '4 Passengers', '1 Day', '₹3,500'],
        ['Ertiga AC', '6 Passengers', '1 Day', '₹4,500'],
        ['Innova Crysta AC', '7 Passengers', '1 Day', '₹5,500'],
        ['Tempo Traveller', '12 – 16 Passengers', '1 Day', '₹8,500']
      ],
      related: [
        { label: 'Arunachalam Tour', route: '/tour-packages/arunachalam' },
        { label: 'Golden Temple (Sripuram)', route: '/tour-packages/golden-temple' },
        { label: 'Pancha Linga Tour', route: '/tour-packages/pancha-linga' }
      ]
    },
    '/tour-packages/arunachalam': {
      parent: '/tour-packages',
      parentLabel: 'Tour Packages',
      title: 'Arunachalam Tour (Tiruvannamalai)',
      subtitle: 'Sacred 1-Day pilgrimage from Tirupati to Arunachaleswarar Temple, Agni Lingam & Sri Ramana Maharshi Ashram.',
      price: '₹7,000',
      priceNote: '1 Day • Private AC Taxi (Round Trip)',
      image: 'assets/pkg-arunachalam.jpg',
      highlightsTitle: 'Tour Itinerary & Highlights',
      highlights: [
        'Early morning 5:00 AM pickup from Tirupati for a relaxed, unhurried drive',
        'Darshan at Sri Arunachaleswarar (Annamalaiyar) Temple, Tiruvannamalai',
        'Peaceful visit to Sri Ramana Maharshi Ashram & Yogi Ramsuratkumar Ashram',
        'Optional Girivalam sacred hill circumambulation drive covering Ashta Lingams',
        'Special Pournami Full-Moon night-return packages also available'
      ],
      tableTitle: 'Arunachalam Package Tariff',
      tableHeaders: ['Vehicle', 'Max Passengers', 'Trip Type', 'Package Price'],
      tableRows: [
        ['Sedan AC', '4 Passengers', '1 Day Round Trip', '₹7,000'],
        ['Ertiga AC', '6 Passengers', '1 Day Round Trip', '₹8,800'],
        ['Innova Crysta AC', '7 Passengers', '1 Day Round Trip', '₹10,500'],
        ['Tempo Traveller', '12 – 16 Passengers', '1 Day Round Trip', '₹15,000']
      ],
      related: [
        { label: 'Tirupati Darshan Tour', route: '/tour-packages/tirupati-darshan' },
        { label: 'Golden Temple (Sripuram)', route: '/tour-packages/golden-temple' },
        { label: 'Pancha Linga Tour', route: '/tour-packages/pancha-linga' }
      ]
    },
    '/tour-packages/golden-temple': {
      parent: '/tour-packages',
      parentLabel: 'Tour Packages',
      title: 'Golden Temple Tour (Sripuram, Vellore)',
      subtitle: 'Experience the radiant Sri Lakshmi Narayani Golden Temple in Vellore combined with Kanipakam Vinayaka Swamy.',
      price: '₹5,000',
      priceNote: '1 Day • Private AC Taxi',
      image: 'assets/pkg-golden-temple.jpg',
      highlightsTitle: 'Tour Itinerary & Highlights',
      highlights: [
        'Pickup from Tirupati & morning visit to Kanipakam Swayambhu Vinayaka Temple',
        'Scenic drive to Vellore Sripuram Golden Temple (covered in pure gold leaf)',
        'Walk along the tranquil star-shaped spiritual pathway for Mahalakshmi Darshan',
        'Optional evening visit to Vellore Fort & Jalakandeswarar Temple',
        'Comfortable evening drop back at your Tirupati hotel or railway station'
      ],
      tableTitle: 'Golden Temple Package Tariff',
      tableHeaders: ['Vehicle', 'Max Passengers', 'Duration', 'Package Price'],
      tableRows: [
        ['Sedan AC', '4 Passengers', '1 Day', '₹5,000'],
        ['Ertiga AC', '6 Passengers', '1 Day', '₹6,200'],
        ['Innova Crysta AC', '7 Passengers', '1 Day', '₹7,500'],
        ['Tempo Traveller', '12 – 16 Passengers', '1 Day', '₹11,500']
      ],
      related: [
        { label: 'Tirupati Darshan Tour', route: '/tour-packages/tirupati-darshan' },
        { label: 'Arunachalam Tour', route: '/tour-packages/arunachalam' },
        { label: 'Pancha Linga Tour', route: '/tour-packages/pancha-linga' }
      ]
    },
    '/tour-packages/pancha-linga': {
      parent: '/tour-packages',
      parentLabel: 'Tour Packages',
      title: 'Pancha Linga Tour (3 Days)',
      subtitle: 'Complete 3-Day Pancha Bhoota Stalam Shiva Pilgrimage covering Air, Earth, Fire, Space & Water elemental temples.',
      price: '₹19,500',
      priceNote: '3 Days • Private AC Taxi',
      image: 'assets/pkg-pancha-linga.jpg',
      highlightsTitle: '3-Day Sacred Itinerary',
      highlights: [
        'Day 1: Sri Kalahasti (Vayu / Air Lingam) → Kanchipuram Ekambareswarar (Prithvi / Earth Lingam)',
        'Day 2: Tiruvannamalai Arunachaleswarar (Agni / Fire Lingam) → Chidambaram Natarajar (Akasha / Space)',
        'Day 3: Trichy Jambukeswarar Thiruvanaikaval (Appu / Water Lingam) → Return to Tirupati',
        'Private AC cab with experienced multi-day pilgrimage driver throughout all 3 days',
        'Hotel recommendations & customizable stopovers at Srirangam or Vellore Golden Temple'
      ],
      tableTitle: '3-Day Pancha Linga Tariff',
      tableHeaders: ['Vehicle', 'Max Passengers', 'Duration', 'Package Price'],
      tableRows: [
        ['Sedan AC', '4 Passengers', '3 Days', '₹19,500'],
        ['Ertiga AC', '6 Passengers', '3 Days', '₹24,500'],
        ['Innova Crysta AC', '7 Passengers', '3 Days', '₹28,500'],
        ['Tempo Traveller', '12 – 16 Passengers', '3 Days', '₹39,000']
      ],
      related: [
        { label: 'Tirupati Darshan Tour', route: '/tour-packages/tirupati-darshan' },
        { label: 'Arunachalam Tour', route: '/tour-packages/arunachalam' },
        { label: 'Golden Temple (Sripuram)', route: '/tour-packages/golden-temple' }
      ]
    },
    '/darshan-guide/special-entry-darshan': {
      parent: '/darshan-guide',
      parentLabel: 'Darshan Guide',
      title: '₹300 Special Entry Darshan (SED) Guide',
      subtitle: 'Step-by-step pilgrimage information for TTD ₹300 Special Entry Darshan tickets, reporting time & Tirumala cab drop.',
      price: '₹3,500',
      priceNote: 'Tirupati Darshan Taxi Package',
      image: 'assets/pkg-tirupati.jpg',
      highlightsTitle: '₹300 Special Entry Darshan Essentials',
      highlights: [
        'Booking Window: Official TTD portal releases ₹300 SED slots around the 24th of each month (3 months ahead)',
        'Reporting Point: ATC Circle / Vaikuntam Queue Complex entry as printed on your ticket',
        'Average Darshan Duration: 2 to 3 hours depending on weekday or weekend crowd',
        'Prasadam: Each ₹300 ticket includes 1 free Srivari Laddu (extra laddus available at counters)',
        'Carry original Aadhaar / Passport matching your booked ticket details'
      ],
      tableTitle: 'Recommended Travel Timing',
      tableHeaders: ['Darshan Slot', 'Leave Tirupati City', 'Reach Tirumala', 'Approx. Completion'],
      tableRows: [
        ['9:00 AM Slot', '6:30 AM', '7:30 AM', '11:30 AM'],
        ['12:00 PM Slot', '9:30 AM', '10:30 AM', '2:30 PM'],
        ['3:00 PM Slot', '12:30 PM', '1:30 PM', '5:30 PM'],
        ['6:00 PM Slot', '3:30 PM', '4:30 PM', '8:30 PM']
      ],
      related: [
        { label: 'VIP Break / Srivani Darshan', route: '/darshan-guide/vip-break-darshan' },
        { label: 'Temple Timings & Dress Code', route: '/darshan-guide/timings-dress-code' },
        { label: 'Tirupati Darshan Tour Package', route: '/tour-packages/tirupati-darshan' }
      ]
    },
    '/darshan-guide/vip-break-darshan': {
      parent: '/darshan-guide',
      parentLabel: 'Darshan Guide',
      title: 'VIP Break / Srivani Trust Darshan Guide',
      subtitle: 'Complete travel & timing guide for Srivani Trust VIP Break Darshan at Tirumala Sri Venkateswara Swamy Temple.',
      price: '₹3,500',
      priceNote: 'Early-Morning VIP Pickup Taxi Package',
      image: 'assets/hero-tirupati.jpg',
      highlightsTitle: 'Srivani VIP Break Darshan Details',
      highlights: [
        'Srivani Trust Donation: ₹10,000 official TTD donation + ₹500 VIP Break Darshan ticket per pilgrim',
        'Offline counter also available at Tirupati Airport & Tirumala JEO Office (subject to daily quota)',
        'Close-up peaceful darshan with minimal waiting time (typically 45–90 minutes)',
        'We arrange dedicated early-morning Tirupati Airport / Hotel pickups to match reporting time',
        'Strict traditional Indian dress code is mandatory for VIP Break Darshan'
      ],
      tableTitle: 'VIP Break Darshan Travel Checklist',
      tableHeaders: ['Item', 'Requirement'],
      tableRows: [
        ['ID Proof', 'Original Aadhaar Card / Passport (Mandatory)'],
        ['Dress Code (Men)', 'Dhoti & Shirt or Kurta & Pyjama'],
        ['Dress Code (Women)', 'Saree, Half-Saree or Salwar Kameez with Dupatta'],
        ['Electronics', 'Deposit mobile phones & smartwatches at TTD counter']
      ],
      related: [
        { label: '₹300 Special Entry Darshan', route: '/darshan-guide/special-entry-darshan' },
        { label: 'Temple Timings & Dress Code', route: '/darshan-guide/timings-dress-code' },
        { label: 'Tirupati Airport Transfer', route: '/taxi-services/airport-transfer' }
      ]
    },
    '/darshan-guide/timings-dress-code': {
      parent: '/darshan-guide',
      parentLabel: 'Darshan Guide',
      title: 'Tirumala Temple Timings & Dress Code',
      subtitle: 'Daily Tirumala Ghat Road hours, Srivari Temple seva schedule, and mandatory traditional dress code guidelines.',
      price: '24/7',
      priceNote: 'Tirupati Taxi Desk Open All Days',
      image: 'assets/pkg-tirupati.jpg',
      highlightsTitle: 'Dress Code & Ghat Road Rules',
      highlights: [
        'Men Dress Code: White Dhoti / Pancha with Shirt or Kurta & Pyjama (No jeans, shorts or T-shirts)',
        'Women Dress Code: Saree, Half-Saree, or Chudidar / Salwar Kameez with Dupatta',
        'Alipiri Ghat Road (Uphill) & Downhill Road: Open 3:00 AM to 12:00 Midnight daily',
        'Minimum drive time enforced by TTD: 28 minutes uphill, 40 minutes downhill for safety',
        'Footwear & mobile phones are not permitted inside Mada Streets & Queue Complex'
      ],
      tableTitle: 'Daily Tirumala Temple Timings',
      tableHeaders: ['Seva / Activity', 'Approx. Timings'],
      tableRows: [
        ['Suprabhatam Seva', '3:00 AM – 3:30 AM'],
        ['Thomala & Archana Seva', '3:30 AM – 5:30 AM'],
        ['VIP Break Darshan', '8:00 AM – 10:30 AM'],
        ['Sarva & Special Entry Darshan', '6:30 AM – 11:30 PM (with short breaks)'],
        ['Ekantha Seva (Temple Closing)', '1:00 AM – 1:30 AM']
      ],
      related: [
        { label: '₹300 Special Entry Darshan', route: '/darshan-guide/special-entry-darshan' },
        { label: 'VIP Break / Srivani Darshan', route: '/darshan-guide/vip-break-darshan' },
        { label: 'Book Tirupati Darshan Tour', route: '/tour-packages/tirupati-darshan' }
      ]
    }
  };

  const pageViews = document.querySelectorAll('.page-view[data-page]');
  const subPageView = document.getElementById('subPageView');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link[data-route]');
  const dropdownLinks = document.querySelectorAll('.dropdown-menu a[data-route]');
  const bottomNavLinks = document.querySelectorAll('.mobile-bottom-nav .bottom-nav-item[data-route]');

  function normalizeRoute(pathname) {
    let clean = (pathname || '/home').toLowerCase().replace(/\/+$/, '');
    if (!clean || clean === '/' || clean === '/index.html') return '/home';
    if (MAIN_ROUTES[clean] || SUB_PAGES[clean]) return clean;
    return '/home';
  }

  function renderSubPageContent(route, data) {
    const tableHeadersHtml = data.tableHeaders.map((h) => `<th>${h}</th>`).join('');
    const tableRowsHtml = data.tableRows
      .map((row) => `<tr>${row.map((cell, i) => `<td>${i === row.length - 1 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`)
      .join('');
    const highlightsHtml = data.highlights
      .map((item) => `<li><i class="fa-solid fa-circle-check"></i><span>${item}</span></li>`)
      .join('');
    const relatedHtml = data.related
      .map((r) => `<a href="${r.route}" data-route="${r.route}"><span>${r.label}</span><i class="fa-solid fa-arrow-right"></i></a>`)
      .join('');

    subPageView.innerHTML = `
      <section class="inner-page-banner">
        <div class="container">
          <div class="breadcrumb">
            <a href="/home" data-route="/home">Home</a>
            <span>/</span>
            <a href="${data.parent}" data-route="${data.parent}">${data.parentLabel}</a>
            <span>/</span>
            <strong>${data.title}</strong>
          </div>
          <h1>${data.title}</h1>
          <p>${data.subtitle}</p>
        </div>
      </section>

      <section class="inner-section">
        <div class="container subpage-grid">
          <div>
            <div class="subpage-card">
              <img src="${data.image}" alt="${data.title}" class="subpage-hero-img" />
              <h2>${data.highlightsTitle}</h2>
              <ul class="subpage-list">${highlightsHtml}</ul>
            </div>

            <div class="subpage-card">
              <h2>${data.tableTitle}</h2>
              <div style="overflow-x:auto;">
                <table class="tariff-table">
                  <thead><tr>${tableHeadersHtml}</tr></thead>
                  <tbody>${tableRowsHtml}</tbody>
                </table>
              </div>
            </div>
          </div>

          <aside class="subpage-sticky-box">
            <span class="modal-badge"><i class="fa-solid fa-om"></i> Instant WhatsApp Confirmation</span>
            <h3 style="font-family:'Montserrat',sans-serif;color:var(--navy);font-size:1.2rem;margin-top:4px;">${data.title}</h3>
            <div class="subpage-price-tag">
              <strong>${data.price}</strong>
              <span>${data.priceNote}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <button type="button" class="btn btn-orange btn-block" data-book-package="${data.title}" data-package-price="${data.price}">
                <i class="fa-regular fa-calendar-check"></i> Book Now
              </button>
              <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Namaste! I would like details and booking for ' + data.title)}" target="_blank" rel="noopener" class="btn btn-green btn-block">
                <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
              </a>
              <a href="tel:+${WHATSAPP_NUMBER}" class="btn btn-outline-warm btn-block">
                <i class="fa-solid fa-phone"></i> Call +91 86886 24758
              </a>
            </div>
            <div class="related-links-box">
              <h4>Explore Related Pages</h4>
              ${relatedHtml}
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  function renderRoute(route, { push = false, replace = false } = {}) {
    const target = normalizeRoute(route);

    const currentFull = window.location.pathname + window.location.hash;
    if (push && currentFull !== target) {
      window.history.pushState({ route: target }, '', target);
    } else if (replace || window.location.hash || window.location.pathname !== target) {
      window.history.replaceState({ route: target }, '', target);
    }

    const subData = SUB_PAGES[target];

    pageViews.forEach((view) => {
      const pageKey = view.getAttribute('data-page');
      const isMatch = subData ? pageKey === '__subpage__' : pageKey === target;
      view.hidden = !isMatch;
      view.classList.toggle('active', isMatch);
    });

    if (subData) {
      renderSubPageContent(target, subData);
      document.title = `${subData.title} | Tirupati Balaji Tours & Travels`;
    } else {
      document.title = MAIN_ROUTES[target] || MAIN_ROUTES['/home'];
    }

    const activeTopRoute = subData ? subData.parent : target;

    desktopNavLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-route') === activeTopRoute);
    });

    dropdownLinks.forEach((link) => {
      link.classList.toggle('active-sub', link.getAttribute('data-route') === target);
    });

    bottomNavLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-route') === activeTopRoute);
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Initial load: '/' -> '/home'
  renderRoute(window.location.pathname, { replace: true });

  window.addEventListener('popstate', () => {
    renderRoute(window.location.pathname, { replace: false });
  });

  // Delegated click handler for ALL clean route links, dropdown items, and dynamic Book buttons
  document.addEventListener('click', (e) => {
    const routeLink = e.target.closest('a[data-route]');
    if (routeLink && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
      e.preventDefault();
      const route = routeLink.getAttribute('data-route');
      const prefillTrip = routeLink.getAttribute('data-prefill-trip');

      // Immediately close any open desktop dropdown cleanly
      const parentDropdown = routeLink.closest('.has-dropdown');
      if (parentDropdown) {
        parentDropdown.classList.add('dropdown-closing');
        setTimeout(() => parentDropdown.classList.remove('dropdown-closing'), 260);
      }

      closeDrawer();
      renderRoute(route, { push: true });

      if (prefillTrip) {
        const homeSelect = document.getElementById('tripType');
        const taxiSelect = document.getElementById('taxiPageTripType');
        if (homeSelect) homeSelect.value = prefillTrip;
        if (taxiSelect) taxiSelect.value = prefillTrip;
      }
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

  // Home & Taxi Services search forms
  function wireTaxiSearchForm(formId, tripId, pickupId, destId, dateId) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const tripType = document.getElementById(tripId).value;
      const pickup = document.getElementById(pickupId).value.trim() || 'Tirupati';
      const dest = document.getElementById(destId).value.trim();
      const date = document.getElementById(dateId).value;

      openBookingModal({
        title: 'Get Best Fare Quote',
        subtitle: `${tripType}: ${pickup} → ${dest}`,
        service: `${tripType} (${pickup} to ${dest})`,
        date: date,
        notes: `Pickup: ${pickup}, Destination: ${dest}`
      });
    });
  }

  wireTaxiSearchForm('taxiSearchForm', 'tripType', 'pickupLocation', 'destination', 'travelDate');
  wireTaxiSearchForm('taxiPageSearchForm', 'taxiPageTripType', 'taxiPagePickup', 'taxiPageDest', 'taxiPageDate');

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

  // ==================== TOUR PACKAGES PAGE FILTERS ====================
  const filterPills = document.querySelectorAll('#packageFilterBar .filter-pill');
  const allPackageCards = document.querySelectorAll('#allPackagesGrid .package-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');

      allPackageCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.style.display = filter === 'all' || cats.includes(filter) ? '' : 'none';
      });
    });
  });

  // ==================== CONTACT PAGE FORM ====================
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

  // ==================== MOBILE CAROUSEL DOTS SYNC ====================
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
