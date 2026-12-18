/* ==========================================================================
   TIRUPATI BALAJI TOURS & TRAVELS — Exact Live URL Catalog (140+ Pages)
   100% Exact URL Slugs matching https://tirupatibalajitourstravels.com/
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

  // 2. Tirupati Cab Route Pages (12) — Exact /tirupati-cabs/... URLs
  const CAB_ROUTES = [
    { id: 10, name: 'Tirupati to Srikalahasti', slug: '/tirupati-cabs/tirupati-to-srikalahasti-distance', dist: '38 km', duration: '1 hr', price: '₹2,880', highway: 'NH516', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 11, name: 'Tirupati to Kanipakam', slug: '/tirupati-cabs/tirupati-to-kanipakam-distance', dist: '72 km', duration: '1.5 hrs', price: '₹2,400', highway: 'NH140', img: 'assets/pkg-tirupati.jpg' },
    { id: 12, name: 'Tirupati to Golden Temple', slug: '/tirupati-cabs/tirupati-to-golden-temple-distance', dist: '118 km', duration: '2.5 hrs', price: '₹4,500', highway: 'NH40 / Vellore Hwy', img: 'assets/pkg-golden-temple.jpg' },
    { id: 13, name: 'Tirupati to Tiruvannamalai', slug: '/tirupati-cabs/tirupati-to-tiruvannamalai', dist: '198 km', duration: '4 hrs', price: '₹6,800', highway: 'NH38', img: 'assets/pkg-arunachalam.jpg' },
    { id: 14, name: 'Tirupati to Kanchipuram', slug: '/tirupati-cabs/tirupati-to-kanchipuram', dist: '112 km', duration: '2.5 hrs', price: '₹4,200', highway: 'NH716', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 15, name: 'Tirupati to Rameshwaram', slug: '/tirupati-cabs/tirupati-to-rameshwaram-distance', dist: '590 km', duration: '10 hrs', price: '₹14,500', highway: 'NH38 / NH87', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 16, name: 'Tirupati to Srisailam', slug: '/tirupati-cabs/tirupati-to-srisailam-distance', dist: '390 km', duration: '7.5 hrs', price: '₹10,500', highway: 'NH40 / NH765', img: 'assets/pkg-arunachalam.jpg' },
    { id: 17, name: 'Tirupati to Pondicherry', slug: '/tirupati-cabs/tirupati-to-pondicherry-distance', dist: '225 km', duration: '4.5 hrs', price: '₹6,200', highway: 'NH32 / ECR', img: 'assets/pkg-golden-temple.jpg' },
    { id: 18, name: 'Tirupati to Madurai', slug: '/tirupati-cabs/tirupati-to-madurai-distance', dist: '485 km', duration: '8.5 hrs', price: '₹12,500', highway: 'NH38', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 19, name: 'Tirupati to Kanyakumari', slug: '/tirupati-cabs/tirupati-to-kanyakumari-distance', dist: '720 km', duration: '12 hrs', price: '₹17,500', highway: 'NH44', img: 'assets/pkg-arunachalam.jpg' },
    { id: 20, name: 'Tirupati to Talakona', slug: '/tirupati-cabs/tirupati-to-talakona-distance', dist: '60 km', duration: '1.5 hrs', price: '₹2,200', highway: 'Bhakarapeta Ghat Rd', img: 'assets/hero-tirupati.jpg' },
    { id: 21, name: 'Tirupati to Mahabalipuram', slug: '/tirupati-cabs/tirupati-to-mahabalipuram-distance', dist: '175 km', duration: '3.5 hrs', price: '₹5,400', highway: 'NH716 / ECR', img: 'assets/pkg-pancha-linga.jpg' }
  ];

  // 3. Taxi and Vehicle Rental (9) — Exact live URLs including /car-for-rent-in-tirupati-day-rentals & /innova-crysta-rental-in-tirupati
  const TAXI_RENTALS = [
    { id: 22, name: 'Car Rentals in Tirupati', slug: '/car-rentals-in-tirupati', price: '₹12/km', img: 'assets/car-sedan.jpg', desc: 'Chauffeur-driven AC car rentals in Tirupati for temples, business & family trips.' },
    { id: 23, name: 'Tempo Traveller Rental', slug: '/tempo-traveller-rental-in-tirupati', price: '₹26/km', img: 'assets/car-tempo.jpg', desc: 'Luxury 12, 14 & 16-seater AC push-back Tempo Travellers for group pilgrimages from Tirupati.' },
    { id: 24, name: 'Urbania Traveller Rental', slug: '/urbania-traveller-rental-in-tirupati', price: '₹32/km', img: 'assets/car-tempo.jpg', desc: 'Premium Force Urbania luxury vans with reclining seats, ambient lighting & smooth suspension.' },
    { id: 25, name: 'Bus Rental', slug: '/bus-rental-in-tirupati', price: '₹45/km', img: 'assets/car-tempo.jpg', desc: '21, 32, 40 & 50-seater AC & Non-AC luxury tourist buses for weddings, yatras & corporate groups.' },
    { id: 26, name: 'Outstation Taxi', slug: '/outstation-taxi-in-tirupati', price: '₹12/km', img: 'assets/car-innova.jpg', desc: 'One-way & round-trip outstation taxis from Tirupati to Chennai, Bangalore, Hyderabad & Tamil Nadu.' },
    { id: 27, name: 'Taxi in Tirupati', slug: '/taxi-in-tirupati', price: '₹1,200', img: 'assets/car-sedan.jpg', desc: '24/7 local Tirupati taxi service for Railway Station, Bus Stand, Hotels & Tirumala Ghat Road.' },
    { id: 28, name: 'Tirupati Airport Taxi', slug: '/tirupati-airport-taxi', price: '₹1,100', img: 'assets/car-ertiga.jpg', desc: 'On-time Renigunta Airport (TIR) pickups & drops to Tirupati hotels & Tirumala hills.' },
    { id: 29, name: 'Car for Rent in Tirupati (Day Rentals)', slug: '/car-for-rent-in-tirupati-day-rentals', price: '₹1,800/day', img: 'assets/car-innova.jpg', desc: 'Reliable Car for Rent in Tirupati — Flexible Day Hire & 24-Hour Rental Option for local & outstation rides.' },
    { id: 138, name: 'Innova Crysta Rental in Tirupati', slug: '/innova-crysta-rental-in-tirupati', price: '₹19/km', img: 'assets/car-innova.jpg', desc: 'Premium 7-seater Toyota Innova Crysta AC rentals with experienced drivers in Tirupati.' }
  ];

  // 4. Service Packages (10) — Exact /services/... URLs
  const SERVICE_PACKAGES = [
    { id: 30, name: 'Local Packages', slug: '/services/local-packages', price: '₹1,800', img: 'assets/pkg-tirupati.jpg', desc: 'Half-day & full-day Tirupati local temple sightseeing packages by private AC cab.' },
    { id: 31, name: 'Outstation Packages', slug: '/services/outstation-packages', price: '₹4,500', img: 'assets/pkg-arunachalam.jpg', desc: 'Curated multi-city South India outstation pilgrimage & leisure cab packages.' },
    { id: 32, name: 'Balaji Darshan Packages', slug: '/services/balaji-darshan-packages', price: '₹3,500', img: 'assets/hero-tirupati.jpg', desc: 'Dedicated Tirumala Sri Venkateswara Swamy Darshan transport & itinerary packages.' },
    { id: 33, name: 'Corporate Packages', slug: '/services/corporate-packages', price: '₹2,500', img: 'assets/car-innova.jpg', desc: 'Executive Innova Crysta, Urbania & Sedan fleet for corporate visits, events & conferences.' },
    { id: 34, name: 'Customized Packages', slug: '/services/customized-packages', price: 'Custom Quote', img: 'assets/pkg-golden-temple.jpg', desc: 'Tailor-made pilgrimage itineraries built around your exact dates, temples & family comfort.' },
    { id: 35, name: 'Holiday Packages', slug: '/services/holiday-packages', price: '₹6,500', img: 'assets/pkg-pancha-linga.jpg', desc: 'Relaxing weekend & family holiday packages to Pondicherry, Mahabalipuram, Talakona & Kerala.' },
    { id: 36, name: 'Family Packages', slug: '/services/family-packages', price: '₹3,500', img: 'assets/car-ertiga.jpg', desc: 'Senior-citizen and child-friendly family temple tour packages with clean spacious vehicles.' },
    { id: 37, name: 'Student Packages', slug: '/services/student-packages', price: '₹8,500', img: 'assets/car-tempo.jpg', desc: 'Budget-friendly Tempo Traveller & Bus packages for college educational & devotional tours.' },
    { id: 38, name: 'Wedding Packages', slug: '/services/wedding-packages', price: '₹4,500', img: 'assets/car-innova.jpg', desc: 'Decorated bridal cars, guest Innova fleets & wedding buses in Tirupati & Tirumala.' },
    { id: 39, name: 'Devotional Packages', slug: '/services/devotional-packages', price: '₹3,500', img: 'assets/pkg-tirupati.jpg', desc: 'Complete South Indian temple circuit packages with knowledgeable devotional drivers.' }
  ];

  // 5. Tirumala and Darshan Info (19) — Exact /tirumala/... URLs
  const DARSHAN_INFO = [
    { id: 40, name: 'Tirumala', slug: '/tirumala', desc: 'Complete pilgrim guide to Tirumala Seven Hills, Sri Venkateswara Swamy Temple, ghat road timings & accommodation.' },
    { id: 41, name: 'Free Darshans', slug: '/tirumala/free-darshans-at-tirumala', desc: 'Overview of all free darshan options at Tirumala including Sarva Darshan, Divya Darshan & SSD Tokens.' },
    { id: 42, name: 'Sarva Darshan', slug: '/tirumala/sarva-darshan-free-darshan-at-tirumala', desc: 'Free darshan for all devotees via Vaikuntam Queue Complex II with free Annaprasadam & drinking water.' },
    { id: 43, name: 'Divya Darshan', slug: '/tirumala/divya-darshan', desc: 'Special token darshan for footpath pilgrims climbing Alipiri Mettu (3,550 steps) or Srivari Mettu (2,388 steps).' },
    { id: 44, name: 'Time Slot Sarva Darshan', slug: '/tirumala/time-slot-sarva-darshan', desc: 'Slotted Sarva Darshan (SSD) free tokens issued at Tirupati counters (Srinivasam, Vishnu Nivasam, Bhudevi Complex).' },
    { id: 45, name: 'Privilege Darshans', slug: '/tirumala/privilege-darshans-at-tirumala', desc: 'Special priority darshan categories provided by TTD for infants, senior citizens, differently abled & defence personnel.' },
    { id: 46, name: 'Infant Darshan', slug: '/tirumala/infant-darshan-at-tirumala', desc: 'Supatham entry privilege for parents carrying infants below 1 year of age (original birth certificate mandatory).' },
    { id: 47, name: 'Senior Citizen Darshan', slug: '/tirumala/ttd-senior-citizen-darshan', desc: 'Dedicated hassle-free seating & darshan slots for devotees aged 65+ with battery car & wheelchair assistance.' },
    { id: 48, name: 'Differently Abled Darshan', slug: '/tirumala/differently-abled-darshan-in-tirumala', desc: 'Special priority Supatham entry for physically challenged pilgrims along with one companion.' },
    { id: 49, name: 'Medical Issues Darshan', slug: '/tirumala/ttd-medical-darshan', desc: 'Priority darshan access for devotees with major medical conditions (heart surgery, cancer, kidney, etc.) with valid certificate.' },
    { id: 50, name: 'Special Darshans', slug: '/tirumala/special-darshans-at-tirumala', desc: 'Guide to all paid & special entry darshans at Tirumala including ₹300 SED, Srivani VIP Break & NRI Darshan.' },
    { id: 51, name: 'Seegrah Darshan', slug: '/tirumala/seegrah-darshan', desc: '₹300 Special Entry (Seeghra) Darshan booked online via TTD portal — average darshan time 2 to 3 hours.' },
    { id: 52, name: 'Virtual Seva', slug: '/tirumala/special-darshan-for-online-seva', desc: 'TTD Online Virtual Seva tickets (Kalyanotsavam, Unjal, Arjitha Brahmotsavam) coupled with Tirumala Darshan slots.' },
    { id: 53, name: 'NRI Darshan', slug: '/tirumala/nri-darshan-at-tirumala', desc: 'Special Supatham entry privilege for Non-Resident Indians & foreign passport holders arriving within 30 days of entry into India.' },
    { id: 54, name: 'Srivani Darshan', slug: '/tirumala/srivani-darshan', desc: 'VIP Break Darshan via ₹10,000 Srivani Trust donation + ₹500 ticket (online or Tirupati Airport offline counter).' },
    { id: 55, name: 'Defence Personnel Darshan', slug: '/tirumala/special-darshan-for-defence-personnel', desc: 'Supatham priority darshan privilege for serving Indian Army, Navy & Air Force personnel with official ID.' },
    { id: 56, name: 'Anga Pradakshinam', slug: '/tirumala/anga-pradakshinam', desc: 'Sacred early-morning rolling circumambulation seva inside Srivari Temple courtyard (free online lucky-dip booking).' },
    { id: 57, name: 'Kalyanotsava Seva', slug: '/tirumala/kalyanotsava-seva-for-newly-married', desc: 'Divine celestial wedding seva of Lord Venkateswara with Sridevi & Bhudevi performed daily inside Tirumala Temple.' },
    { id: 139, name: 'Tirupati VIP Break Darshan', slug: '/tirupati-vip-break-darshan', desc: 'Complete guide & early-morning cab assistance for Tirumala VIP Break Darshan & Srivani Trust darshan.' }
  ];

  // 6. Tour Package Detail Pages (26) — Exact /tour/... URLs
  const TOUR_PACKAGES = [
    { id: 58, name: '1 Day Tirupati Balaji Darshan', slug: '/tour/1-day-tirupati-balaji-darshan-package-from-tirupati', days: '1 Day', price: '₹3,500', img: 'assets/pkg-tirupati.jpg', bestseller: true },
    { id: 59, name: '2 Days Tirupati Balaji Darshan', slug: '/tour/2-days-tirupati-darshan-package-from-tirupati', days: '2 Days', price: '₹6,200', img: 'assets/pkg-tirupati.jpg' },
    { id: 60, name: 'Tirupati to Tirumala Taxi', slug: '/tour/tirupati-to-tirumala-taxi-service', days: '1 Day', price: '₹2,200', img: 'assets/hero-tirupati.jpg' },
    { id: 61, name: 'Tirupati 2 Days Taxi Package', slug: '/tour/tirupati-2-days-taxi-package', days: '2 Days', price: '₹5,800', img: 'assets/pkg-tirupati.jpg' },
    { id: 62, name: 'Tirupati 5 Local Temples', slug: '/tour/tirupati-5-local-temples-taxi-service', days: '1 Day', price: '₹2,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 63, name: 'Tirupati to Kanipakam Tour', slug: '/tour/tirupati-to-kanipakam-taxi-service', days: '1 Day', price: '₹3,200', img: 'assets/pkg-tirupati.jpg' },
    { id: 64, name: 'Tirupati to Golden Temple Vellore', slug: '/tour/tirupati-to-golden-temple-vellore-taxi-service', days: '1 Day', price: '₹5,000', img: 'assets/pkg-golden-temple.jpg' },
    { id: 65, name: 'Tirupati to Kanchipuram Tour', slug: '/tour/tirupati-to-kanchipuram-taxi-service', days: '1 Day', price: '₹4,800', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 66, name: 'Tirupati to Mahabalipuram Tour', slug: '/tour/tirupati-to-mahabalipuram-taxi-service', days: '1 Day', price: '₹5,800', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 67, name: '1 Day Arunachalam', slug: '/tour/tirupati-to-arunachalam-taxi-service', days: '1 Day', price: '₹7,000', img: 'assets/pkg-arunachalam.jpg' },
    { id: 68, name: '2 Days Arunachalam', slug: '/tour/tirupati-to-arunachalam-packages', days: '2 Days', price: '₹10,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 69, name: 'Golden Temple, Arunachalam, Kanchipuram (2 Days)', slug: '/tour/tirupati-to-golden-temple-arunachalam-kanchipuram-taxi-service-2', days: '2 Days', price: '₹11,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 70, name: 'Pancha Linga Tour', slug: '/tour/pancha-linga-tour-from-tirupati', days: '3 Days', price: '₹19,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 71, name: '2 Days Pondicherry', slug: '/tour/pondicherry-tour-packages', days: '2 Days', price: '₹9,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 72, name: '3 Days Pondicherry via Kanchipuram', slug: '/tour/3-days-tirupati-pondicherry-tour-package', days: '3 Days', price: '₹13,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 73, name: '2 Days Srisailam', slug: '/tour/2-days-tirupati-to-srisailam-taxi-package', days: '2 Days', price: '₹12,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 74, name: '3 Days Srisailam and Srikalahasti', slug: '/tour/3-days-tirupati-srisailam-srikalahasti-taxi-package', days: '3 Days', price: '₹16,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 75, name: '2 Days Madurai', slug: '/tour/2-days-tirupati-to-madurai', days: '2 Days', price: '₹14,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 76, name: '3 Days Madurai', slug: '/tour/tirupati-to-madurai-taxi', days: '3 Days', price: '₹18,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 77, name: '4 Days Madurai Meenakshi', slug: '/tour/4-days-tirupati-to-madurai-meenakshi-temple-distance-tour-package', days: '4 Days', price: '₹22,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 78, name: '3 Days Kanchipuram Temple Tour', slug: '/tour/3-days-tirupati-kanchipuram-temple-tour-package', days: '3 Days', price: '₹13,000', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 79, name: '3 Days Golden Temple', slug: '/tour/3-days-tirupati-golden-temple-package', days: '3 Days', price: '₹12,500', img: 'assets/pkg-golden-temple.jpg' },
    { id: 80, name: '4 Days Tirupati Temple Tour', slug: '/tour/4-days-tirupati-temple-tour-package', days: '4 Days', price: '₹15,500', img: 'assets/pkg-tirupati.jpg' },
    { id: 81, name: '5 Days Arunachalam and Mahabalipuram', slug: '/tour/tirupati-arunachalam-mahabalipuram-tour-package', days: '5 Days', price: '₹24,500', img: 'assets/pkg-arunachalam.jpg' },
    { id: 82, name: '5 Days South India Temple Tour', slug: '/tour/south-india-temple-tour', days: '5 Days', price: '₹28,500', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 83, name: '7 Days Tamil Nadu Temple Tour', slug: '/tour/7-day-divine-tamil-nadu-temple-tour-from-tirupati', days: '7 Days', price: '₹38,500', img: 'assets/pkg-pancha-linga.jpg' }
  ];

  // 7. City to Tirupati Packages (16) — Exact /tour-packages/... URLs
  const CITY_TO_TIRUPATI = [
    { id: 84, city: 'Hyderabad', slug: '/tour-packages/hyderabad-to-tirupati-tour-packages', dist: '560 km', price: '₹14,500' },
    { id: 85, city: 'Bangalore', slug: '/tour-packages/bangalore-to-tirupati-tour-packages', dist: '250 km', price: '₹7,200' },
    { id: 86, city: 'Chennai', slug: '/tour-packages/chennai-to-tirupati-tour-packages', dist: '135 km', price: '₹4,800' },
    { id: 87, city: 'Delhi', slug: '/tour-packages/delhi-to-tirupati-tour-packages', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 88, city: 'Gujarat', slug: '/tour-packages/gujarath-to-tirupati-tour-packages', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 89, city: 'Maharashtra', slug: '/tour-packages/maharashtra-to-tirupati-tour-packages', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 90, city: 'Pune', slug: '/tour-packages/pune-to-tirupati-tour-packages', dist: 'Flight/Train + Cab', price: '₹6,500' },
    { id: 91, city: 'Kerala', slug: '/tour-packages/kerala-to-tirupati-tour-packages', dist: 'Train/Flight + Cab', price: '₹6,200' },
    { id: 92, city: 'Vizag', slug: '/tour-packages/vizag-to-tirupati-tour-packages', dist: '760 km / Train + Cab', price: '₹5,800' },
    { id: 93, city: 'Kakinada', slug: '/tour-packages/kakinada-to-tirupati-tour-packages', dist: '610 km / Train + Cab', price: '₹5,500' },
    { id: 94, city: 'Coimbatore', slug: '/tour-packages/coimbatore-to-tirupati-tour-packages', dist: '460 km', price: '₹12,500' },
    { id: 95, city: 'Kochi', slug: '/tour-packages/kochi-to-tirupati-tour-packages', dist: '630 km / Train + Cab', price: '₹6,200' },
    { id: 96, city: 'Palakkad', slug: '/tour-packages/palakkad-to-tirupati-tour-packages', dist: '510 km', price: '₹13,500' },
    { id: 97, city: 'Madurai', slug: '/tour-packages/madurai-to-tirupati-tour-packages', dist: '485 km', price: '₹12,800' },
    { id: 98, city: 'Mysore', slug: '/tour-packages/mysore-to-tirupati-tour-packages', dist: '390 km', price: '₹10,500' },
    { id: 99, city: 'Chikballapur', slug: '/tour-packages/chikballapur-to-tirupati-tour-packages', dist: '215 km', price: '₹6,500' }
  ];

  // 8. Destination Pages (20) — Exact /places/... URLs
  const DESTINATIONS = [
    { id: 100, name: 'Tirupati', slug: '/places/tirupati', dist: 'Base City', img: 'assets/pkg-tirupati.jpg' },
    { id: 101, name: 'Tirumala', slug: '/places/tirumala', dist: '22 km', img: 'assets/hero-tirupati.jpg' },
    { id: 102, name: 'Tiruchanur', slug: '/places/tiruchanur', dist: '5 km', img: 'assets/pkg-tirupati.jpg' },
    { id: 103, name: 'Kanipakam', slug: '/places/kanipakam', dist: '72 km', img: 'assets/pkg-tirupati.jpg' },
    { id: 104, name: 'Srikalahasti', slug: '/places/sri-kalahasti-temple', dist: '38 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 105, name: 'Kanchipuram', slug: '/places/kanchipuram', dist: '112 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 106, name: 'Arunachalam', slug: '/places/arunachalam-tiruvannamalai', dist: '198 km', img: 'assets/pkg-arunachalam.jpg' },
    { id: 107, name: 'Golden Temple, Vellore', slug: '/places/sripuram-golden-temple-vellore', dist: '118 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 108, name: 'Mahabalipuram', slug: '/places/mahabalipuram', dist: '175 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 109, name: 'Pondicherry', slug: '/places/pondicherry', dist: '225 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 110, name: 'Srisailam', slug: '/places/srisailam', dist: '390 km', img: 'assets/pkg-arunachalam.jpg' },
    { id: 111, name: 'Srirangam', slug: '/places/srirangam', dist: '360 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 112, name: 'Madurai', slug: '/places/madurai', dist: '485 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 113, name: 'Rameswaram', slug: '/places/rameswaram', dist: '590 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 114, name: 'Dhanushkodi', slug: '/places/dhanushkodi-2', dist: '610 km', img: 'assets/pkg-arunachalam.jpg' },
    { id: 115, name: 'Thirunallar', slug: '/places/thirunallar', dist: '345 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 116, name: 'Kumbakonam', slug: '/places/kumbakonam-2', dist: '315 km', img: 'assets/pkg-pancha-linga.jpg' },
    { id: 117, name: 'Thanjavur', slug: '/places/thanjavur', dist: '355 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 118, name: 'Thiruvananthapuram', slug: '/places/thiruvananthapuram', dist: '760 km', img: 'assets/pkg-golden-temple.jpg' },
    { id: 119, name: 'Kerala', slug: '/places/kerala', dist: 'South India Tour', img: 'assets/pkg-arunachalam.jpg' }
  ];

  // 9. Listing and Category Pages (6) — Exact live URLs
  const LISTING_CATEGORIES = [
    { id: 120, name: 'All Destinations (Places)', slug: '/places', desc: 'Browse all 20 sacred pilgrimage & sightseeing destinations across Andhra Pradesh, Tamil Nadu & Kerala.' },
    { id: 121, name: 'All Trips/Packages', slug: '/trip', desc: 'Explore all 26 curated 1-Day to 7-Day temple tour packages and City-to-Tirupati packages.' },
    { id: 122, name: 'All Activities', slug: '/activities', desc: 'Darshan planning, Girivalam walks, waterfall trips, heritage trails & temple photography circuits.' },
    { id: 123, name: 'Beach Packages', slug: '/tour/beach', desc: 'Coastal getaway packages covering Pondicherry, Mahabalipuram, Rameshwaram, Dhanushkodi & Kanyakumari.' },
    { id: 124, name: 'Heritage Tour Packages', slug: '/places/heritage-tour-packages', desc: 'UNESCO & ancient Dravidian architectural heritage tours: Thanjavur, Mahabalipuram, Kanchipuram & Madurai.' },
    { id: 125, name: 'Temple Tour Packages', slug: '/places/temple-tour-packages', desc: 'Sacred South Indian pilgrimage circuits: Tirupati, Pancha Linga, Arunachalam, Srisailam & Golden Temple.' }
  ];

  // 10. SEO Landing Pages (10) — Exact live URLs
  const SEO_PAGES = [
    { id: 126, name: 'Cabs in Tirupati', slug: '/cabs-in-tirupati' },
    { id: 127, name: 'Cab Services in Tirupati', slug: '/cab-services-in-tirupati' },
    { id: 128, name: 'Travels in Tirupati', slug: '/travels-in-tirupati' },
    { id: 129, name: 'Taxi Service in Tirupati', slug: '/taxi-service-in-tirupati' },
    { id: 130, name: 'Car Rental in Tirupati', slug: '/car-rental-in-tirupati' },
    { id: 131, name: 'Tours and Travels in Tirupati', slug: '/tirupati-cabs/tours-and-travels-in-tirupati' },
    { id: 132, name: 'Pickup and Drop Services', slug: '/pickup-and-drop' },
    { id: 133, name: 'Tirupati Local Tour Packages by Car', slug: '/tirupati-local-tour-packages-by-car' },
    { id: 134, name: 'Tourist Spots Near Tirupati', slug: '/tourist-spots-near-tirupati' },
    { id: 140, name: 'Pancha Bhoota Lingas', slug: '/pancha-bhoota-lingas' }
  ];

  // 11. Blog Posts (3)
  const BLOG_POSTS = [
    { id: 135, name: 'Wedding Bus Rental in Tirupati', slug: '/wedding-bus-rental-in-tirupati', tag: 'Group Travel', img: 'assets/car-tempo.jpg', summary: 'Complete guide to booking AC buses, Urbania vans & guest fleets for Tirupati and Tirumala weddings.' },
    { id: 136, name: 'Tirupati Airport Taxi: Pickup, Drop Guide', slug: '/tirupati-airport-taxi-pickup-drop-guide', tag: 'Airport Guide', img: 'assets/car-innova.jpg', summary: 'Everything about Renigunta Airport (TIR) taxi fares, travel time to Tirumala Hills & flight-delay pickup tips.' },
    { id: 137, name: 'Local Packages in Tirupati Guide', slug: '/local-packages-in-tirupati-guide', tag: 'Local Sightseeing', img: 'assets/pkg-tirupati.jpg', summary: 'How to cover Padmavathi Ammavari, Govindaraja Swamy, Kapila Theertham & ISKCON in one relaxed day.' }
  ];

  const ALL_PAGES = {};
  const ROUTE_ALIASES = {
    '/': '/home',
    '/index.html': '/home',
    '/contact': '/contact-us',
    '/taxi-services': '/services',
    '/tour-packages': '/trip',
    '/all-trips-packages': '/trip',
    '/all-destinations': '/places',
    '/destination': '/destinations',
    '/darshan-guide': '/tirumala',
    '/car-for-rent-day-rentals': '/car-for-rent-in-tirupati-day-rentals',
    '/tempo-traveller-rental': '/tempo-traveller-rental-in-tirupati',
    '/urbania-traveller-rental': '/urbania-traveller-rental-in-tirupati',
    '/bus-rental': '/bus-rental-in-tirupati',
    '/outstation-taxi': '/outstation-taxi-in-tirupati',
    '/pancha-linga-tour': '/tour/pancha-linga-tour-from-tirupati',
    '/1-day-tirupati-balaji-darshan': '/tour/1-day-tirupati-balaji-darshan-package-from-tirupati',
    '/1-day-arunachalam': '/tour/tirupati-to-arunachalam-taxi-service',
    '/tirupati-to-golden-temple-vellore': '/tour/tirupati-to-golden-temple-vellore-taxi-service',
    '/trip/1-day-tirupati-balaji-darshan-package-from-tirupati': '/tour/1-day-tirupati-balaji-darshan-package-from-tirupati',
    '/trip/2-days-tirupati-balaji-darshan-package-from-tirupati': '/tour/2-days-tirupati-darshan-package-from-tirupati',
    '/trip/tirupati-2-days-taxi-package': '/tour/tirupati-2-days-taxi-package',
    '/trip/tirupati-5-local-temples-taxi-service': '/tour/tirupati-5-local-temples-taxi-service',
    '/trip/tirupati-to-arunachalam-taxi-service': '/tour/tirupati-to-arunachalam-taxi-service',
    '/trip/tirupati-to-golden-temple-arunachalam-kanchipuram-taxi-service': '/tour/tirupati-to-golden-temple-arunachalam-kanchipuram-taxi-service-2',
    '/trip/tirupati-to-golden-temple-vellore-taxi-service': '/tour/tirupati-to-golden-temple-vellore-taxi-service',
    '/trip/tirupati-to-kanipakam-taxi-service': '/tour/tirupati-to-kanipakam-taxi-service',
    '/trip/tirupati-to-mahabalipuram-taxi-service': '/tour/tirupati-to-mahabalipuram-taxi-service',
    '/trip/tirupati-to-tirumala-taxi-service': '/tour/tirupati-to-tirumala-taxi-service'
  };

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
    register({
      id: r.id,
      slug: r.slug,
      name: r.name,
      title: `${r.name} Distance & Cab Booking`,
      category: 'Tirupati Cab Routes',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      facts: [
        { label: 'Distance', value: r.dist },
        { label: 'Travel Time', value: r.duration },
        { label: 'Primary Route', value: r.highway },
        { label: 'Starting From', value: r.price }
      ],
      subtitle: `Trusted & affordable ${r.name} cab service (${r.dist}, ~${r.duration} via ${r.highway}). Clean AC vehicles, experienced temple drivers & transparent fares.`,
      price: r.price,
      priceNote: `Starting fare • ${r.dist} (${r.duration})`,
      image: r.img,
      highlightsTitle: `${r.name} Route & Temple Experience`,
      highlights: [
        `Primary Route via ${r.highway} — Distance approx. ${r.dist}, Travel Time ${r.duration}`,
        'Doorstep pickup from Tirupati Railway Station, Renigunta Airport, Bus Stand or Hotel',
        'Available in Etios/Dzire Sedan (4S), Ertiga (6S), Innova Crysta (7S), Tempo Traveller & Urbania',
        'Flexible darshan waiting time with courteous drivers fluent in Telugu, Tamil, Kannada, Hindi & English',
        'Transparent pricing with driver details & cab number shared immediately on WhatsApp'
      ],
      tableTitle: `${r.name} Taxi Tariff`,
      tableHeaders: ['Vehicle', 'Seating', 'Distance', 'Starting Fare'],
      tableRows: [
        ['Etios / Dzire Sedan AC', '4 Seater', r.dist, r.price],
        ['Maruti Ertiga AC', '6 Seater', r.dist, '₹16 / km'],
        ['Toyota Innova Crysta AC', '7 Seater', r.dist, '₹19 / km'],
        ['Tempo Traveller AC', '12 – 16 Seater', r.dist, '₹26 / km']
      ],
      faqs: [
        { q: `What is the distance and travel time for ${r.name}?`, a: `The road distance is approximately ${r.dist} via ${r.highway}, taking around ${r.duration} by private AC cab.` },
        { q: 'Are toll, parking and driver batta included?', a: 'We offer both all-inclusive package quotes and transparent per-km billing with actual toll/parking receipts.' },
        { q: 'Can we book a same-day return taxi?', a: 'Yes! Same-day round-trip and multi-day flexible return taxis are available 24/7 with zero hassle.' }
      ]
    });
  });

  TAXI_RENTALS.forEach((t) => {
    register({
      id: t.id,
      slug: t.slug,
      name: t.name,
      title: `${t.name} — Book Instantly & Travel Hassle-Free`,
      category: 'Taxi & Vehicle Rental',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      facts: [
        { label: 'Availability', value: '24/7 Instant' },
        { label: 'Starting From', value: t.price },
        { label: 'Pickup', value: 'Doorstep / Tirupati' },
        { label: 'Vehicle Type', value: 'Clean AC Fleet' }
      ],
      subtitle: t.desc,
      price: t.price,
      priceNote: 'Flexible Hourly, Day & Outstation Hire',
      image: t.img,
      highlightsTitle: `Our ${t.name} — Local & Outstation Rides`,
      highlights: [
        'Flexible 8-hour, 12-hour & 24-hour day rental options for Tirupati local & outstation travel',
        'Well-maintained, hygienic AC vehicles (Etios/Dzire, Ertiga, Innova Crysta, Tempo Traveller, Urbania & Buses)',
        'Experienced Tirumala ghat-road & South India highway chauffeurs',
        'Transparent pricing with zero hidden charges or surprise surcharges',
        'Instant booking confirmation via Phone (+91 86886 24758) & WhatsApp'
      ],
      tableTitle: 'Vehicle Rental Packages & Transparent Rates',
      tableHeaders: ['Vehicle Type', 'Capacity', 'Local Day Hire', 'Outstation / Km'],
      tableRows: [
        ['Etios / Dzire Sedan AC', '4 Passengers', '₹1,800', '₹12 / km'],
        ['Maruti Ertiga AC', '6 Passengers', '₹2,400', '₹16 / km'],
        ['Toyota Innova Crysta AC', '7 Passengers', '₹3,000', '₹19 / km'],
        ['Tempo Traveller / Urbania', '12 – 17 Passengers', '₹4,500', '₹26 – ₹32 / km'],
        ['Luxury Tourist Bus', '21 – 50 Passengers', 'Custom Quote', '₹45 / km']
      ],
      faqs: [
        { q: `How do I book ${t.name}?`, a: 'Click Book Now or WhatsApp +91 86886 24758 with your date, pickup point, and preferred vehicle for instant confirmation.' },
        { q: 'Are 24-hour day rentals available in Tirupati?', a: 'Yes! We offer flexible 8-hour, 12-hour, and 24-hour day hire packages with professional drivers.' },
        { q: 'Do your vehicles have Tirumala Ghat Road & interstate permits?', a: 'Yes, all our vehicles carry valid Andhra Pradesh, Tamil Nadu & Karnataka permits.' }
      ]
    });
  });

  SERVICE_PACKAGES.forEach((s) => {
    register({
      id: s.id,
      slug: s.slug,
      name: s.name,
      title: `${s.name} in Tirupati`,
      category: 'Service Packages',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      facts: [
        { label: 'Package Type', value: s.name },
        { label: 'Starting From', value: s.price },
        { label: 'Pickup', value: 'Tirupati' },
        { label: 'Support', value: '24/7 Live Desk' }
      ],
      subtitle: s.desc,
      price: s.price,
      priceNote: 'Private AC Vehicle Package',
      image: s.img,
      highlightsTitle: `${s.name} Inclusions & Benefits`,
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
        ['Standard', 'Etios / Sedan (4S)', 'Couples & Small Families', s.price],
        ['Comfort', 'Ertiga / Innova Crysta', '6–7 Member Families', '₹4,500+'],
        ['Group', 'Tempo Traveller / Urbania', '12–17 Pilgrims', '₹8,500+'],
        ['Mega Group', 'Luxury AC Bus', '21–50 Guests', 'Custom Quote']
      ]
    });
  });

  DARSHAN_INFO.forEach((d) => {
    register({
      id: d.id,
      slug: d.slug,
      name: d.name,
      title: `${d.name} — Tirumala Darshan Guide`,
      category: 'Tirumala & Darshan Info',
      parent: '/tirumala',
      parentLabel: 'Tirumala',
      type: d.slug === '/tirumala' ? 'hub-darshan' : 'detail',
      facts: [
        { label: 'Temple', value: 'Tirumala Balaji' },
        { label: 'Darshan Type', value: d.name },
        { label: 'Dress Code', value: 'Traditional Only' },
        { label: 'Cab Package', value: 'From ₹3,500' }
      ],
      subtitle: d.desc,
      price: '₹3,500',
      priceNote: 'Tirupati Darshan Taxi Package',
      image: 'assets/hero-tirupati.jpg',
      highlightsTitle: `${d.name} — Complete Pilgrim Guidelines`,
      highlights: [
        d.desc,
        'Mandatory Traditional Dress Code: Dhoti/Kurta for Men; Saree/Salwar Kameez with Dupatta for Women',
        'Carry original Government Photo ID (Aadhaar Card / Passport) matching your darshan ticket',
        'Tirumala Ghat Road opens at 3:00 AM daily — our taxis drop you right at the nearest reporting complex',
        'Mobile phones & electronic gadgets must be deposited at free TTD luggage counters before entry'
      ],
      tableTitle: 'Tirumala Pilgrim Quick Reference & Taxi Packages',
      tableHeaders: ['Detail', 'Guideline'],
      tableRows: [
        ['Reporting Time', 'Reach Tirumala at least 60–90 mins before your slot'],
        ['Uphill Ghat Drive', '40 minutes from Alipiri Checkpoint (Tirupati)'],
        ['Dress Code', 'Strict Traditional Indian Attire Mandatory'],
        ['Taxi Assistance', '24/7 Pickup & Drop — Call +91 86886 24758']
      ],
      faqs: [
        { q: `What documents are required for ${d.name}?`, a: 'Original Aadhaar Card or Passport for every pilgrim is mandatory at Tirumala verification counters.' },
        { q: 'Can your taxi drop us directly near the Darshan queue complex?', a: 'Yes! Our experienced Tirumala drivers drop you at the closest permitted point to your reporting complex and wait until you complete Darshan.' }
      ]
    });
  });

  TOUR_PACKAGES.forEach((p) => {
    register({
      id: p.id,
      slug: p.slug,
      name: p.name,
      title: `${p.name} Package From Tirupati`,
      category: 'Tour Packages',
      parent: '/trip',
      parentLabel: 'Tour Packages',
      type: 'detail',
      days: p.days,
      bestseller: !!p.bestseller,
      facts: [
        { label: 'Duration', value: p.days },
        { label: 'Starting From', value: p.price },
        { label: 'Pickup / Drop', value: 'Tirupati' },
        { label: 'Vehicle', value: 'AC Private Cab' }
      ],
      subtitle: `Best ${p.name} package from Tirupati (${p.days}). AC vehicle with experienced driver, transparent pricing & 24/7 customer support.`,
      price: p.price,
      priceNote: `${p.days} • Private AC Taxi`,
      image: p.img,
      highlightsTitle: `${p.name} — Itinerary & Inclusions`,
      highlights: [
        `Duration: ${p.days} well-paced private pilgrimage tour with Pickup & Drop in Tirupati`,
        'Includes Private AC Vehicle with Driver, Fuel, Toll & Parking transparency',
        'Flexible pickup from Tirupati Railway Station, Airport, Bus Stand or Hotel',
        'Clean vehicles suitable for senior citizens, families & devotional groups',
        '24/7 customer support & customizable stopovers at nearby temples'
      ],
      tableTitle: `${p.name} Tariff by Vehicle`,
      tableHeaders: ['Vehicle', 'Seating', 'Duration', 'Package Price'],
      tableRows: [
        ['Etios / Dzire Sedan AC', '4 Passengers', p.days, p.price],
        ['Maruti Ertiga AC', '6 Passengers', p.days, 'Best Quote on Call'],
        ['Innova Crysta AC', '7 Passengers', p.days, 'Best Quote on Call'],
        ['Tempo Traveller / Urbania', '12 – 17 Passengers', p.days, 'Group Discount Rate']
      ],
      faqs: [
        { q: `What is included in the ${p.name} package?`, a: 'Private AC vehicle, experienced driver, fuel, and complete pickup/drop transport as per the itinerary.' },
        { q: 'Can we customize the temples or pickup time?', a: 'Yes! Every tour package is 100% private and customizable to match your train, flight, or darshan timings.' }
      ]
    });
  });

  CITY_TO_TIRUPATI.forEach((c) => {
    register({
      id: c.id,
      slug: c.slug,
      name: `${c.city} to Tirupati`,
      title: `${c.city} to Tirupati Tour Packages`,
      category: 'City to Tirupati Packages',
      parent: '/trip',
      parentLabel: 'Tour Packages',
      type: 'detail',
      facts: [
        { label: 'Origin City', value: c.city },
        { label: 'Distance / Mode', value: c.dist },
        { label: 'Starting From', value: c.price },
        { label: 'Vehicle', value: 'Private AC Cab' }
      ],
      subtitle: `Seamless ${c.city} to Tirupati Balaji Darshan tour packages (${c.dist}) with private AC cab pickup, Tirumala ghat drop & local temple visits.`,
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
    // Also register /destinations/... alias for each destination!
    const destAlias = d.slug.replace(/^\/places\//, '/destinations/');
    if (destAlias !== d.slug) ROUTE_ALIASES[destAlias] = d.slug;

    register({
      id: d.id,
      slug: d.slug,
      name: d.name,
      title: `${d.name} — Pilgrimage & Travel Guide`,
      category: 'Destinations',
      parent: '/places',
      parentLabel: 'Destinations',
      type: 'detail',
      dist: d.dist,
      facts: [
        { label: 'Destination', value: d.name },
        { label: 'From Tirupati', value: d.dist },
        { label: 'Best Way', value: 'Private AC Cab' },
        { label: 'Starting Fare', value: '₹12 / km' }
      ],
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
        ['Etios / Dzire Sedan AC', '4 Seater', 'One-Way / Round Trip', '₹12 / km'],
        ['Maruti Ertiga AC', '6 Seater', 'One-Way / Round Trip', '₹16 / km'],
        ['Toyota Innova Crysta AC', '7 Seater', 'One-Way / Round Trip', '₹19 / km'],
        ['Tempo Traveller AC', '12 – 16 Seater', 'Group Tour', '₹26 / km']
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
    register({
      id: s.id,
      slug: s.slug,
      name: s.name,
      title: s.name,
      category: 'Tirupati Travel Guides',
      parent: '/services',
      parentLabel: 'Services',
      type: 'detail',
      facts: [
        { label: 'Service', value: s.name },
        { label: 'Availability', value: '24/7 Service' },
        { label: 'Fleet', value: 'Sedan to Bus' },
        { label: 'Starting Fare', value: '₹12 / km' }
      ],
      subtitle: `Trusted ${s.name} by Tirupati Balaji Tours & Travels — 24/7 clean AC vehicles, punctual pickups, transparent fares & hassle-free Darshan travel.`,
      price: '₹12/km',
      priceNote: '24/7 Instant Booking in Tirupati',
      image: 'assets/hero-tirupati.jpg',
      highlightsTitle: `Best ${s.name} — Why Pilgrims Choose Us`,
      highlights: [
        '10,000+ satisfied devotees from Hyderabad, Bangalore, Chennai, Delhi & across India',
        'Wide fleet: Etios/Dzire Sedan, Ertiga, Innova Crysta, Tempo Traveller, Force Urbania & Luxury Buses',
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
    register({
      id: b.id,
      slug: b.slug,
      name: b.name,
      title: b.name,
      category: 'Blog',
      parent: '/blog',
      parentLabel: 'Blog',
      type: 'detail',
      tag: b.tag,
      facts: [
        { label: 'Category', value: b.tag },
        { label: 'Location', value: 'Tirupati, AP' },
        { label: 'Support', value: '24/7 Helpline' },
        { label: 'Booking', value: 'Instant WhatsApp' }
      ],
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
    ROUTE_ALIASES,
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
