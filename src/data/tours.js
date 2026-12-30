/**
 * Comprehensive Curated Tour Packages with Day-by-Day Itineraries.
 * Each tour has one fixed starting base city (startCity, startMode, startNote).
 * Prices are managed exclusively by the Admin Pricing Portal (default: Contact for Price).
 */

export const TOURS = [
  // ========================
  // 1. VARANASI
  // ========================
  {
    id: 'varanasi-kashi-immersion',
    title: 'Varanasi (Kashi) Spiritual Immersion',
    destinationId: 'varanasi',
    region: 'North India',
    category: 'Spiritual',
    duration: '3 Nights / 4 Days',
    nights: 3,
    rating: 4.9,
    reviews: 318,
    badge: 'Bestseller',
    imageKey: 'varanasi',
    route: 'Varanasi · Kashi Vishwanath · Sarnath · Ramnagar',
    summary:
      'Witness dawn mist on the sacred Ganga, experience priority Kashi Vishwanath darshan, glide past glowing evening aarti lamps, and trace Buddhist serenity at Sarnath.',
    highlights: [
      'Private sunrise wooden boat ride along Assi to Manikarnika Ghat',
      'Assisted Kashi Vishwanath Corridor darshan & Kal Bhairav Temple',
      'Reserved riverfront viewing for Dashashwamedh Ghat Ganga Aarti',
      'Half-day guided excursion to Sarnath stupas & museum',
      'Banarasi silk weaving lane & heritage food walk',
    ],
    startCity: "Varanasi",
    startMode: "Airport / Station Pickup",
    startNote: "Starts & ends at Varanasi Airport (VNS) or Cantt / Varanasi Jn Station",
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Evening Ganga Aarti',
        activities: [
          'Meet your tour host at Varanasi Airport or Railway Station and transfer to a heritage/boutique hotel near the ghats.',
          'Freshen up and stroll through vibrant Dashashwamedh market lanes tasting Kulhad Lassi and Banarasi snacks.',
          'Take an evening rowboat to view the grand Dashashwamedh Ghat Ganga Aarti shimmering on the river.',
          'Overnight stay in Varanasi.',
        ],
      },
      {
        day: 2,
        title: 'Sunrise Boat Ride & Kashi Vishwanath Corridor',
        activities: [
          'Start at 5:30 AM with a private sunrise boat ride covering Assi Ghat, Tulsi Ghat, Darbhanga Ghat, and Harishchandra Ghat.',
          'Proceed for assisted darshan at Shri Kashi Vishwanath Temple Corridor and Annapurna Devi shrine.',
          'Return for breakfast and rest during mid-day.',
          'Afternoon visits to Kal Bhairav Temple, Sankat Mochan Hanuman Temple, Tulsi Manas Mandir, and BHU Vishwanath Temple.',
        ],
      },
      {
        day: 3,
        title: 'Sarnath, Silk Heritage & Ramnagar Fort',
        activities: [
          'Morning drive to Sarnath (10 km) — explore Dhamek Stupa, Mulagandha Kuti Vihar, and the Archaeological Museum.',
          'Guided visit to a traditional Banarasi handloom weaving workshop in the old town.',
          'Late afternoon sunset excursion to Ramnagar Fort overlooking the river.',
          'Free evening for shopping Banarasi silk, brassware, or enjoying Tamatar Chaat & Malaiyyo.',
        ],
      },
      {
        day: 4,
        title: 'Subah-e-Banaras Leisure & Departure',
        activities: [
          'Optional morning walk along Assi Ghat for classical music and yoga.',
          'Breakfast at hotel, check out, and private transfer to Varanasi Airport / Railway Station.',
        ],
      },
    ],
    inclusions: ['3 nights boutique AC stay', 'Daily breakfast', 'Private AC vehicle & airport/station transfers', 'Sunrise & evening Ganga boat rides', 'Local heritage guide'],
    exclusions: ['Airfare/train tickets (optional add-on)', 'VIP temple special pooja tickets', 'Lunch, dinner & personal expenses'],
  },

  // ========================
  // 2. AYODHYA
  // ========================
  {
    id: 'ayodhya-ram-mandir-darshan',
    title: 'Ayodhya Ram Janmabhoomi Darshan',
    destinationId: 'ayodhya',
    region: 'North India',
    category: 'Spiritual',
    duration: '2 Nights / 3 Days',
    nights: 2,
    rating: 4.9,
    reviews: 274,
    badge: 'Trending',
    imageKey: 'ayodhya',
    route: 'Ayodhya · Ram Mandir · Hanuman Garhi · Saryu Ghat',
    summary:
      'A peaceful, deeply organized pilgrimage covering Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhawan, and the glowing evening aarti along Ram Ki Paidi on the Saryu.',
    highlights: [
      'Guided visit to Shri Ram Janmabhoomi Mandir & corridor',
      'Hanuman Garhi, Kanak Bhawan & Dashrath Mahal darshan',
      'Serene evening Saryu Ghat Aarti & illuminated Ram Ki Paidi walk',
      'Excursion to Guptar Ghat & Surya Kund light show',
    ],
    startCity: "Ayodhya",
    startMode: "Airport / Station Pickup",
    startNote: "Starts & ends at Maharishi Valmiki Airport (AYJ) or Ayodhya Dham Station",
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Ayodhya & Saryu Aarti',
        activities: [
          'Pickup from Ayodhya Dham Railway Station / Maharishi Valmiki Airport (or road arrival from Lucknow/Varanasi).',
          'Check into your hotel near Ram Path and relax.',
          'Visit Nageshwarnath Temple and walk down to illuminated Ram Ki Paidi for the tranquil evening Saryu Aarti.',
          'Overnight stay in Ayodhya.',
        ],
      },
      {
        day: 2,
        title: 'Shri Ram Janmabhoomi & Sacred Temples',
        activities: [
          'Morning visit to Hanuman Garhi first, as per traditional pilgrimage custom.',
          'Proceed for Shri Ram Janmabhoomi Mandir darshan in your scheduled time slot.',
          'Explore Kanak Bhawan, Dashrath Mahal, and Treta Ke Thakur.',
          'Evening excursion to Surya Kund for the serene laser and fountain heritage show.',
        ],
      },
      {
        day: 3,
        title: 'Guptar Ghat & Departure',
        activities: [
          'Early peaceful visit to Guptar Ghat and local prasad/sattvik sweet stalls.',
          'Breakfast at hotel, check out, and drop to station/airport or onward drive.',
        ],
      },
    ],
    inclusions: ['2 nights AC hotel stay near Ram Path', 'Daily sattvik breakfast', 'Private AC vehicle & transfers', 'Darshan slot coordination', 'Experienced local guide'],
    exclusions: ['Flights/trains to Ayodhya', 'Personal donations & meals not listed'],
  },

  // ========================
  // 3. SACRED TRINITY
  // ========================
  {
    id: 'sacred-trinity-kashi-ayodhya-prayagraj',
    title: 'Sacred Trinity: Varanasi, Ayodhya & Prayagraj',
    destinationId: 'varanasi',
    region: 'North India',
    category: 'Spiritual',
    duration: '5 Nights / 6 Days',
    nights: 5,
    rating: 4.9,
    reviews: 210,
    badge: 'Most Requested',
    imageKey: 'ayodhya',
    route: 'Prayagraj · Ayodhya · Varanasi · Sarnath',
    summary:
      'Complete Uttar Pradesh spiritual circuit connecting Triveni Sangam in Prayagraj, Ram Janmabhoomi in Ayodhya, and the timeless river ghats of Kashi.',
    highlights: [
      'Private boat ride to Triveni Sangam confluence in Prayagraj',
      'Full darshan at Shri Ram Mandir, Hanuman Garhi & Saryu Aarti',
      'Kashi Vishwanath Corridor, sunrise Ganga boat ride & Sarnath',
      'Seamless private AC chauffeur across all three sacred cities',
    ],
    startCity: "Varanasi",
    startMode: "Private AC SUV / Sedan",
    startNote: "Starts & ends at Varanasi Airport (VNS) or Varanasi Railway Station",
    itinerary: [
      { day: 1, title: 'Arrive Varanasi & Dashashwamedh Aarti', activities: ['Airport/station pickup, hotel check-in.', 'Evening boat ride and Dashashwamedh Ghat Ganga Aarti.'] },
      { day: 2, title: 'Kashi Vishwanath & Sarnath', activities: ['Dawn boat ride across historic ghats.', 'Assisted Kashi Vishwanath, Annapurna & Kal Bhairav darshan.', 'Afternoon visit to Sarnath Stupa & museum.'] },
      { day: 3, title: 'Varanasi to Prayagraj (Triveni Sangam)', activities: ['Drive 2.5 hrs to Prayagraj.', 'Boat ride to Triveni Sangam, visit Bade Hanuman Ji Temple, Alopi Devi, and Anand Bhawan.', 'Overnight in Prayagraj.'] },
      { day: 4, title: 'Prayagraj to Ayodhya', activities: ['Morning scenic drive to Ayodhya (4 hrs).', 'Check-in, evening visit to Nageshwarnath Temple & illuminated Saryu Ghat Aarti.'] },
      { day: 5, title: 'Ayodhya Full Temple Darshan', activities: ['Hanuman Garhi, Shri Ram Janmabhoomi Mandir, Kanak Bhawan & Dashrath Mahal.', 'Evening Surya Kund light show.'] },
      { day: 6, title: 'Guptar Ghat & Return Transfer', activities: ['Optional morning walk at Guptar Ghat.', 'Transfer to Ayodhya Airport/Station or return drive to Varanasi/Lucknow.'] },
    ],
    inclusions: ['5 nights AC 3★/4★ hotels', 'Daily breakfast', 'Private AC vehicle for all 6 days', 'Sangam & Ganga boat rides', 'Local guides in each city'],
    exclusions: ['Airfare/train tickets', 'VIP darshan fees', 'Lunch & dinner'],
  },

  // ========================
  // 4. MATHURA & VRINDAVAN
  // ========================
  {
    id: 'mathura-vrindavan-braj-yatra',
    title: 'Mathura, Vrindavan & Barsana Braj Yatra',
    destinationId: 'mathura',
    region: 'North India',
    category: 'Spiritual',
    duration: '2 Nights / 3 Days',
    nights: 2,
    rating: 4.8,
    reviews: 196,
    badge: 'Weekend Favorite',
    imageKey: 'mathura',
    route: 'Mathura · Vrindavan · Govardhan · Barsana',
    summary:
      'Step into the devotional warmth of Braj Bhoomi — from Shri Krishna Janmabhoomi and Banke Bihari Temple to Prem Mandir’s glowing marble lights and serene Yamuna evening lamps.',
    highlights: [
      'Shri Krishna Janmabhoomi & Dwarkadhish Temple in Mathura',
      'Banke Bihari, ISKCON & Prem Mandir musical fountain evening',
      'Yamuna Aarti at Vishram Ghat with boat ride',
      'Optional day excursion to Govardhan, Kusum Sarovar & Barsana',
    ],
    startCity: "Delhi NCR",
    startMode: "Private AC Cab",
    startNote: "Pickup from Delhi NCR (3 hr Yamuna Expressway drive) or Mathura Junction",
    itinerary: [
      { day: 1, title: 'Mathura Temples & Yamuna Aarti', activities: ['Pickup from Delhi/Mathura station and transfer to hotel.', 'Visit Shri Krishna Janmabhoomi, Dwarkadhish Temple & Birla Gita Mandir.', 'Sunset boat ride and glowing Yamuna Aarti at Vishram Ghat.'] },
      { day: 2, title: 'Vrindavan Sacred Trail & Prem Mandir', activities: ['Early morning darshan at Banke Bihari Temple & Radha Raman Temple.', 'Visit Nidhivan, Seva Kunj, and serene ISKCON Vrindavan.', 'Evening marvels at Prem Mandir — admire illuminated carvings and musical fountain show.'] },
      { day: 3, title: 'Govardhan Hill, Kusum Sarovar & Departure', activities: ['Morning drive to sacred Govardhan Hill and picturesque sandstone Kusum Sarovar.', 'Optional stop at Radha Rani Temple (Barsana) before return transfer.'] },
    ],
    inclusions: ['2 nights AC hotel stay', 'Daily breakfast', 'Private AC vehicle & tolls', 'Vishram Ghat evening boat ride', 'Local Braj guide'],
    exclusions: ['Personal offerings & lunches/dinners', 'E-rickshaw inside narrow lanes if opted'],
  },

  // ========================
  // 5. AGRA
  // ========================
  {
    id: 'agra-taj-mahal-heritage',
    title: 'Agra & Taj Mahal Heritage Escape',
    destinationId: 'agra',
    region: 'North India',
    category: 'Heritage',
    duration: '1 Night / 2 Days',
    nights: 1,
    rating: 4.8,
    reviews: 289,
    badge: 'Iconic',
    imageKey: 'agra',
    route: 'Agra · Taj Mahal · Agra Fort · Fatehpur Sikri',
    summary:
      'Watch the ivory marble of the Taj Mahal shift hues at sunrise, tour the colossal Mughal bastions of Agra Fort, and wander Akbar’s crimson ghost capital at Fatehpur Sikri.',
    highlights: [
      'Guided sunrise entry to the Taj Mahal (skip-the-line ticket assistance)',
      'Agra Fort royal palaces & Mehtab Bagh sunset view',
      'Itimad-ud-Daulah (Baby Taj) & marble inlay artisan visit',
      'Excursion to Fatehpur Sikri & Buland Darwaza',
    ],
    startCity: "Delhi NCR",
    startMode: "Private AC Cab / Gatimaan",
    startNote: "Starts from Delhi NCR (3 hr expressway drive or 100 min Gatimaan Express)",
    itinerary: [
      { day: 1, title: 'Arrival, Agra Fort & Mehtab Bagh Sunset', activities: ['Pickup and check-in to a Taj-view boutique hotel.', 'Guided tour of UNESCO Agra Fort — Diwan-i-Aam, Sheesh Mahal, and Musamman Burj.', 'Visit delicate marble Itimad-ud-Daulah (Baby Taj).', 'Unwind across the Yamuna at Mehtab Bagh for golden-hour Taj Mahal silhouettes.'] },
      { day: 2, title: 'Sunrise Taj Mahal & Fatehpur Sikri', activities: ['Early 6:00 AM sunrise tour of the Taj Mahal with an expert heritage storyteller.', 'Return for hearty breakfast & check-out.', 'Drive to Fatehpur Sikri (40 km) to explore Buland Darwaza, Panch Mahal, and royal courtyards before departure.'] },
    ],
    inclusions: ['1 night 4★ hotel stay', 'Daily breakfast', 'Private AC vehicle & parking', 'Licensed Taj Mahal guide'],
    exclusions: ['Monument entry tickets', 'Camera/battery cart fees', 'Note: Taj Mahal closed on Fridays'],
  },

  // ========================
  // 6. DELHI
  // ========================
  {
    id: 'delhi-capital-heritage',
    title: 'Delhi Capital & Mughal Heritage Tour',
    destinationId: 'delhi',
    region: 'North India',
    category: 'Heritage',
    duration: '3 Nights / 4 Days',
    nights: 3,
    rating: 4.8,
    reviews: 184,
    badge: 'City Explorer',
    imageKey: 'delhi',
    route: 'Old Delhi · Lutyens’ New Delhi · Qutub · Akshardham',
    summary:
      'Discover centuries of empires in one vibrant itinerary — spice-scented Chandni Chowk rickshaw rides, grand UNESCO tombs, sunset strolls at India Gate, and Akshardham’s glowing architecture.',
    highlights: [
      'Old Delhi cycle-rickshaw heritage & street-food trail',
      'Humayun’s Tomb, Qutub Minar & Red Fort guided tours',
      'Evening light spectacle at Akshardham & India Gate drive',
      'Lodhi Art District, Lotus Temple & Connaught Place leisure',
    ],
    startCity: "Delhi NCR",
    startMode: "Local Pickup",
    startNote: "Starts & ends at IGI Airport, New Delhi Station, or your Delhi NCR hotel",
    itinerary: [
      { day: 1, title: 'Arrival & Lutyens’ New Delhi Dusk', activities: ['Airport/station pickup & check-in.', 'Evening drive past Rashtrapati Bhavan & Parliament House; sunset walk at India Gate & Kartavya Path.', 'Dinner leisure at Connaught Place or Khan Market.'] },
      { day: 2, title: 'Old Delhi Bazaars & Mughal Icons', activities: ['Morning visit to Red Fort, Jama Masjid, and a lively cycle-rickshaw ride through Chandni Chowk spice lanes.', 'Stop at Raj Ghat memorial.', 'Evening awe-inspiring visit to Swaminarayan Akshardham Temple & musical water show.'] },
      { day: 3, title: 'UNESCO Tombs, Lotus Temple & South Delhi', activities: ['Explore towering Qutub Minar, Mehrauli Archaeological Park & Lodhi Garden.', 'Visit the serene marble Lotus Temple and Humayun’s Tomb.', 'Evening cafés and medieval lakeside ruins at Hauz Khas Village.'] },
      { day: 4, title: 'Dilli Haat Crafts & Departure', activities: ['Morning shopping for regional handlooms at Dilli Haat or Janpath.', 'Breakfast, check-out, and airport/station drop.'] },
    ],
    inclusions: ['3 nights boutique hotel stay', 'Daily breakfast', 'Private AC vehicle all 4 days', 'Old Delhi rickshaw ride', 'Local city guide'],
    exclusions: ['Monument tickets & meals not listed', 'Airfare/train tickets'],
  },

  // ========================
  // 7. GOLDEN TRIANGLE
  // ========================
  {
    id: 'golden-triangle-delhi-agra-mathura-jaipur',
    title: 'Grand Golden Triangle (+ Mathura Option)',
    destinationId: 'agra',
    region: 'North India',
    category: 'Heritage',
    duration: '5 Nights / 6 Days',
    nights: 5,
    rating: 4.9,
    reviews: 412,
    badge: 'Classic India',
    imageKey: 'jaipur',
    route: 'Delhi · Mathura · Agra · Fatehpur Sikri · Jaipur',
    summary:
      'India’s most celebrated heritage circuit weaving together Delhi’s imperial boulevards, optional Mathura temple darshan, sunrise Taj Mahal, and the regal pink forts of Jaipur.',
    highlights: [
      'Old & New Delhi landmarks including Qutub Minar & India Gate',
      'Mathura/Vrindavan temple stopover en route to Agra',
      'Sunrise Taj Mahal, Agra Fort & Fatehpur Sikri',
      'Jaipur’s Amber Fort, Hawa Mahal, City Palace & Jantar Mantar',
    ],
    startCity: "Delhi NCR",
    startMode: "Private AC Vehicle",
    startNote: "Starts in Delhi NCR with optional Mathura/Vrindavan stopover; ends in Jaipur or Delhi",
    itinerary: [
      { day: 1, title: 'Arrive Delhi & India Gate Evening', activities: ['Airport pickup, check-in.', 'Evening stroll around India Gate, Kartavya Path & Connaught Place.'] },
      { day: 2, title: 'Delhi Heritage Exploration', activities: ['Jama Masjid, Chandni Chowk rickshaw tour, Humayun’s Tomb & Qutub Minar.'] },
      { day: 3, title: 'Delhi → Mathura/Vrindavan → Agra', activities: ['Morning expressway drive to Agra with devotional stop at Krishna Janmabhoomi & Prem Mandir.', 'Evening check-in in Agra & Mehtab Bagh sunset.'] },
      { day: 4, title: 'Sunrise Taj Mahal → Fatehpur Sikri → Jaipur', activities: ['Sunrise Taj Mahal & Agra Fort.', 'Afternoon scenic drive to Jaipur visiting Fatehpur Sikri en route.'] },
      { day: 5, title: 'Royal Jaipur Full-Day Tour', activities: ['Amber Fort jeep/elephant-free ride, Jal Mahal photo stop, Hawa Mahal, City Palace & Jantar Mantar.', 'Evening Johari Bazaar & Rajasthani thali dinner.'] },
      { day: 6, title: 'Jaipur Leisure & Departure', activities: ['Optional Albert Hall Museum or Patrika Gate morning stop.', 'Transfer to Jaipur Airport/Station or return drive to Delhi.'] },
    ],
    inclusions: ['5 nights 4★ heritage/boutique hotels', 'Daily breakfast', 'Private AC vehicle across 3 states', 'Guided tours in Delhi, Agra & Jaipur', 'Complimentary bottled water & tolls'],
    exclusions: ['Airfare/trains', 'Monument entrance tickets', 'Lunches & dinners'],
  },

  // ========================
  // 8. KERALA
  // ========================
  {
    id: 'kerala-backwaters-munnar-alleppey',
    title: 'Kerala: Munnar, Thekkady & Alleppey Houseboat',
    destinationId: 'kerala',
    region: 'South India',
    category: 'Nature',
    duration: '5 Nights / 6 Days',
    nights: 5,
    rating: 4.9,
    reviews: 365,
    badge: 'Most Loved',
    imageKey: 'kerala',
    route: 'Kochi · Munnar · Thekkady · Alleppey Backwaters',
    summary:
      'Glide past emerald paddy fields in your private wooden houseboat, wake above misty Munnar tea gardens, smell wild cardamom in Thekkady, and savor breezy Fort Kochi sunsets.',
    highlights: [
      '2 nights in misty Munnar tea estates with Eravikulam National Park',
      'Periyar wildlife boat safari & organic spice garden walk in Thekkady',
      '1 night private AC Alleppey kettuvallam houseboat with freshly cooked meals',
      'Fort Kochi heritage cafes, Dutch Palace & Chinese fishing nets',
    ],
    startCity: "Kochi",
    startMode: "Private AC Cab",
    startNote: "Starts & ends at Kochi Airport (COK) or Ernakulam Junction",
    itinerary: [
      { day: 1, title: 'Arrive Kochi → Misty Drive to Munnar', activities: ['Pickup from Kochi Airport/Station.', 'Scenic 4-hour climb through Cheeyappara & Valara waterfalls into rolling green tea hills.', 'Evening check-in at your mountain-view resort in Munnar.'] },
      { day: 2, title: 'Munnar Tea Gardens & Viewpoints', activities: ['Morning visit to Eravikulam National Park (home of the Nilgiri Tahr).', 'Tour Tata Tea Museum, Mattupetty Dam, Echo Point, and Kundala Lake.', 'Optional evening Kathakali or Kalaripayattu cultural show.'] },
      { day: 3, title: 'Munnar → Thekkady Spice Hills', activities: ['Drive past cardamom forests to Thekkady (3.5 hrs).', 'Guided aromatic spice plantation tour.', 'Afternoon boat cruise on Periyar Lake spotting wild elephants, bison, and birds.'] },
      { day: 4, title: 'Thekkady → Private Alleppey Houseboat', activities: ['Descend from the hills to Alappuzha (Alleppey).', 'Board your private AC wooden houseboat at noon — cruise glassy backwaters, palm groves, and lagoons.', 'Freshly prepared Kerala lunch, evening tea with banana fritters, and traditional dinner onboard.'] },
      { day: 5, title: 'Alleppey → Fort Kochi Heritage', activities: ['Morning sunrise cruise & breakfast onboard, disembark at 9 AM.', 'Drive to Fort Kochi; explore Jew Town, Mattancherry Palace, St. Francis Church, and sunset Chinese fishing nets.'] },
      { day: 6, title: 'Kochi Cafés & Departure', activities: ['Leisure morning for filter coffee and spice shopping.', 'Airport/station drop for your return journey.'] },
    ],
    inclusions: ['4 nights boutique hill/heritage stays', '1 night private AC Alleppey houseboat (all meals)', 'Daily breakfast', 'Private AC cab with fuel & tolls', 'Kochi airport pickup & drop'],
    exclusions: ['Airfare/trains', 'Safari boat & park entry tickets', 'Optional Ayurvedic massage'],
  },

  // ========================
  // 9. COORG & MYSURU (FROM BANGALORE!)
  // ========================
  {
    id: 'coorg-mysuru-from-bangalore',
    title: 'Coorg & Mysuru Coffee Estate Trail',
    destinationId: 'coorg-mysuru',
    region: 'South India',
    category: 'Hills',
    duration: '3 Nights / 4 Days',
    nights: 3,
    rating: 4.9,
    reviews: 248,
    badge: 'From Bengaluru',
    imageKey: 'coorg',
    route: 'Bengaluru · Mysuru Palace · Bylakuppe · Coorg',
    summary:
      'A quintessential Karnataka escape pairing the glowing royal halls of Mysore Palace with misty Coorg coffee plantations, roaring waterfalls, and serene Tibetan monasteries.',
    highlights: [
      'Illuminated Mysore Palace & Chamundi Hills viewpoint',
      'Namdroling Golden Temple monastery in Bylakuppe',
      'Abbey Falls, Raja’s Seat sunset & Dubare Elephant Camp',
      'Stay amidst aromatic Kodagu coffee & pepper estates',
    ],
    startCity: "Bengaluru",
    startMode: "Private AC Cab",
    startNote: "Doorstep pickup from Bengaluru (Majestic, Indiranagar, or Kempegowda Airport)",
    itinerary: [
      { day: 1, title: 'Bengaluru → Royal Mysuru', activities: ['Early pickup from Bengaluru with breakfast stop at Bidadi/Maddur.', 'Visit Mysore Palace, St. Philomena’s Cathedral, and Chamundi Hills.', 'Evening illuminated palace views & musical Brindavan Gardens fountain.'] },
      { day: 2, title: 'Mysuru → Golden Temple → Coorg', activities: ['Scenic morning drive to Kodagu stopping at Namdroling Tibetan Monastery (Golden Temple) in Bylakuppe.', 'Walk across bamboo groves at Kaveri Nisargadhama.', 'Check into your lush coffee-estate retreat in Madikeri/Coorg.'] },
      { day: 3, title: 'Coorg Waterfalls, Coffee & Viewpoints', activities: ['Morning visit to Dubare Elephant Camp along the River Kaveri.', 'Explore Abbey Falls nestled within coffee trees and guided estate plantation tasting.', 'Watch golden valley clouds roll past Raja’s Seat at sunset.'] },
      { day: 4, title: 'Mandalpatti Morning & Return Drive', activities: ['Optional sunrise 4x4 jeep ride to misty Mandalpatti peak.', 'Breakfast, coffee/honey shopping, and smooth return drive to Bengaluru (drop by evening).'] },
    ],
    inclusions: ['3 nights estate/hotel stays', 'Daily breakfast', 'Private AC cab from Bengaluru', 'All driver allowances & parking'],
    exclusions: ['Jeep safari & monument entry fees', 'Lunches & dinners'],
  },

  // ========================
  // 10. HAMPI (FROM BANGALORE!)
  // ========================
  {
    id: 'hampi-heritage-from-bangalore',
    title: 'Hampi Ruins & Tungabhadra Heritage',
    destinationId: 'hampi',
    region: 'South India',
    category: 'Heritage',
    duration: '2 Nights / 3 Days',
    nights: 2,
    rating: 4.8,
    reviews: 172,
    badge: 'From Bengaluru',
    imageKey: 'hampi',
    route: 'Bengaluru · Hosapete · Hampi · Anegundi',
    summary:
      'Walk amid giant golden boulder hills and magnificent 15th-century Vijayanagara stone chariots, sunrise temples, royal pavilions, and tranquil Tungabhadra coracle boats.',
    highlights: [
      'Guided tour of Vittala Temple Stone Chariot & musical pillars',
      'Sunrise hike atop Matanga Hill overlooking ancient ruins',
      'Virupaksha Temple, Lotus Mahal & Elephant Stables',
      'Coracle boat ride & Anjanadri sunset across the river',
    ],
    startCity: "Bengaluru",
    startMode: "Overnight Train / AC Cab",
    startNote: "Starts from Bengaluru — 6 hr drive or overnight Hampi Express to Hosapete",
    itinerary: [
      { day: 1, title: 'Arrive Hampi & Royal Enclosure', activities: ['Morning arrival in Hampi/Hosapete; check into boutique heritage resort.', 'Visit Virupaksha Temple, Kadalekalu Ganesha, and Hemakuta Hill sunset boulders.'] },
      { day: 2, title: 'Stone Chariot, Matanga Sunrise & Coracle Ride', activities: ['5:30 AM guided scramble up Matanga Hill for magical dawn light.', 'Full guided tour of Vittala Temple Stone Chariot, Queen’s Bath, Lotus Mahal, and Elephant Stables.', 'Afternoon spinning bamboo coracle ride along the Tungabhadra River.'] },
      { day: 3, title: 'Anegundi Village, Anjanadri & Return', activities: ['Morning cross-river visit to tranquil Anegundi village and paddy fields.', 'Optional climb to Anjanadri Hill before return journey to Bengaluru/Hyderabad.'] },
    ],
    inclusions: ['2 nights boutique AC stay', 'Daily breakfast', 'Private AC vehicle sightseeing', 'Expert UNESCO Hampi historian guide', 'Coracle ride'],
    exclusions: ['Monument tickets & electric buggy', 'Lunches & dinners'],
  },

  // ========================
  // 11. OOTY & COONOOR (FROM BANGALORE!)
  // ========================
  {
    id: 'ooty-coonoor-from-bangalore',
    title: 'Ooty & Coonoor Nilgiri Toy Train Escape',
    destinationId: 'ooty',
    region: 'South India',
    category: 'Hills',
    duration: '2 Nights / 3 Days',
    nights: 2,
    rating: 4.8,
    reviews: 204,
    badge: 'From Bengaluru',
    imageKey: 'munnar',
    route: 'Bengaluru · Bandipur · Ooty · Coonoor',
    summary:
      'Drive through wild emerald Bandipur forests up 36 misty hairpin bends into Ooty — ride the UNESCO Nilgiri Mountain Toy Train and sip fresh tea above drifting blue clouds.',
    highlights: [
      'Scenic drive through Bandipur Tiger Reserve forest corridor',
      'UNESCO Nilgiri Mountain Toy Train journey (Coonoor ↔ Ooty)',
      'Doddabetta Peak, Botanical Gardens & Ooty Lake boating',
      'Sim’s Park & Dolphin’s Nose viewpoints in quiet Coonoor',
    ],
    startCity: "Bengaluru",
    startMode: "Private AC Cab",
    startNote: "Doorstep pickup from Bengaluru (6.5 hr scenic drive via Mysuru & Bandipur)",
    itinerary: [
      { day: 1, title: 'Bengaluru → Bandipur → Ooty', activities: ['Early morning departure via Mysuru & Bandipur wildlife stretch.', 'Check into cozy hillside cottage in Ooty.', 'Evening boating at Ooty Lake & Charring Cross chocolate walk.'] },
      { day: 2, title: 'Doddabetta, Toy Train & Coonoor', activities: ['Morning panoramic views from Doddabetta Peak & aromatic Tea Factory tasting.', 'Board the iconic blue Nilgiri Mountain Toy Train to Coonoor.', 'Explore Sim’s Park, Lamb’s Rock, and Dolphin’s Nose tea ridge.'] },
      { day: 3, title: 'Botanical Gardens & Return', activities: ['Stroll terraced Government Botanical Gardens & Rose Garden.', 'Return scenic drive to Bengaluru / Coimbatore.'] },
    ],
    inclusions: ['2 nights hill resort stay', 'Daily breakfast', 'Private AC cab & driver', 'Toy train ticket booking assistance'],
    exclusions: ['Park & boat entry fees', 'Lunches & dinners'],
  },

  // ========================
  // 12. CHIKMAGALUR (FROM BANGALORE!)
  // ========================
  {
    id: 'chikmagalur-from-bangalore',
    title: 'Chikmagalur Misty Peaks & Belur Temples',
    destinationId: 'coorg-mysuru',
    region: 'South India',
    category: 'Hills',
    duration: '2 Nights / 3 Days',
    nights: 2,
    rating: 4.8,
    reviews: 156,
    badge: 'From Bengaluru',
    imageKey: 'chikmagalur',
    route: 'Bengaluru · Belur · Halebidu · Mullayanagiri · Hebbe Falls',
    summary:
      'Escape Bengaluru to Karnataka’s highest peak, misty coffee estates, jeep rides to tucked-away Hebbe Falls, and intricate 12th-century Hoysala stone temples at Belur & Halebidu.',
    highlights: [
      'Mullayanagiri peak sunrise & Baba Budangiri cloud ridge',
      'Estate coffee plantation walk & fresh filter roast tasting',
      'UNESCO Hoysala temple carvings at Belur & Halebidu',
      'Private bonfire cottage stay amidst Western Ghats mist',
    ],
    startCity: "Bengaluru",
    startMode: "Private AC Cab",
    startNote: "Doorstep pickup from Bengaluru (4.5 hr Hassan highway drive)",
    itinerary: [
      { day: 1, title: 'Bengaluru → Belur & Estate Check-in', activities: ['Pickup from Bengaluru, breakfast on Hassan highway.', 'Visit sculptural Hoysala temples at Belur & Halebidu.', 'Check in to coffee homestay/resort with evening bonfire.'] },
      { day: 2, title: 'Mullayanagiri, Baba Budangiri & Falls', activities: ['Early drive to Mullayanagiri — Karnataka’s highest peak.', 'Proceed along panoramic Baba Budangiri ridge & Jhari/Hebbe Falls.', 'Afternoon aromatic coffee bean walk.'] },
      { day: 3, title: 'Hirekolale Lake & Return', activities: ['Quiet morning viewpoint at Hirekolale Lake.', 'Return drive to Bengaluru arriving before dinner.'] },
    ],
    inclusions: ['2 nights plantation resort stay', 'Daily breakfast', 'Private AC vehicle from Bengaluru', 'Evening bonfire'],
    exclusions: ['4x4 jeep charge for falls', 'Lunches & dinners'],
  },

  // ========================
  // 13. WAYANAD (FROM BANGALORE!)
  // ========================
  {
    id: 'wayanad-from-bangalore',
    title: 'Wayanad Rainforest, Caves & Dam Escape',
    destinationId: 'kerala',
    region: 'South India',
    category: 'Nature',
    duration: '2 Nights / 3 Days',
    nights: 2,
    rating: 4.8,
    reviews: 141,
    badge: 'From Bengaluru',
    imageKey: 'wayanad',
    route: 'Bengaluru · Wayanad · Banasura Dam · Edakkal Caves',
    summary:
      'Cross misty forest highways into Kerala’s wild northern plateau — trek to prehistoric Edakkal cave carvings, kayak across Banasura Sagar Dam, and unwind in bamboo canopy stays.',
    highlights: [
      'Banasura Sagar Dam (India’s largest earthen dam) & boating',
      'Prehistoric Edakkal Caves hilltop climb & valley vista',
      'Pookode Lake, Lakkidi Viewpoint & Soochipara Waterfalls',
      'Lush rainforest resort stay in Kalpetta / Vythiri',
    ],
    startCity: "Bengaluru",
    startMode: "Private AC Cab",
    startNote: "Doorstep pickup from Bengaluru (6 hr forest drive via Mysuru & Gundlupet)",
    itinerary: [
      { day: 1, title: 'Bengaluru → Wayanad Rainforest', activities: ['Early drive through Bandipur forest check-in.', 'Evening boating at misty Pookode Lake & sunset at Lakkidi Viewpoint.'] },
      { day: 2, title: 'Edakkal Caves & Banasura Sagar Dam', activities: ['Morning guided climb to ancient rock carvings at Edakkal Caves.', 'Afternoon visit to dramatic Banasura Sagar Dam with speedboat/zipline options.', 'Spice & banana-chip market stop.'] },
      { day: 3, title: 'Soochipara Falls & Return', activities: ['Morning trek to three-tiered Soochipara Waterfalls.', 'Return drive to Bengaluru/Kochi.'] },
    ],
    inclusions: ['2 nights forest resort stay', 'Daily breakfast', 'Private AC vehicle & tolls'],
    exclusions: ['Entry & boating tickets', 'Personal meals & zipline fees'],
  },

  // ========================
  // 14. GOKARNA (FROM BANGALORE!)
  // ========================
  {
    id: 'gokarna-beach-from-bangalore',
    title: 'Gokarna Beach Trek & Temple Weekend',
    destinationId: 'goa',
    region: 'South India',
    category: 'Beach',
    duration: '2 Nights / 3 Days',
    nights: 2,
    rating: 4.8,
    reviews: 163,
    badge: 'From Bengaluru',
    imageKey: 'gokarna',
    route: 'Bengaluru · Gokarna · Om Beach · Mirjan Fort',
    summary:
      'Laid-back cliffs, calm crescent beaches, ancient coastal temple lanes, and mossy laterite ramparts of Mirjan Fort — the relaxed sister to Goa.',
    highlights: [
      'Scenic headland hike linking Kudle, Om, Half Moon & Paradise beaches',
      'Mahabaleshwar Temple morning darshan in Gokarna town',
      'Moss-covered Mirjan Fort & Honnavar mangrove boardwalk',
      'Sunset cliff cafés overlooking Om Beach',
    ],
    startCity: "Bengaluru",
    startMode: "Overnight Volvo / AC Cab",
    startNote: "Departs from Bengaluru via overnight AC sleeper coach or private cab",
    itinerary: [
      { day: 1, title: 'Arrive Gokarna & Om Beach Sunset', activities: ['Check into beachside cottage.', 'Afternoon visit to Mahabaleshwar Temple & sunset coffee above Kudle/Om Beach.'] },
      { day: 2, title: 'Coastal Headland Trek & Mirjan Fort', activities: ['Morning scenic cliff trek across Om, Half Moon & Paradise beaches with boat return option.', 'Afternoon visit to lush green Mirjan Fort & Honnavar mangrove backwater boat.'] },
      { day: 3, title: 'Leisure Beach Morning & Return', activities: ['Morning dip in Arabian Sea, brunch, and evening return departure.'] },
    ],
    inclusions: ['2 nights beachside AC stay', 'Daily breakfast', 'Local cab sightseeing', 'Guided beach trail'],
    exclusions: ['Watersports & ferry rides', 'Personal meals'],
  },

  // ========================
  // 15. RISHIKESH & HARIDWAR
  // ========================
  {
    id: 'rishikesh-haridwar-retreat',
    title: 'Rishikesh & Haridwar Ganga Adventure Retreat',
    destinationId: 'rishikesh',
    region: 'North India',
    category: 'Adventure',
    duration: '3 Nights / 4 Days',
    nights: 3,
    rating: 4.9,
    reviews: 229,
    badge: 'Adventure + Peace',
    imageKey: 'rishikesh',
    route: 'Haridwar · Har Ki Pauri · Rishikesh · Shivpuri',
    summary:
      'Pair the sacred floating marigold lamps of Har Ki Pauri with exhilarating white-water rafting on the emerald Himalayan Ganga, forest waterfalls, and serene Tapovan yoga cafés.',
    highlights: [
      'Har Ki Pauri evening Ganga Aarti in Haridwar',
      '12–16 km guided river rafting from Shivpuri to NIM Beach',
      'Parmarth Niketan Aarti, Beatles Ashram & Neer Garh Waterfall',
      'Optional bungee jumping or sunrise yoga class',
    ],
    startCity: "Delhi NCR",
    startMode: "Private AC Cab / Train",
    startNote: "Starts from Delhi NCR (4.5 hr expressway drive or Vande Bharat train)",
    itinerary: [
      { day: 1, title: 'Haridwar Arrival & Har Ki Pauri Aarti', activities: ['Pickup from Dehradun/Haridwar.', 'Visit Mansa Devi Temple by ropeway & witness luminous evening Har Ki Pauri Ganga Aarti.'] },
      { day: 2, title: 'Drive to Rishikesh & Beatles Ashram', activities: ['Short drive to Rishikesh; check into riverside hotel/luxury camp.', 'Explore Ram Jhula, art-filled Beatles Ashram & sunset Parmarth Niketan Aarti.'] },
      { day: 3, title: 'White-Water Rafting & Café Evening', activities: ['Morning guided rafting adventure from Shivpuri through gentle floats and Class III rapids.', 'Afternoon hike to Neer Garh Waterfall & chill at Tapovan river-view cafés.'] },
      { day: 4, title: 'Sunrise Yoga & Departure', activities: ['Optional dawn riverside yoga & breathwork.', 'Breakfast & drop to Dehradun Airport / Haridwar Station.'] },
    ],
    inclusions: ['3 nights riverside stay', 'Daily breakfast', 'Private AC cab transfers', 'Certified river rafting trip with gear'],
    exclusions: ['Airfare/trains', 'Bungee/giant swing fees', 'Lunches & dinners'],
  },

  // ========================
  // 16. ROYAL RAJASTHAN
  // ========================
  {
    id: 'royal-rajasthan-jaipur-jodhpur-udaipur',
    title: 'Royal Rajasthan: Jaipur, Jodhpur & Udaipur',
    destinationId: 'jaipur',
    region: 'West India',
    category: 'Heritage',
    duration: '6 Nights / 7 Days',
    nights: 6,
    rating: 4.9,
    reviews: 286,
    badge: 'Luxury Heritage',
    imageKey: 'jaipur',
    route: 'Jaipur · Jodhpur · Ranakpur · Udaipur',
    summary:
      'Step into India’s regal heartland — pink sandstone palaces in Jaipur, the towering Blue City ramparts of Mehrangarh in Jodhpur, and sunset boat rides across Lake Pichola in Udaipur.',
    highlights: [
      'Amber Fort, Hawa Mahal, City Palace & Nahargarh sunset in Jaipur',
      'Colossal Mehrangarh Fort & vibrant Clock Tower market in Jodhpur',
      'Hand-carved marble Ranakpur Jain Temples en route to Udaipur',
      'Sunset boat cruise on Lake Pichola overlooking City Palace',
    ],
    startCity: "Jaipur",
    startMode: "Private AC Vehicle",
    startNote: "Starts at Jaipur Airport/Station (JAI) and concludes at Udaipur (UDR)",
    itinerary: [
      { day: 1, title: 'Arrive Jaipur & Chokhi Dhani / Markets', activities: ['Airport pickup & heritage haveli check-in.', 'Evening stroll around Patrika Gate & Hawa Mahal illuminated facade.'] },
      { day: 2, title: 'Pink City Forts & Palaces', activities: ['Amber Fort, Jal Mahal, City Palace, Jantar Mantar & sunset at Nahargarh Fort.'] },
      { day: 3, title: 'Jaipur → Jodhpur (Blue City)', activities: ['Scenic drive across Aravalli plains to Jodhpur.', 'Evening blue-lane heritage walk & Clock Tower spice market.'] },
      { day: 4, title: 'Mehrangarh Fort & Jaswant Thada', activities: ['Morning guided tour of mighty Mehrangarh Fort & marble Jaswant Thada.', 'Optional desert jeep evening or Umaid Bhawan view.'] },
      { day: 5, title: 'Jodhpur → Ranakpur → Udaipur', activities: ['Drive south through dramatic forested hills visiting 1,444-pillar marble Ranakpur Jain Temple.', 'Evening arrival at romantic lakeside Udaipur.'] },
      { day: 6, title: 'Udaipur City Palace & Lake Pichola', activities: ['Explore Udaipur City Palace, Jagdish Temple & Saheliyon Ki Bari.', 'Golden-hour boat cruise on Lake Pichola & folk dance at Bagore Ki Haveli.'] },
      { day: 7, title: 'Departure from Udaipur', activities: ['Leisure lakefront breakfast & transfer to Udaipur Airport/Station.'] },
    ],
    inclusions: ['6 nights heritage 4★ hotels', 'Daily breakfast', 'Private AC vehicle all 7 days', 'Lake Pichola boat cruise', 'Local historians'],
    exclusions: ['Airfare/train tickets', 'Monument entry tickets', 'Lunches & dinners'],
  },

  // ========================
  // 17. GOA
  // ========================
  {
    id: 'goa-coastal-heritage-escape',
    title: 'Goa Coastal Escape: Heritage & Secret Coves',
    destinationId: 'goa',
    region: 'West India',
    category: 'Beach',
    duration: '3 Nights / 4 Days',
    nights: 3,
    rating: 4.8,
    reviews: 342,
    badge: 'Beach Classic',
    imageKey: 'goa',
    route: 'Panaji Fontainhas · Old Goa · North Forts · South Beaches',
    summary:
      'Experience the best of both Goas — pastel Portuguese lanes and bustling cafés up north paired with tranquil turquoise crescent bays and spice plantations in the south.',
    highlights: [
      'Guided walking tour of Fontainhas Latin Quarter & Old Goa churches',
      'Aguada & Chapora sunset forts with Vagator beach cafés',
      'Quiet South Goa Palolem / Cola Beach day excursion',
      'Mandovi river sunset cruise with Goan folk music',
    ],
    startCity: "Goa",
    startMode: "Airport / Station Pickup",
    startNote: "Starts & ends at Goa Airport (GOI / GOX) or Madgaon / Thivim Station",
    itinerary: [
      { day: 1, title: 'Arrive Goa & Mandovi Sunset Cruise', activities: ['Airport/station pickup & check-in to boutique beach resort.', 'Evening sunset cruise along River Mandovi & vibrant Panaji waterfront dinner.'] },
      { day: 2, title: 'North Goa Forts & Beach Cafés', activities: ['Morning visit to Fort Aguada, Sinquerim Beach, and Anjuna flea lanes.', 'Sunset views at Chapora Fort & relaxing dinner at Vagator.'] },
      { day: 3, title: 'Old Goa, Fontainhas & South Goa', activities: ['Explore Basilica of Bom Jesus, colorful Fontainhas heritage alleyways.', 'Drive south to unwind at serene Palolem/Agonda crescent beaches & optional kayaking.'] },
      { day: 4, title: 'Goan Brunch & Departure', activities: ['Leisure pool morning, cashew/spice souvenir stop & drop to GOI/GOX airport.'] },
    ],
    inclusions: ['3 nights boutique resort stay', 'Daily breakfast', 'Private AC vehicle & airport transfers', 'Mandovi sunset cruise'],
    exclusions: ['Airfare/trains', 'Watersports & nightlife cover charges', 'Lunches & dinners'],
  },

  // ========================
  // 18. LEH-LADAKH
  // ========================
  {
    id: 'leh-ladakh-pangong-nubra',
    title: 'Leh-Ladakh: Nubra Valley & Pangong Tso',
    destinationId: 'ladakh',
    region: 'North India',
    category: 'Adventure',
    duration: '6 Nights / 7 Days',
    nights: 6,
    rating: 4.9,
    reviews: 194,
    badge: 'Bucket List',
    imageKey: 'ladakh',
    route: 'Leh · Sham Valley · Khardung La · Nubra · Pangong Tso',
    summary:
      'Cross dramatic snow-lined Himalayan passes into cold desert sand dunes, whitewashed cliff monasteries, and the mesmerizing cobalt-turquoise mirrors of Pangong Lake.',
    highlights: [
      'Inner-line permits & oxygen-equipped SUV across high passes',
      'Khardung La Pass & Hunder double-humped camel dunes in Nubra',
      'Overnight star-gazing camp beside Pangong Tso Lake',
      'Thiksey, Hemis & Diskit Buddhist monasteries',
    ],
    startCity: "Leh",
    startMode: "Private SUV (Oxygen Kit)",
    startNote: "Starts & ends at Leh Kushok Bakula Airport (IXL)",
    itinerary: [
      { day: 1, title: 'Arrive Leh & Acclimatization Rest', activities: ['Pickup from Leh Airport & warm welcome tea.', 'Complete rest for acclimatization; gentle evening Shanti Stupa & Leh Market walk.'] },
      { day: 2, title: 'Sham Valley & Sangam', activities: ['Magnetic Hill, Gurudwara Pathar Sahib, Indus-Zanskar Sangam confluence & Hall of Fame.'] },
      { day: 3, title: 'Leh → Khardung La → Nubra Valley', activities: ['Cross Khardung La Pass into dramatic Nubra Valley.', 'Visit towering Diskit Monastery & sunset at Hunder silver sand dunes.'] },
      { day: 4, title: 'Nubra → Shyok → Pangong Tso', activities: ['Scenic river valley drive straight to high-altitude Pangong Tso.', 'Witness changing blues of the lake at sunset; overnight lakeside cottage/camp.'] },
      { day: 5, title: 'Pangong Sunrise → Chang La → Leh', activities: ['Magical sunrise over crystal lake reflections.', 'Return drive over Chang La Pass stopping at Thiksey & Shey monasteries.'] },
      { day: 6, title: 'Hemis Monastery & Leh Leisure', activities: ['Explore Hemis Monastery & Rancho School.', 'Souvenir shopping for pashmina and apricot preserves.'] },
      { day: 7, title: 'Departure from Leh', activities: ['Transfer to Leh Airport for morning flight home.'] },
    ],
    inclusions: ['6 nights boutique hotels & Pangong camp', 'Daily breakfast & dinner', 'Private SUV (Innova/Xylo) with oxygen cylinder', 'All inner-line permits'],
    exclusions: ['Airfare to Leh', 'Camel/ATV ride fees', 'Lunches'],
  },

  // ========================
  // 19. SHIMLA & MANALI
  // ========================
  {
    id: 'shimla-manali-himalayan-escape',
    title: 'Shimla, Kullu & Manali Himalayan Escape',
    destinationId: 'manali',
    region: 'North India',
    category: 'Hills',
    duration: '5 Nights / 6 Days',
    nights: 5,
    rating: 4.8,
    reviews: 268,
    badge: 'Family Favorite',
    imageKey: 'manali',
    route: 'Chandigarh/Delhi · Shimla · Kullu · Manali · Solang Valley',
    summary:
      'Breathe pine-scented mountain air along Shimla’s colonial Ridge, pass apple orchards through Kullu Valley, and marvel at snow walls through Atal Tunnel and Solang Valley.',
    highlights: [
      'Shimla’s Ridge, Christ Church, Mall Road & Kufri viewpoints',
      'Atal Tunnel drive toward Sissu waterfall & Solang Valley snow zone',
      'Hadimba cedar pagoda, Vashisht springs & Old Manali cafés',
      'Dedicated private AC cab throughout Himachal mountain roads',
    ],
    startCity: "Delhi NCR",
    startMode: "Private AC Cab / Volvo",
    startNote: "Starts from Delhi NCR via private AC vehicle or overnight Volvo coach",
    itinerary: [
      { day: 1, title: 'Arrive Chandigarh/Delhi → Shimla', activities: ['Scenic climb to Shimla; check-in & evening stroll along The Ridge & Mall Road.'] },
      { day: 2, title: 'Kufri & Jakhoo Temple', activities: ['Morning drive to Kufri snow/pine viewpoints & Mahasu Peak.', 'Afternoon Jakhoo Temple views & cozy café evening.'] },
      { day: 3, title: 'Shimla → Kullu Valley → Manali', activities: ['Full scenic valley drive past Pandoh Dam & Kullu shawl looms to Manali.'] },
      { day: 4, title: 'Solang Valley & Atal Tunnel Excursion', activities: ['Head to Solang Valley for cable car/snow views and cross engineering marvel Atal Tunnel into Sissu/Lahaul.'] },
      { day: 5, title: 'Manali Local & Old Manali Cafés', activities: ['Visit ancient cedarwood Hadimba Devi Temple, Vashisht Hot Springs, Tibetan Monastery & boutique Old Manali lanes.'] },
      { day: 6, title: 'Departure Drive', activities: ['Morning mountain breakfast & scenic drop back to Chandigarh/Delhi.'] },
    ],
    inclusions: ['5 nights mountain-view hotels', 'Daily breakfast & dinner', 'Private AC cab for hill sightseeing', 'Tolls & driver allowance'],
    exclusions: ['Airfare/trains', 'Ropeway, paragliding & snow gear rentals', 'Lunches'],
  },

  // ========================
  // 20. MADURAI, RAMESWARAM & KANYAKUMARI
  // ========================
  {
    id: 'tamil-nadu-temple-corridor',
    title: 'Madurai, Rameswaram & Kanyakumari Yatra',
    destinationId: 'south-temple',
    region: 'South India',
    category: 'Spiritual',
    duration: '4 Nights / 5 Days',
    nights: 4,
    rating: 4.9,
    reviews: 187,
    badge: 'Sacred South',
    imageKey: 'madurai',
    route: 'Madurai · Rameswaram · Dhanushkodi · Kanyakumari',
    summary:
      'Marvel at the vibrant towering gopurams of Meenakshi Amman Temple, cross Pamban sea bridge to Rameswaram Jyotirlinga, and watch sunrise over three oceans in Kanyakumari.',
    highlights: [
      'Guided darshan at Meenakshi Amman Temple & Thirumalai Nayakkar Palace',
      'Ramanathaswamy Temple 1,000-pillar corridor & sacred Agni Theertham',
      'Dhanushkodi coastal strip where two seas meet',
      'Ferry to Vivekananda Rock Memorial & ocean sunrise in Kanyakumari',
    ],
    startCity: "Madurai",
    startMode: "Private AC Vehicle",
    startNote: "Starts at Madurai Airport/Station (IXM) and concludes at Kanyakumari / Trivandrum",
    itinerary: [
      { day: 1, title: 'Arrive Madurai & Meenakshi Evening', activities: ['Pickup in Madurai; check-in.', 'Evening visit to glowing Meenakshi Amman Temple & refreshing local Jigarthanda.'] },
      { day: 2, title: 'Madurai → Pamban Bridge → Rameswaram', activities: ['Morning drive across iconic Pamban sea bridge to island town Rameswaram.', 'Visit APJ Abdul Kalam Memorial & evening Ramanathaswamy darshan.'] },
      { day: 3, title: 'Dhanushkodi & Drive to Kanyakumari', activities: ['Early sacred corridor ritual & scenic trip to Dhanushkodi tip.', 'Coastal drive south to Kanyakumari for ocean sunset views.'] },
      { day: 4, title: 'Kanyakumari Sunrise & Vivekananda Rock', activities: ['Watch iconic sunrise over the confluence of three seas.', 'Ferry ride to Vivekananda Rock Memorial, Thiruvalluvar Statue & Padmanabhapuram Palace option.'] },
      { day: 5, title: 'Departure', activities: ['Breakfast & transfer to Thiruvananthapuram Airport or Kanyakumari/Madurai Station.'] },
    ],
    inclusions: ['4 nights comfortable AC hotels', 'Daily breakfast', 'Private AC vehicle across Tamil Nadu', 'Local temple coordinator'],
    exclusions: ['Airfare/train tickets', 'Ferry & special darshan fees', 'Lunches & dinners'],
  },

  // ========================
  // 21. DARJEELING & SIKKIM
  // ========================
  {
    id: 'darjeeling-gangtok-sikkim',
    title: 'Darjeeling & Gangtok Eastern Himalayas',
    destinationId: 'darjeeling',
    region: 'East India',
    category: 'Hills',
    duration: '5 Nights / 6 Days',
    nights: 5,
    rating: 4.8,
    reviews: 162,
    badge: 'Himalayan Tea',
    imageKey: 'darjeeling',
    route: 'Bagdogra/NJP · Darjeeling · Gangtok · Tsomgo Lake',
    summary:
      'Wake to Kanchenjunga glowing blush-gold above Darjeeling tea gardens, ride the heritage toy train, and climb into Sikkim’s serene monasteries and glacial Tsomgo Lake.',
    highlights: [
      'Tiger Hill dawn sunrise over Mt. Kanchenjunga',
      'Happy Valley Tea Estate tasting & Darjeeling Toy Train joyride',
      'Glacial Tsomgo Lake & Baba Mandir high-altitude excursion',
      'Rumtek Monastery & peaceful car-free MG Marg promenade',
    ],
    startCity: "Bagdogra / NJP",
    startMode: "Private Mountain SUV",
    startNote: "Starts & ends at Bagdogra Airport (IXB) or New Jalpaiguri (NJP) Station",
    itinerary: [
      { day: 1, title: 'Arrive Bagdogra/NJP → Darjeeling', activities: ['Scenic 3-hour hill climb past misty valleys and pine slopes.', 'Evening stroll along Darjeeling Mall & Chowrasta.'] },
      { day: 2, title: 'Tiger Hill Sunrise & Tea Estates', activities: ['Pre-dawn drive to Tiger Hill for golden Kanchenjunga peak views.', 'Batasia Loop, Ghoom Monastery, Happy Valley Tea Estate tasting & optional Toy Train joyride.'] },
      { day: 3, title: 'Darjeeling → Gangtok', activities: ['Scenic drive across Teesta river valley into Sikkim’s clean capital Gangtok.', 'Evening walk along pedestrian MG Marg.'] },
      { day: 4, title: 'Tsomgo Glacial Lake & Baba Mandir', activities: ['High-altitude mountain excursion to stunning emerald Tsomgo Lake (12,313 ft) & Baba Mandir.'] },
      { day: 5, title: 'Gangtok Monasteries & Ropeway', activities: ['Rumtek Monastery, Namgyal Institute of Tibetology & panoramic Gangtok Ropeway.'] },
      { day: 6, title: 'Return to Bagdogra/NJP', activities: ['Morning mountain breakfast & scenic drop for onward flight/train.'] },
    ],
    inclusions: ['5 nights hill-view hotels', 'Daily breakfast', 'Private mountain SUV', 'Tsomgo Lake permit assistance'],
    exclusions: ['Airfare/train tickets', 'Toy train & ropeway tickets', 'Nathu La optional pass'],
  },

  // ========================
  // 22. PURI, KONARK & CHILIKA
  // ========================
  {
    id: 'puri-konark-chilika-odisha',
    title: 'Puri Jagannath, Konark & Chilika Lake Yatra',
    destinationId: 'puri',
    region: 'East India',
    category: 'Spiritual',
    duration: '3 Nights / 4 Days',
    nights: 3,
    rating: 4.9,
    reviews: 203,
    badge: 'Char Dham East',
    imageKey: 'puri',
    route: 'Bhubaneswar · Puri · Konark Sun Temple · Chilika Lake',
    summary:
      'Combine sacred Char Dham blessings at Shri Jagannath Temple with the golden Bay of Bengal shoreline, the UNESCO stone chariot of Konark, and Irrawaddy dolphin spotting on Chilika Lake.',
    highlights: [
      'Guided morning darshan at Shri Jagannath Temple & Mahaprasad experience',
      'Sunrise stroll along Puri’s Blue Flag Golden Beach',
      'Scenic Marine Drive to UNESCO Konark Sun Temple & Chandrabhaga Beach',
      'Boat safari on Chilika Lake (Satapada) spotting Irrawaddy dolphins',
      'Stop at Raghurajpur Pattachitra crafts village & Dhauli Shanti Stupa',
    ],
    startCity: "Bhubaneswar",
    startMode: "Private AC Cab",
    startNote: "Starts at Bhubaneswar Airport (BBI) or Puri Railway Station",
    itinerary: [
      {
        day: 1,
        title: 'Arrive Bhubaneswar → Puri Golden Beach',
        activities: [
          'Pickup from Bhubaneswar Airport (BBI) or Puri Railway Station.',
          'Optional en-route visit to serene Dhauli Shanti Stupa and ancient Lingaraj Temple (exterior/darshan).',
          'Check into your beachside AC hotel in Puri; enjoy a breezy sunset walk on Golden Beach & famous Puri Khaja.',
        ],
      },
      {
        day: 2,
        title: 'Shri Jagannath Darshan & Konark Sun Temple',
        activities: [
          'Early morning assisted darshan at Shri Jagannath Temple (traditional modest attire advised).',
          'Return for breakfast; optional visit to Gundicha Temple and Sakshi Gopal shrine.',
          'Afternoon drive along the scenic Puri–Konark Marine Drive to explore UNESCO Konark Sun Temple, Chandrabhaga Beach, and the artisan lanes of Raghurajpur Pattachitra Village.',
        ],
      },
      {
        day: 3,
        title: 'Chilika Lake (Satapada) Dolphin Safari',
        activities: [
          'Morning scenic drive to Satapada on Asia’s largest brackish lagoon — Chilika Lake.',
          'Guided boat safari across tranquil waters to spot rare Irrawaddy dolphins, Sea Mouth island, and migratory birds (winter).',
          'Evening free to shop Odisha handloom (Sambalpuri sarees, silver filigree) and savor Chenna Poda.',
        ],
      },
      {
        day: 4,
        title: 'Sunrise Beach Leisure & Departure',
        activities: [
          'Quiet morning walk along the shoreline with local sand art views.',
          'Breakfast, check out, and private transfer to Puri Station or Bhubaneswar Airport (BBI).',
        ],
      },
    ],
    inclusions: ['3 nights beachside AC hotel stay', 'Daily breakfast', 'Private AC cab & airport/station transfers', 'Chilika Lake boat ride', 'Konark & local heritage guide'],
    exclusions: ['Airfare/train tickets', 'Monument camera/entry fees', 'Temple special offerings & meals not listed'],
  },
];

export const TOUR_CATEGORIES = ['All', 'Spiritual', 'Heritage', 'Hills', 'Nature', 'Beach', 'Adventure'];

export function getTourPrice(tour, pricingMap = {}) {
  const raw = pricingMap?.[tour.id];
  return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? raw : null;
}

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}
