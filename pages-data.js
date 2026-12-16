/* ==========================================================================
   TIRUPATI BALAJI TOURS & TRAVELS — Complete 137-Page Catalog
   Matches Tirupati_Tours_Website_Page_List.pdf (100% Clean Top-Level URLs)
   ========================================================================== */

(function () {
  function slugify(text) {
    return '/' + text
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[(),:]/g, '')
      .replace(/\//g, '-')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  // 1. Core Pages (9)
  const CORE_PAGES = [
    { id: 1, name: 'Home', slug: '/home', type: 'core', parent: '/home', parentLabel: 'Home' },
    { id: 2, name: 'Services', slug: '/services', type: 'hub-services', parent: '/home', parentLabel: 'Home' },
    { id: 3, name: 'Destinations', slug: '/destinations', type: 'hub-destinations', parent: '/home', parentLabel: 'Home' },
    { id: 4, name: 'Blog', slug: '/blog', type: 'hub-blog', parent: '/home', parentLabel: 'Home' },
    { id: 5, name: 'Contact Us', slug: '/contact-us', type: 'core', parent: '/home', parentLabel: 'Home' },
    { id: 6, name: 'About Us', slug: '/about-us', type: 'core', parent: '/home', parentLabel: 'Home' },
    { id: 7, name: 'Refund and Cancellation Policy', slug: '/refund-and-cancellation-policy', type: 'policy', parent: '/home', parentLabel: 'Home' },
    { id: 8, name: 'Privacy Policy', slug: '/privacy-policy', type: 'policy', parent: '/home', parentLabel: 'Home' },
    { id: 9, name: 'Terms and Conditions', slug: '/terms-and-conditions', type: 'policy', parent: '/home', parentLabel: 'Home' }
  ];

  // 2. Tirupati Cab Route Pages (12)
  const CAB_ROUTES = [
    { id: 10, name: 'Tirupati to Srikalahasti', dist: '38 km', duration: '1 hr', price: '₹1,600', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 11, name: 'Tirupati to Kanipakam', dist: '72 km', duration: '1.5 hrs', price: '₹2,400', img: 'assets/pkg-tirupati.jpg' },
    { id: 12, name: 'Tirupati to Golden Temple', dist: '118 km', duration: '2.5 hrs', price: '₹4,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 13, name: 'Tirupati to Tiruvannamalai', dist: '198 km', duration: '4 hrs', price: '₹6,800', img: 'assets/pkg-arunachalam.jpg' },
    { id: 14, name: 'Tirupati to Kanchipuram', dist: '112 km', duration: '2.5 hrs', price: '₹4,200', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 15, name: 'Tirupati to Rameshwaram', dist: '590 km', duration: '10 hrs', price: '₹14,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 16, name: 'Tirupati to Srisailam', dist: '390 km', duration: '7.5 hrs', price: '₹10,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 17, name: 'Tirupati to Pondicherry', dist: '225 km', duration: '4.5 hrs', price: '₹6,200', img: 'assets/pkg-golden-temple.jpg' },
    { id: 18, name: 'Tirupati to Madurai', dist: '485 km', duration: '8.5 hrs', price: '₹12,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 19, name: 'Tirupati to Kanyakumari', dist: '720 km', duration: '12 hrs', price: '₹17,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 20, name: 'Tirupati to Talakona', dist: '60 km', duration: '1.5 hrs', price: '₹2,200', img: 'assets/hero-tirupati.jpg' },
    { id: 21, name: 'Tirupati to Mahabalipuram', dist: '175 km', duration: '3.5 hrs', price: '₹5,400', img: 'assets/pkg-pancha-linga.jpg' }
  ];

  // 3. Taxi and Vehicle Rental (8)
  const TAXI_RENTALS = [
    { id: 22, name: 'Car Rentals in Tirupati', price: '₹12/km', img: 'assets/car-sedan.jpg', desc: 'Self-planned chauffeur-driven AC car rentals in Tirupati for temples, business & family trips.' },
    { id: 23, name: 'Tempo Traveller Rental', price: '₹26/km', img: 'assets/car-tempo.jpg', desc: 'Luxury 12, 14 & 16-seater AC push-back Tempo Travellers for group pilgrimages from Tirupati.' },
    { id: 24, name: 'Urbania Traveller Rental', price: '₹32/km', img: 'assets/car-tempo.jpg', desc: 'Premium Force Urbania luxury vans with reclining seats, ambient lighting & smooth suspension.' },
    { id: 25, name: 'Bus Rental', price: '₹45/km', img: 'assets/car-tempo.jpg', desc: '21, 32, 40 & 50-seater AC & Non-AC luxury tourist buses for weddings, yatras & corporate groups.' },
    { id: 26, name: 'Outstation Taxi', price: '₹12/km', img: 'assets/car-innova.jpg', desc: 'One-way & round-trip outstation taxis from Tirupati to Chennai, Bangalore, Hyderabad & Tamil Nadu.' },
    { id: 27, name: 'Taxi in Tirupati', price: '₹1,200', img: 'assets/car-sedan.jpg', desc: '24/7 local Tirupati taxi service for Railway Station, Bus Stand, Hotels & Tirumala Ghat Road.' },
    { id: 28, name: 'Tirupati Airport Taxi', price: '₹1,100', img: 'assets/car-ertiga.jpg', desc: 'On-time Renigunta Airport (TIR) pickups & drops to Tirupati hotels & Tirumala hills.' },
    { id: 29, name: 'Car for Rent (Day Rentals)', slug: '/car-for-rent-day-rentals', price: '₹1,800/day', img: 'assets/car-innova.jpg', desc: 'Flexible 8-hour & 12-hour day rental car packages with experienced local drivers.' }
  ];

  // 4. Service Packages (10)
  const SERVICE_PACKAGES = [
    { id: 30, name: 'Local Packages', price: '₹1,800', img: 'assets/pkg-tirupati.jpg', desc: 'Half-day & full-day Tirupati local temple sightseeing packages by private AC cab.' },
    { id: 31, name: 'Outstation Packages', price: '₹4,500', img: 'assets/pkg-arunachalam.jpg', desc: 'Curated multi-city South India outstation pilgrimage & leisure cab packages.' },
    { id: 32, name: 'Balaji Darshan Packages', price: '₹3,500', img: 'assets/hero-tirupati.jpg', desc: 'Dedicated Tirumala Sri Venkateswara Swamy Darshan transport & itinerary packages.' },
    { id: 33, name: 'Corporate Packages', price: '₹2,500', img: 'assets/car-innova.jpg', desc: 'Executive Innova Crysta, Urbania & Sedan fleet for corporate visits, events & conferences.' },
    { id: 34, name: 'Customized Packages', price: 'Custom Quote', img: 'assets/pkg-golden-temple.jpg', desc: 'Tailor-made pilgrimage itineraries built around your exact dates, temples & family comfort.' },
    { id: 35, name: 'Holiday Packages', price: '₹6,500', img: 'assets/pkg-pancha-linga.jpg', desc: 'Relaxing weekend & family holiday packages to Pondicherry, Mahabalipuram, Talakona & Kerala.' },
    { id: 36, name: 'Family Packages', price: '₹3,500', img: 'assets/car-ertiga.jpg', desc: 'Senior-citizen and child-friendly family temple tour packages with clean spacious vehicles.' },
    { id: 37, name: 'Student Packages', price: '₹8,500', img: 'assets/car-tempo.jpg', desc: 'Budget-friendly Tempo Traveller & Bus packages for college educational & devotional tours.' },
    { id: 38, name: 'Wedding Packages', price: '₹4,500', img: 'assets/car-innova.jpg', desc: 'Decorated bridal cars, guest Innova fleets & wedding buses in Tirupati & Tirumala.' },
    { id: 39, name: 'Devotional Packages', price: '₹3,500', img: 'assets/pkg-tirupati.jpg', desc: 'Complete South Indian temple circuit packages with knowledgeable devotional drivers.' }
  ];

  // 5. Tirumala and Darshan Info (18)
  const DARSHAN_INFO = [
    { id: 40, name: 'Tirumala', desc: 'Complete pilgrim guide to Tirumala Seven Hills, Sri Venkateswara Swamy Temple, ghat road timings & accommodation.' },
    { id: 41, name: 'Free Darshans', desc: 'Overview of all free darshan options at Tirumala including Sarva Darshan, Divya Darshan & SSD Tokens.' },
    { id: 42, name: 'Sarva Darshan', desc: 'Free darshan for all devotees via Vaikuntam Queue Complex II with free Annaprasadam & drinking water.' },
    { id: 43, name: 'Divya Darshan', desc: 'Special token darshan for footpath pilgrims climbing Alipiri Mettu (3,550 steps) or Srivari Mettu (2,388 steps).' },
    { id: 44, name: 'Time Slot Sarva Darshan', desc: 'Slotted Sarva Darshan (SSD) free tokens issued at Tirupati counters (Srinivasam, Vishnu Nivasam, Bhudevi Complex).' },
    { id: 45, name: 'Privilege Darshans', desc: 'Special priority darshan categories provided by TTD for infants, senior citizens, differently abled & defence personnel.' },
    { id: 46, name: 'Infant Darshan', desc: 'Supatham entry privilege for parents carrying infants below 1 year of age (original birth certificate mandatory).' },
    { id: 47, name: 'Senior Citizen Darshan', desc: 'Dedicated hassle-free seating & darshan slots for devotees aged 65+ with battery car & wheelchair assistance.' },
    { id: 48, name: 'Differently Abled Darshan', desc: 'Special priority Supatham entry for physically challenged pilgrims along with one companion.' },
    { id: 49, name: 'Medical Issues Darshan', desc: 'Priority darshan access for devotees with major medical conditions (heart surgery, cancer, kidney, etc.) with valid certificate.' },
    { id: 50, name: 'Special Darshans', desc: 'Guide to all paid & special entry darshans at Tirumala including ₹300 SED, Srivani VIP Break & NRI Darshan.' },
    { id: 51, name: 'Seegrah Darshan', desc: '₹300 Special Entry (Seeghra) Darshan booked online via TTD portal — average darshan time 2 to 3 hours.' },
    { id: 52, name: 'Virtual Seva', desc: 'TTD Online Virtual Seva tickets (Kalyanotsavam, Unjal, Arjitha Brahmotsavam) coupled with Tirumala Darshan slots.' },
    { id: 53, name: 'NRI Darshan', desc: 'Special Supatham entry privilege for Non-Resident Indians & foreign passport holders arriving within 30 days of entry into India.' },
    { id: 54, name: 'Srivani Darshan', desc: 'VIP Break Darshan via ₹10,000 Srivani Trust donation + ₹500 ticket (online or Tirupati Airport offline counter).' },
    { id: 55, name: 'Defence Personnel Darshan', desc: 'Supatham priority darshan privilege for serving Indian Army, Navy & Air Force personnel with official ID.' },
    { id: 56, name: 'Anga Pradakshinam', desc: 'Sacred early-morning rolling circumambulation seva inside Srivari Temple courtyard (free online lucky-dip booking).' },
    { id: 57, name: 'Kalyanotsava Seva', desc: 'Divine celestial wedding seva of Lord Venkateswara with Sridevi & Bhudevi performed daily inside Tirumala Temple.' }
  ];

  // 6. Tour Package Detail Pages (26)
  const TOUR_PACKAGES = [
    { id: 58, name: '1 Day Tirupati Balaji Darshan', days: '1 Day', price: '₹3,500', img: 'assets/pkg-tirupati.jpg', bestseller: true },
    { id: 59, name: '2 Days Tirupati Balaji Darshan', days: '2 Days', price: '₹6,200', img: 'assets/pkg-tirupati.jpg' },
    { id: 60, name: 'Tirupati to Tirumala Taxi', days: '1 Day', price: '₹2,200', img: 'assets/hero-tirupati.jpg' },
    { id: 61, name: 'Tirupati 2 Days Taxi Package', days: '2 Days', price: '₹5,800', img: 'assets/pkg-tirupati.jpg' },
    { id: 62, name: 'Tirupati 5 Local Temples', days: '1 Day', price: '₹2,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 63, name: 'Tirupati to Kanipakam Tour', days: '1 Day', price: '₹3,200', img: 'assets/pkg-tirupati.jpg' },
    { id: 64, name: 'Tirupati to Golden Temple Vellore', days: '1 Day', price: '₹5,000', img: 'assets/pkg-golden-temple.jpg' },
    { id: 65, name: 'Tirupati to Kanchipuram', slug: '/tirupati-to-kanchipuram-tour', days: '1 Day', price: '₹4,800', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 66, name: 'Tirupati to Mahabalipuram', slug: '/tirupati-to-mahabalipuram-tour', days: '1 Day', price: '₹5,800', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 67, name: '1 Day Arunachalam', days: '1 Day', price: '₹7,000', img: 'assets/pkg-arunachalam.jpg' },
    { id: 68, name: '2 Days Arunachalam', days: '2 Days', price: '₹10,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 69, name: 'Golden Temple, Arunachalam, Kanchipuram (2 Days)', slug: '/golden-temple-arunachalam-kanchipuram-2-days', days: '2 Days', price: '₹11,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 70, name: 'Pancha Linga Tour', days: '3 Days', price: '₹19,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 71, name: '2 Days Pondicherry', days: '2 Days', price: '₹9,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 72, name: '3 Days Pondicherry via Kanchipuram', days: '3 Days', price: '₹13,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 73, name: '2 Days Srisailam', days: '2 Days', price: '₹12,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 74, name: '3 Days Srisailam and Srikalahasti', days: '3 Days', price: '₹16,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 75, name: '2 Days Madurai', days: '2 Days', price: '₹14,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 76, name: '3 Days Madurai', days: '3 Days', price: '₹18,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 77, name: '4 Days Madurai Meenakshi', days: '4 Days', price: '₹22,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 78, name: '3 Days Kanchipuram Temple Tour', days: '3 Days', price: '₹13,000', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 79, name: '3 Days Golden Temple', days: '3 Days', price: '₹12,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 80, name: '4 Days Tirupati Temple Tour', days: '4 Days', price: '₹15,500', img: 'assets/pkg-tirupati.jpg' },
    { id: 81, name: '5 Days Arunachalam and Mahabalipuram', days: '5 Days', price: '₹24,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 82, name: '5 Days South India Temple Tour', days: '5 Days', price: '₹28,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 83, name: '7 Days Tamil Nadu Temple Tour', days: '7 Days', price: '₹38,500', img: 'assets/pkg-pancha-linga.jpg' }
  ];

  // 7. City to Tirupati Packages (16)
  const CITY_TO_TIRUPATI = [
    { id: 84, city: 'Hyderabad', dist: '560 km', price: '₹14,500' },
    { id: 85, city: 'Bangalore', dist: '250 km', price: '₹7,200' },
    { id: 86, city: 'Chennai', dist: '135 km', price: '₹4,800' },
    { id: 87, city: 'Delhi', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 88, city: 'Gujarat', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 89, city: 'Maharashtra', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 90, city: 'Pune', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 91, city: 'Kerala', dist: 'Train/Flight + Cab', price: '₹6,200' },
    { id: 92, city: 'Vizag', dist: '760 km / Train + Cab', price: '₹5,800' },
    { id: 93, city: 'Kakinada', dist: '610 km / Train + Cab', price: '₹5,500' },
    { id: 94, city: 'Coimbatore', dist: '460 km', price: '₹12,500' },
    { id: 95, city: 'Kochi', dist: '630 km / Train + Cab', price: '₹6,200' },
    { id: 96, city: 'Palakkad', dist: '510 km', price: '₹13,500' },
    { id: 97, city: 'Madurai', dist: '485 km', price: '₹12,800' },
    { id: 98, city: 'Mysore', dist: '390 km', price: '₹10,500' },
    { id: 99, city: 'Chikballapur', dist: '215 km', price: '₹6,500' }
  ];

  // 8. Destination Pages (20)
  const DESTINATIONS = [
    { id: 100, name: 'Tirupati', dist: 'Base City', img: 'assets/pkg-tirupati.jpg' },
    { id: 101, name: 'Tirumala', slug: '/destination-tirumala', dist: '22 km', img: 'assets/hero-tirupati.jpg' },
    { id: 102, name: 'Tiruchanur', dist: '5 km', img: 'assets/pkg-tirupati.jpg' },
    { id: 103, name: 'Kanipakam', dist: '72 km', img: 'assets/pkg-tirupati.jpg' },
    { id: 104, name: 'Srikalahasti', dist: '38 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 105, name: 'Kanchipuram', dist: '112 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 106, name: 'Arunachalam', dist: '198 km', img: 'assets/pkg-arunachalam.jpg' },
    { id: 107, name: 'Golden Temple, Vellore', slug: '/golden-temple-vellore', dist: '118 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 108, name: 'Mahabalipuram', dist: '175 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 109, name: 'Pondicherry', dist: '225 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 110, name: 'Srisailam', dist: '390 km', img: 'assets/pkg-arunachalam.jpg' },
    { id: 111, name: 'Srirangam', dist: '360 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 112, name: 'Madurai', dist: '485 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 113, name: 'Rameswaram', dist: '590 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 114, name: 'Dhanushkodi', dist: '610 km', img: 'assets/pkg-arunachalam.jpg' },
    { id: 115, name: 'Thirunallar', dist: '345 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 116, name: 'Kumbakonam', dist: '315 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 117, name: 'Thanjavur', dist: '355 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 118, name: 'Thiruvananthapuram', dist: '760 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 119, name: 'Kerala', dist: 'South India Tour', img: 'assets/pkg-arunachalam.jpg' }
  ];

  // 9. Listing and Category Pages (6)
  const LISTING_CATEGORIES = [
    { id: 120, name: 'All Destinations (Places)', slug: '/all-destinations', desc: 'Browse all 20 sacred pilgrimage & sightseeing destinations across Andhra Pradesh, Tamil Nadu & Kerala.' },
    { id: 121, name: 'All Trips/Packages', slug: '/all-trips-packages', desc: 'Explore all 26 curated 1-Day to 7-Day temple tour packages and City-to-Tirupati packages.' },
    { id: 122, name: 'All Activities', slug: '/all-activities', desc: 'Darshan planning, Girivalam walks, waterfall trips, heritage trails & temple photography circuits.' },
    { id: 123, name: 'Beach Packages', slug: '/beach-packages', desc: 'Coastal getaway packages covering Pondicherry, Mahabalipuram, Rameshwaram, Dhanushkodi & Kanyakumari.' },
    { id: 124, name: 'Heritage Tour Packages', slug: '/heritage-tour-packages', desc: 'UNESCO & ancient Dravidian architectural heritage tours: Thanjavur, Mahabalipuram, Kanchipuram & Madurai.' },
    { id: 125, name: 'Temple Tour Packages', slug: '/temple-tour-packages', desc: 'Sacred South Indian pilgrimage circuits: Tirupati, Pancha Linga, Arunachalam, Srisailam & Golden Temple.' }
  ];

  // 10. SEO Landing Pages (9)
  const SEO_PAGES = [
    { id: 126, name: 'Cabs in Tirupati' },
    { id: 127, name: 'Cab Services in Tirupati' },
    { id: 128, name: 'Travels in Tirupati' },
    { id: 129, name: 'Taxi Service in Tirupati' },
    { id: 130, name: 'Car Rental in Tirupati' },
    { id: 131, name: 'Tours and Travels in Tirupati' },
    { id: 132, name: 'Pickup and Drop Services' },
    { id: 133, name: 'Tirupati Local Tour Packages by Car' },
    { id: 134, name: 'Tourist Spots Near Tirupati' }
  ];

  // 11. Blog Posts (3)
  const BLOG_POSTS = [
    {
      id: 135,
      name: 'Wedding Bus Rental in Tirupati',
      tag: 'Group Travel',
      img: 'assets/car-tempo.jpg',
      summary: 'Complete guide to booking AC buses, Urbania vans & guest fleets for Tirupati and Tirumala weddings.'
    },
    {
      id: 136,
      name: 'Tirupati Airport Taxi: Pickup, Drop Guide',
      slug: '/tirupati-airport-taxi-pickup-drop-guide',
      tag: 'Airport Guide',
      img: 'assets/car-innova.jpg',
      summary: 'Everything about Renigunta Airport (TIR) taxi fares, travel time to Tirumala Hills & flight-delay pickup tips.'
    },
    {
      id: 137,
      name: 'Local Packages in Tirupati Guide',
      tag: 'Local Sightseeing',
      img: 'assets/pkg-tirupati.jpg',
      summary: 'How to cover Padmavathi Ammavari, Govindaraja Swamy, Kapila Theertham & ISKCON in one relaxed day.'
    }
  ];

  // Build unified lookup map for all 137 pages
  const ALL_PAGES = {};

  function register(entry) {
    ALL_PAGES[entry.slug] = entry;
  }

  CORE_PAGES.forEach((p) => {
    if (p.type === 'policy') {
      const policyContent = {
        '/refund-and-cancellation-policy': {
          subtitle: 'Fair, transparent cancellation & refund rules for all taxi bookings and temple tour packages.',
          highlights: [
            'Free cancellation up to 24 hours before scheduled pickup time with 100% refund of advance',
            'Cancellations made 12–24 hours before pickup attract a nominal 20% cancellation fee',
            'Rescheduling your travel date or time is completely free (subject to vehicle availability)',
            'Refunds are processed within 3–5 working days to the original UPI / Bank / Card account',
            'No cancellation fee if your flight or train is cancelled by the operator (with proof)'
          ]
        },
        '/privacy-policy': {
          subtitle: 'How Tirupati Balaji Tours & Travels safeguards your personal booking details and contact information.',
          highlights: [
            'We collect only essential travel details: name, phone number, pickup point, travel date & passenger count',
            'Your phone number is used strictly for booking confirmation, driver allocation & trip support',
            'We never sell, rent, or share customer contact data with third-party marketers',
            'All WhatsApp & phone bookings remain private between you and our Tirupati dispatch desk',
            'Contact info@tirupatibalajitourstravels.com anytime to update or delete your booking records'
          ]
        },
        '/terms-and-conditions': {
          subtitle: 'Standard travel terms for Tirupati local taxis, outstation cabs, airport transfers & tour packages.',
          highlights: [
            'Toll charges, state entry permits & temple parking fees are billed transparently as per actual receipts',
            'Minimum outstation billing is 250 km/day for Sedan/SUV and 300 km/day for Tempo Traveller/Bus',
            'Night driver allowance applies for pickups or drives between 10:00 PM and 5:00 AM',
            'TTD Darshan tickets are booked directly via official TTD portals; we provide transport & guidance',
            'Passengers are requested to check all belongings before leaving the vehicle after drop-off'
          ]
        }
      }[p.slug];

      register({
        ...p,
        category: 'Core Pages',
        title: p.name,
        subtitle: policyContent.subtitle,
        price: 'Transparent',
        priceNote: 'Customer-First Policy',
        image: 'assets/hero-tirupati.jpg',
        highlightsTitle: `${p.name} — Key Terms`,
        highlights: policyContent.highlights,
        tableTitle: 'Support & Grievance Desk',
        tableHeaders: ['Channel', 'Details'],
        tableRows: [
          ['24/7 Helpline', '+91 86886 24758'],
          ['Email Support', 'info@tirupatibalajitourstravels.com'],
          ['Office Address', 'Tirupati, Andhra Pradesh - 517501']
        ]
      });
    } else {
      register({ ...p, category: 'Core Pages', title: p.name });
    }
  });

  CAB_ROUTES.forEach((r) => {
    const slug = r.slug || slugify(r.name);
    register({
      id: r.id,
      slug,
      name: r.name,
      title: `${r.name} Cab Service`,
      category: 'Tirupati Cab Routes',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      subtitle: `Book private AC taxi for ${r.name} (${r.dist}, ~${r.duration}). Clean cars, experienced temple drivers & transparent fares.`,
      price: r.price,
      priceNote: `Starting fare • ${r.dist} (${r.duration})`,
      image: r.img,
      highlightsTitle: `${r.name} Route Highlights`,
      highlights: [
        `Distance: Approx. ${r.dist} | Travel Time: ${r.duration} via smooth highway`,
        'Doorstep pickup from Tirupati Railway Station, Renigunta Airport, Bus Stand or Hotel',
        'Available in Sedan (4S), Ertiga (6S), Innova Crysta (7S), Tempo Traveller & Urbania',
        'Flexible darshan waiting time with courteous, multi-lingual local drivers',
        'Instant driver & cab details shared on WhatsApp upon booking'
      ],
      tableTitle: `${r.name} Taxi Tariff`,
      tableHeaders: ['Vehicle', 'Seating', 'Distance', 'Starting Fare'],
      tableRows: [
        ['Sedan (Dzire / Etios)', '4 Seater', r.dist, r.price],
        ['Maruti Ertiga AC', '6 Seater', r.dist, '₹16 / km'],
        ['Toyota Innova Crysta', '7 Seater', r.dist, '₹19 / km'],
        ['Tempo Traveller AC', '12 – 16 Seater', r.dist, '₹26 / km']
      ]
    });
  });

  TAXI_RENTALS.forEach((t) => {
    const slug = t.slug || slugify(t.name);
    register({
      id: t.id,
      slug,
      name: t.name,
      title: t.name,
      category: 'Taxi & Vehicle Rental',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      subtitle: t.desc,
      price: t.price,
      priceNote: 'Transparent AC Vehicle Tariff',
      image: t.img,
      highlightsTitle: `Why Choose Our ${t.name}`,
      highlights: [
        'Well-maintained, sanitized AC vehicles inspected before every journey',
        'Experienced Tirumala ghat-road & South India highway chauffeurs',
        'Available 24/7 for airport transfers, railway pickups, local & outstation trips',
        'Transparent billing with zero hidden charges or surprise surcharges',
        'Instant booking confirmation via Phone (+91 86886 24758) & WhatsApp'
      ],
      tableTitle: 'Vehicle Rental Options & Rates',
      tableHeaders: ['Vehicle Type', 'Capacity', 'AC Comfort', 'Starting Tariff'],
      tableRows: [
        ['Sedan (Dzire / Etios)', '4 Passengers', 'Full AC', '₹12 / km'],
        ['Maruti Ertiga', '6 Passengers', 'Dual AC', '₹16 / km'],
        ['Toyota Innova Crysta', '7 Passengers', 'Premium AC', '₹19 / km'],
        ['Tempo Traveller / Urbania', '12 – 17 Passengers', 'Luxury Push-back AC', '₹26 – ₹32 / km'],
        ['Tourist Bus', '21 – 50 Passengers', 'AC / Non-AC', '₹45 / km']
      ]
    });
  });

  SERVICE_PACKAGES.forEach((s) => {
    const slug = s.slug || slugify(s.name);
    register({
      id: s.id,
      slug,
      name: s.name,
      title: `${s.name} in Tirupati`,
      category: 'Service Packages',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      subtitle: s.desc,
      price: s.price,
      priceNote: 'Private AC Vehicle Package',
      image: s.img,
      highlightsTitle: `${s.name} Inclusions`,
      highlights: [
        'Dedicated private AC vehicle tailored to your group size (Sedan to 50-Seater Bus)',
        'Customizable pickup & drop points anywhere in Tirupati, Tirumala or nearby cities',
        'Experienced drivers assisting with temple timings, parking & dining stops',
        'Ideal for families, senior citizens, corporate groups, students & wedding guests',
        '24/7 live travel coordinator support from booking to trip completion'
      ],
      tableTitle: `${s.name} — Fleet Options`,
      tableHeaders: ['Package Tier', 'Recommended Vehicle', 'Best For', 'Starting Price'],
      tableRows: [
        ['Standard', 'Sedan (4 Seater)', 'Couples & Small Families', s.price],
        ['Comfort', 'Ertiga / Innova Crysta', '6–7 Member Families', '₹4,500+'],
        ['Group', 'Tempo Traveller / Urbania', '12–17 Pilgrims', '₹8,500+'],
        ['Mega Group', 'Luxury AC Bus', '21–50 Guests', 'Custom Quote']
      ]
    });
  });

  DARSHAN_INFO.forEach((d) => {
    const slug = d.slug || slugify(d.name);
    register({
      id: d.id,
      slug,
      name: d.name,
      title: `${d.name} — Tirumala Darshan Guide`,
      category: 'Tirumala & Darshan Info',
      parent: '/tirumala',
      parentLabel: 'Tirumala & Darshan',
      type: d.slug === '/tirumala' || slug === '/tirumala' ? 'hub-darshan' : 'detail',
      subtitle: d.desc,
      price: '₹3,500',
      priceNote: 'Tirupati Darshan Taxi Package',
      image: 'assets/hero-tirupati.jpg',
      highlightsTitle: `Essential Information for ${d.name}`,
      highlights: [
        d.desc,
        'Mandatory Traditional Dress Code: Dhoti/Kurta for Men; Saree/Salwar Kameez with Dupatta for Women',
        'Carry original Government Photo ID (Aadhaar Card / Passport) matching your darshan ticket',
        'Tirumala Ghat Road opens at 3:00 AM daily — our taxis drop you right at the nearest reporting complex',
        'Mobile phones & electronic gadgets must be deposited at free TTD luggage counters before entry'
      ],
      tableTitle: 'Tirumala Pilgrim Quick Reference',
      tableHeaders: ['Detail', 'Guideline'],
      tableRows: [
        ['Reporting Time', 'Reach Tirumala at least 60–90 mins before your slot'],
        ['Uphill Ghat Drive', '40 minutes from Alipiri Checkpoint (Tirupati)'],
        ['Dress Code', 'Strict Traditional Indian Attire Mandatory'],
        ['Taxi Assistance', '24/7 Pickup & Drop — Call +91 86886 24758']
      ]
    });
  });

  TOUR_PACKAGES.forEach((p) => {
    const slug = p.slug || slugify(p.name);
    register({
      id: p.id,
      slug,
      name: p.name,
      title: p.name,
      category: 'Tour Packages',
      parent: '/all-trips-packages',
      parentLabel: 'Tour Packages',
      type: 'detail',
      days: p.days,
      bestseller: !!p.bestseller,
      subtitle: `Private AC Taxi pilgrimage package for ${p.name} (${p.days}). Hassle-free darshan transport, clean vehicles & transparent pricing.`,
      price: p.price,
      priceNote: `${p.days} • Private AC Taxi`,
      image: p.img,
      highlightsTitle: `${p.name} — Itinerary & Inclusions`,
      highlights: [
        `Duration: ${p.days} well-paced private pilgrimage tour starting from Tirupati`,
        'Includes Private AC Vehicle, Fuel, Experienced Driver & Route Assistance',
        'Flexible pickup from Tirupati Railway Station, Airport, Bus Stand or Hotel',
        'Clean vehicles suitable for senior citizens, families & devotional groups',
        'Customizable add-on stops at nearby temples along the route'
      ],
      tableTitle: `${p.name} Tariff by Vehicle`,
      tableHeaders: ['Vehicle', 'Seating', 'Duration', 'Package Price'],
      tableRows: [
        ['Sedan AC', '4 Passengers', p.days, p.price],
        ['Maruti Ertiga AC', '6 Passengers', p.days, 'On Request / Best Quote'],
        ['Innova Crysta AC', '7 Passengers', p.days, 'On Request / Best Quote'],
        ['Tempo Traveller / Urbania', '12 – 17 Passengers', p.days, 'Group Discount Rate']
      ]
    });
  });

  CITY_TO_TIRUPATI.forEach((c) => {
    const slug = `/${c.city.toLowerCase()}-to-tirupati`;
    register({
      id: c.id,
      slug,
      name: `${c.city} to Tirupati`,
      title: `${c.city} to Tirupati Darshan Package`,
      category: 'City to Tirupati Packages',
      parent: '/all-trips-packages',
      parentLabel: 'Tour Packages',
      type: 'detail',
      subtitle: `Seamless ${c.city} to Tirupati Balaji Darshan packages (${c.dist}) with private AC cab pickup, Tirumala ghat drop & local temple visits.`,
      price: c.price,
      priceNote: `From ${c.city} • Private AC Cab`,
      image: 'assets/pkg-tirupati.jpg',
      highlightsTitle: `${c.city} to Tirupati Package Highlights`,
      highlights: [
        `Convenient travel planning from ${c.city} to Tirupati (${c.dist})`,
        'Direct doorstep cab or Tirupati Railway Station / Airport pickup on arrival',
        'Includes Tirumala Sri Venkateswara Swamy drop + Padmavathi Ammavari Temple visit',
        'Optional add-ons: Sri Kalahasti, Kanipakam & Vellore Sripuram Golden Temple',
        '24/7 Telugu, Tamil, Hindi, Kannada & English travel support'
      ],
      tableTitle: `${c.city} to Tirupati Options`,
      tableHeaders: ['Option', 'Duration', 'Vehicle', 'Starting Fare'],
      tableRows: [
        ['1 Day Express Darshan', '1 Day', 'Sedan / Innova AC', c.price],
        ['2 Days Tirupati + Local Temples', '2 Days', 'Sedan / Ertiga / Crysta', 'Best Quote'],
        ['Group Family Package', '2 – 3 Days', 'Tempo Traveller / Urbania', 'Group Tariff']
      ]
    });
  });

  DESTINATIONS.forEach((d) => {
    const slug = d.slug || slugify(d.name);
    register({
      id: d.id,
      slug,
      name: d.name,
      title: `${d.name} Travel & Taxi Guide`,
      category: 'Destinations',
      parent: '/destinations',
      parentLabel: 'Destinations',
      type: 'detail',
      dist: d.dist,
      subtitle: `Explore ${d.name} (${d.dist} from Tirupati) with comfortable private AC cabs, experienced local drivers & curated temple itineraries.`,
      price: '₹12/km',
      priceNote: `${d.dist} from Tirupati`,
      image: d.img,
      highlightsTitle: `Visiting ${d.name} with Tirupati Balaji Tours`,
      highlights: [
        `Distance from Tirupati: ${d.dist} — smooth highway access with experienced drivers`,
        `Discover major sacred temples, darshan timings & heritage spots in ${d.name}`,
        'Available as 1-Day return cab, multi-day tour package or one-way drop',
        'Clean AC Sedan, Ertiga, Innova Crysta, Urbania & Tempo Traveller options',
        'Customizable stops for meals, rest & nearby temples along the way'
      ],
      tableTitle: `Taxi Options to ${d.name}`,
      tableHeaders: ['Vehicle', 'Seating', 'Trip Type', 'Rate'],
      tableRows: [
        ['Sedan AC', '4 Seater', 'One-Way / Round Trip', '₹12 / km'],
        ['Ertiga AC', '6 Seater', 'One-Way / Round Trip', '₹16 / km'],
        ['Innova Crysta AC', '7 Seater', 'One-Way / Round Trip', '₹19 / km'],
        ['Tempo Traveller', '12 – 16 Seater', 'Group Tour', '₹26 / km']
      ]
    });
  });

  LISTING_CATEGORIES.forEach((l) => {
    register({
      id: l.id,
      slug: l.slug,
      name: l.name,
      title: l.name,
      category: 'Listing & Categories',
      parent: '/home',
      parentLabel: 'Home',
      type: 'hub-listing',
      subtitle: l.desc
    });
  });

  SEO_PAGES.forEach((s) => {
    const slug = slugify(s.name);
    register({
      id: s.id,
      slug,
      name: s.name,
      title: s.name,
      category: 'Tirupati Travel Guides',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      subtitle: `Trusted ${s.name} by Tirupati Balaji Tours & Travels — 24/7 clean AC vehicles, punctual pickups, transparent fares & hassle-free Darshan travel.`,
      price: '₹12/km',
      priceNote: '24/7 Instant Booking in Tirupati',
      image: 'assets/hero-tirupati.jpg',
      highlightsTitle: `Best ${s.name} — Why Pilgrims Choose Us`,
      highlights: [
        '10,000+ satisfied devotees from Hyderabad, Bangalore, Chennai, Delhi & across India',
        'Wide fleet: Sedan, Ertiga, Innova Crysta, Tempo Traveller, Force Urbania & Luxury Buses',
        'Punctual pickups at Tirupati Airport, Railway Station, RTC Bus Stand & Hotels',
        'Zero hidden charges — transparent fare confirmation on WhatsApp before your ride',
        '24/7 Tirupati local support desk: +91 86886 24758'
      ],
      tableTitle: 'Quick Fare Overview',
      tableHeaders: ['Service', 'Vehicle', 'Starting Price'],
      tableRows: [
        ['Tirupati Airport Pickup / Drop', 'Sedan AC', '₹1,100'],
        ['Local Tirupati Sightseeing', 'Sedan AC', '₹1,800'],
        ['Tirupati Darshan 1-Day Package', 'Sedan AC', '₹3,500'],
        ['Outstation Per-Km Taxi', 'Sedan / Crysta', '₹12 – ₹19 / km']
      ]
    });
  });

  BLOG_POSTS.forEach((b) => {
    const slug = b.slug || slugify(b.name);
    register({
      id: b.id,
      slug,
      name: b.name,
      title: b.name,
      category: 'Blog',
      parent: '/blog',
      parentLabel: 'Blog',
      type: 'detail',
      tag: b.tag,
      subtitle: b.summary,
      price: 'Free Guide',
      priceNote: 'Need help booking? Call +91 86886 24758',
      image: b.img,
      highlightsTitle: 'Key Takeaways & Travel Tips',
      highlights: [
        b.summary,
        'Book at least 2–3 days ahead during weekends, Brahmotsavam & festival seasons for best vehicle choice',
        'Confirm exact pickup point (Railway Station Gate, Airport Arrival or Hotel Lobby) on WhatsApp',
        'Always verify inclusions like fuel, driver batta, toll & ghat road permit before starting',
        'Call +91 86886 24758 anytime for a custom quote tailored to your group size'
      ],
      tableTitle: 'Recommended Booking Options',
      tableHeaders: ['Requirement', 'Best Vehicle', 'Starting Fare'],
      tableRows: [
        ['Family (1–4 People)', 'Sedan AC', '₹1,100 – ₹3,500'],
        ['Medium Family (5–7 People)', 'Ertiga / Innova Crysta', '₹1,500 – ₹5,500'],
        ['Large Group / Wedding', 'Tempo Traveller / Urbania / Bus', '₹8,500+']
      ]
    });
  });

  window.TIRUPATI_CATALOG = {
    ALL_PAGES,
    GROUPS: {
      CORE_PAGES,
      CAB_ROUTES,
      TAXI_RENTALS,
      SERVICE_PACKAGES,
      DARSHAN_INFO,
      TOUR_PACKAGES,
      CITY_TO_TIRUPATI,
      DESTINATIONS,
      LISTING_CATEGORIES,
      SEO_PAGES,
      BLOG_POSTS
    },
    slugify
  };
})();
