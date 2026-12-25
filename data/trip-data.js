/**
 * ISTANBUL: THREE DAYS, TWO CONTINENTS (+ MONDAY TRAVEL DAY)
 * Updated Dec 25, 2026:
 * - Fri (Tonight, 3–4 PM start): Spice Bazaar, Blue Mosque (outside), Taksim & İstiklal, Beyoğlu dinner
 * - Sat: Kadıköy, Moda, Maiden's Tower, Short Bosphorus Cruise & Evening (18+ nightlife or live-music dinner)
 * - Sun: Basilica Cistern ("the underground"), Balat, Pierre Loti cable car, Galata exterior, F2 Tünel & Galataport
 * - Mon: Travel Day only (no activities)
 * - Zero interior mosque or church visits.
 */

export const TRIP_META = {
  title: "Istanbul: Three Days, Two Continents",
  shortTitle: "Istanbul Family Trip",
  datesLabel: "Dec 25–28, 2026 · 3 Sightseeing Days + Mon Travel",
  timezone: "Europe/Istanbul",
  travelersCount: 7,
  travelersSummary: "7 travelers · 3 generations (3 adult siblings, 2 grandparents mid-70s, kids 9 & 16)",
  dailyCapUsd: 400,
  sightseeingDaysCount: 3,
  threeDayCapUsd: 1200,
  planningFx: {
    tryPerUsd: 51.45,
    usdPerEur: 1.068,
    note: "Planning assumptions (approx. ₺51.45/USD, $1.068/EUR) — not a live FX feed; verify before purchasing."
  },
  linksVerifiedDate: "Dec 25, 2026",
  sunsetApprox: "5:40 PM",
  completedLandmarks: [
    { id: "done-hagia-sophia", name: "Hagia Sophia", note: "Already visited" },
    { id: "done-blue-mosque", name: "Blue Mosque (interior)", note: "Already visited — exterior walk tonight!" },
    { id: "done-grand-bazaar", name: "Grand Bazaar", note: "Already visited (incl. bargaining & shopping)" },
    { id: "done-dolmabahce", name: "Dolmabahçe Palace", note: "Already visited" }
  ]
};

export const WEATHER_SNAPSHOT = {
  retrievedLabel: "Planning snapshot (Dec 23–25 outlook)",
  caveat: "Planning forecast — tap Refresh for live Istanbul weather when online.",
  days: {
    "2026-12-25": { high: 11, low: 8, rainPct: 25, summary: "Cool, eve rain risk", implication: "Starting 3–4 PM: Spice Bazaar is covered, bring rain jackets for İstiklal & dinner" },
    "2026-12-26": { high: 10, low: 7, rainPct: 63, summary: "Likely rain", implication: "Kadıköy & Bosphorus day: use warm indoor ferry cabins & cozy Kadıköy cafés between showers" },
    "2026-12-27": { high: 9, low: 6, rainPct: 25, summary: "Cool & mostly dry", implication: "Great day for Basilica Cistern ('the underground'), Balat, Pierre Loti cable car & Galataport!" },
    "2026-12-28": { high: 10, low: 6, rainPct: 30, summary: "Cool & overcast", implication: "Travel Day only — no activities scheduled; allow 3.5–4 hrs for IST/SAW airport traffic" }
  }
};

export const LIVE_MUSIC_DINNERS = [
  {
    id: "galata-meyhanesi",
    badge: "PERFECT TONIGHT (FRI) · STEPS FROM İSTİKLAL!",
    bestNight: "Right at the end of tonight's Taksim → İstiklal walk!",
    name: "Galata Meyhanesi (Since 1992)",
    area: "Asmalımescit, Beyoğlu (right off lower İstiklal / Tünel)",
    vibe: "Classic, refined Istanbul meyhane famous for UNPLUGGED acoustic live fasıl (no harsh speakers!) with traditional Turkish mezes. Warm, safe, authentic atmosphere ideal for grandparents, siblings & kids.",
    familyTip: "Call NOW for a 7:30 PM early table for 7 (Friday is peak live fasıl night! Confirm 9-year-old welcome & child menu options).",
    phone: "+90 532 585 56 84",
    tel: "+905325855684",
    url: "https://www.beyoglugalatameyhanesi.com",
    linkLabel: "beyoglugalatameyhanesi.com",
    mapPinId: "galata-meyhanesi"
  },
  {
    id: "ziyade-fasil",
    badge: "BEST HIGH-ENERGY CELEBRATION · SATURDAY KADIKÖY",
    bestNight: "Ideal Saturday evening if doing live-music dinner on the Asian Side!",
    name: "Ziyade Fasıl (Kozyatağı, Kadıköy)",
    area: "Hilton Kozyatağı area · Sahrayıcedit, Kadıköy",
    vibe: "Structured, joyful Turkish dinner-show with a 7-piece live fasıl ensemble, sing-alongs & traditional dance (like Zeybek) inside a spacious modern hotel setting — super smooth for 3 generations!",
    familyTip: "Reserve 7:30 PM & request a table slightly back from the speakers for grandparents + the 9-year-old. Confirm set-menu & child pricing.",
    phone: "+90 533 293 58 83",
    tel: "+905332935883",
    url: null,
    mapPinId: "ziyade-fasil"
  },
  {
    id: "saki-balik",
    badge: "CALMEST SEASIDE SEAFOOD · SATURDAY KADIKÖY",
    bestNight: "Relaxed Saturday seaside feast on the Asian Side!",
    name: "Saki Balık (Caddebostan)",
    area: "Caddebostan İskele Sokak, Kadıköy Coast",
    vibe: "Family-run neighborhood seafood & Aegean meze restaurant with calmer nightly live fasıl along the Kadıköy coast — civilized, warm & comfortable for grandparents and kids.",
    familyTip: "Great choice if the family prefers fresh fish & gentler table music over a loud party vibe. Reserve for 7:00–7:30 PM.",
    phone: "+90 216 386 11 77",
    tel: "+902163861177",
    url: null,
    mapPinId: "saki-balik"
  },
  {
    id: "giritli",
    badge: "HISTORIC OTTOMAN HOUSE · OLD CITY",
    bestNight: "Convenient near Sultanahmet / Old City (confirm winter music nights)",
    name: "Giritli Restaurant (Cankurtaran, Fatih)",
    area: "Cankurtaran, Sultanahmet / Old City",
    vibe: "Beloved Cretan & Aegean meze feast in a restored 19th-century wooden Ottoman mansion with cheerful live traditional music & sing-along warmth.",
    familyTip: "Call ahead to confirm indoor winter live-music schedule and child menu options.",
    phone: "+90 212 458 22 70",
    tel: "+902124582270",
    url: null,
    mapPinId: "giritli"
  }
];

export const DAYS = [
  {
    id: "fri",
    date: "2026-12-25",
    shortLabel: "Fri 25",
    fullDate: "Friday, December 25 (Day 1 · Starting 3–4 PM)",
    dayNumber: 1,
    isTravelDay: false,
    theme: "Spice Bazaar, Old City Lights, İstiklal & Beyoğlu Dinner",
    subtitle: "Starting 3–4 PM: covered Spice Bazaar, Blue Mosque exterior at dusk, Taksim & İstiklal red tram downhill — ending with dinner right in Beyoğlu!",
    startTime: "3:15 PM",
    endTime: "~10:00 PM",
    budgetRangeLabel: "$45 (or $351 w/ Cistern)",
    workingBudgetLabel: "$45 transit (+ dinner excluded)",
    conservativeCeilingUsd: 360,
    color: "#0F4C5C",
    heroImage: "assets/day4-cistern.jpg",
    heroAlt: "Editorial illustration of Istanbul's crimson nostalgic T2 tram rolling down İstiklal Avenue beside Galata Tower above glowing Byzantine cistern arches.",
    keyAlert: {
      type: "info",
      title: "Tonight's Smooth Flow (3:15 PM Start) + Live-Music Dinner Tip",
      text: "Grab 2 anonymous Istanbulkarts first (covers all 7). Spice Bazaar stays open until ~7:00 PM, then take the T1 tram 2 stops to see the Blue Mosque lit up from outside around sunset (~5:40 PM), then ride up to Taksim so you stroll DOWNHILL along İstiklal to dinner! Tip: Friday is peak live fasıl night — Galata Meyhanesi is right at the bottom of İstiklal (call ahead now for 7:30 PM!)."
    },
    highlights: ["Egyptian Spice Bazaar", "Blue Mosque (Outside)", "Taksim & İstiklal T2 Tram", "Beyoğlu Live-Music Dinner"],
    schedule: [
      {
        id: "fri-bazaar",
        time: "15:15",
        displayTime: "3:15 PM",
        title: "Egyptian Spice Bazaar (Mısır Çarşısı) + Istanbulkarts",
        category: "highlight",
        duration: "1 hr",
        costNote: "Free admission (shopping extra)",
        summary: "Buy 2 anonymous Istanbulkarts (5-tap limit per card = covers all 7) on your way in, then dive into the fragrant covered Spice Bazaar — Turkish delight, teas, saffron, nuts, spices & sweets (totally distinct from the Grand Bazaar you already visited!).",
        mobility: "Flat covered hall (great rain shelter!); lively crowds, so agree on the main entrance as a quick meeting point.",
        mapPinId: "spice-bazaar"
      },
      {
        id: "fri-bluem-out",
        time: "16:25",
        displayTime: "4:25 PM",
        title: "Blue Mosque (Outside Only) & Sultanahmet Square",
        category: "sight",
        duration: "35 min",
        costNote: "Free (exterior views only)",
        summary: "Hop the T1 tram 2 quick stops from Eminönü to Sultanahmet to enjoy the iconic domes and six minarets of the Blue Mosque from the open square as twilight settles (~5:40 PM sunset) — no interior visit needed.",
        mobility: "Taking T1 tram skips the uphill walk from Eminönü! Flat open promenade with benches.",
        fallback: "BONUS PRO-TIP: Basilica Cistern ('the underground') is just 200m away and open until 6:30 PM — you can save it for Sunday 10:30 AM (our relaxed default) OR pop in right now at 4:45 PM if you want Sunday free for Topkapı or Rahmi M. Koç Museum!",
        mapPinId: "blue-mosque-outside",
        altMapPinId: "basilica-cistern"
      },
      {
        id: "fri-taksim",
        time: "17:15",
        displayTime: "5:15 PM",
        title: "Transfer Up to Taksim Square",
        category: "transit",
        duration: "25 min",
        costNote: "T1 tram + F1 funicular OR 2 taxis",
        summary: "Head to the upper end of İstiklal Avenue at Taksim Square so gravity works in your favor for a gentle downhill evening stroll.",
        mobility: "T1 tram → Kabataş → F1 funicular to Taksim (or 2 licensed taxis) avoids any uphill walking.",
        mapPinId: "taksim"
      },
      {
        id: "fri-istiklal",
        time: "17:45",
        displayTime: "5:45 PM",
        title: "İstiklal Avenue, Nostalgic Red Tram (T2) & Çiçek Pasajı",
        category: "experience",
        duration: "1.5 hrs",
        costNote: "Free stroll (T2 tram on Istanbulkart)",
        summary: "Walk or hop the crimson nostalgic T2 tram downhill past illuminated historic arcades, bookstores, roasted chestnut carts, baklava shops & ornate Çiçek Pasajı (Flower Passage).",
        mobility: "Flat/gentle downhill pedestrian avenue; build in a warm tea/salep break. Crowds pick up Friday evening — keep the group together.",
        mapPinId: "cicek-pasaji",
        altMapPinId: "taksim",
        officialLink: { label: "Metro İstanbul T2 Info", url: "https://www.metro.istanbul" }
      },
      {
        id: "fri-dinner",
        time: "19:30",
        displayTime: "7:30 PM",
        title: "Dinner in Beyoğlu / İstiklal (Live-Music Family Option!)",
        category: "music-dinner",
        isCritical: true,
        duration: "2–2.5 hrs",
        costNote: "Food excluded from $400 cap (confirm any cover)",
        summary: "End the walk right in Beyoğlu / Asmalımescit! Top live-music family pick right off lower İstiklal: Galata Meyhanesi (unplugged acoustic live fasıl since 1992 — no loud speakers!) — or pick any cozy meyhane/ocakbaşı along Nevizade/Asmalımescit and save your live-music dinner for Saturday in Kadıköy.",
        mobility: "Easy short walk from lower İstiklal; take 2 licensed taxis (or F2 Tünel + tram) back to accommodation after dinner.",
        bookingNote: "CALL AHEAD NOW: Friday tables for 7 fill quickly! Ask for a 7:30 PM family seating and confirm child menu / live-music start time.",
        mapPinId: "galata-meyhanesi"
      }
    ]
  },
  {
    id: "sat",
    date: "2026-12-26",
    shortLabel: "Sat 26",
    fullDate: "Saturday, December 26 (Day 2 · Kadıköy & Two Continents)",
    dayNumber: 2,
    isTravelDay: false,
    theme: "Kadıköy, Moda, Bosphorus Cruise & Evening Fun",
    subtitle: "Cross to Asia: Kadıköy market, Moda tram, Maiden's Tower viewpoint, Short Bosphorus Cruise — then 18+ adults nightlife (or Kadıköy live-music dinner!).",
    startTime: "10:00 AM",
    endTime: "5:30 PM family · evening choice",
    budgetRangeLabel: "$180 (with Babylon)",
    workingBudgetLabel: "$180 (plenty of room under $400!)",
    conservativeCeilingUsd: 290,
    color: "#C95D3E",
    heroImage: "assets/day1-kadikoy.jpg",
    heroAlt: "Editorial illustration of Kadıköy market stalls, the red nostalgic T3 Moda tram, Turkish tea glasses, and Maiden's Tower across the Bosphorus.",
    keyAlert: {
      type: "weather",
      title: "Rainy Forecast (63%) + 14:55 Üsküdar Boat Timing",
      text: "Saturday has a 63% rain chance — pack waterproof jackets & grippy shoes! Ferry cabins are heated and Kadıköy has tons of cozy indoor cafés & covered stalls. Critical timing: arrive 20–30 min early at Üsküdar pier for the 14:55 Şehir Hatları Short Bosphorus Tour (confirm ticket purchase at Üsküdar; fallback: Eminönü 14:40 or commuter ferry if weather cancels)."
    },
    highlights: ["Europe→Asia Ferry", "Kadıköy & Moda T3 Tram", "Short Bosphorus Cruise", "Adults Nightlife (18+)"],
    schedule: [
      {
        id: "sat-ferry",
        time: "10:00",
        displayTime: "10:00 AM",
        title: "Public Ferry: Europe → Kadıköy",
        category: "transit",
        duration: "~25 min",
        costNote: "Istanbulkart (~$8–11 total for 7)",
        summary: "Classic Europe-to-Asia ferry crossing from Eminönü, Karaköy, or Beşiktaş pier with skyline views and Turkish tea onboard.",
        mobility: "Easy seated ride — grab seats inside the warm sheltered cabin if raining!",
        mapPinId: "kadikoy-pier",
        officialLink: { label: "Şehir Hatları Timetables", url: "https://sehirhatlari.istanbul" }
      },
      {
        id: "sat-kadikoy",
        time: "10:30",
        displayTime: "10:30 AM",
        title: "Kadıköy Market (Çarşı)",
        category: "neighborhood",
        duration: "1.5 hrs",
        costNote: "Free (snacks/shopping extra)",
        summary: "Lively Asian-side food stalls, street art, independent boutiques, comic & vinyl stores, and great coffee/pastry stops. Let the 9yo and 16yo pick fun stops!",
        mobility: "Mostly flat streets with abundant warm indoor cafés for grandparents to rest if it showers.",
        mapPinId: "kadikoy-carsi"
      },
      {
        id: "sat-moda",
        time: "12:00",
        displayTime: "12:00 PM",
        title: "Moda Nostalgic Tram (T3) & Seaside Break",
        category: "experience",
        duration: "1 hr",
        costNote: "Istanbulkart fare",
        summary: "Ride the charming single-direction T3 nostalgic tram loop through Moda and enjoy a short scenic stretch of the seaside promenade (weather permitting).",
        mobility: "Keep grandparents' walk short & skip exposed seaside paths if raining — warm tea cafés are right along Moda Caddesi.",
        mapPinId: "moda-sahili",
        officialLink: { label: "Metro İstanbul T3 Info", url: "https://www.metro.istanbul" }
      },
      {
        id: "sat-lunch",
        time: "13:00",
        displayTime: "1:00 PM",
        title: "Seated Lunch in Kadıköy",
        category: "food",
        duration: "45–60 min",
        costNote: "Excluded from daily budget",
        summary: "Hearty Asian-side lunch (famous Çiya Sofrası area, kebabs, or home-style lokanta) before heading north to Üsküdar.",
        mobility: "Warm seated break; allow traffic buffer when leaving for Üsküdar!",
        mapPinId: "kadikoy-carsi"
      },
      {
        id: "sat-maiden",
        time: "14:05",
        displayTime: "2:05 PM",
        title: "Maiden's Tower Viewpoint (Salacak, Üsküdar)",
        category: "sight",
        duration: "25 min",
        costNote: "Free (shoreline view)",
        summary: "Quick scenic stop along Salacak Sahili for classic views of Kız Kulesi and the historic peninsula — no entry fee or boat ticket needed.",
        mobility: "Take 2 taxis or Marmaray from Kadıköy to Üsküdar. Keep this stop brief so you reach Üsküdar pier by 2:25–2:30 PM!",
        mapPinId: "salacak-sahili"
      },
      {
        id: "sat-cruise",
        time: "14:55",
        displayTime: "2:55 PM",
        title: "Şehir Hatları Short Bosphorus Tour",
        category: "highlight",
        isCritical: true,
        duration: "~2 hrs",
        costNote: "~$46 for 7 (₺340/foreign adult; kids 7–12 disc.)",
        summary: "Official municipal Short Bosphorus Tour (Kısa Boğaz Turu): Bosphorus bridges, Ottoman waterfront mansions, fortifications & both continents from seated comfort.",
        mobility: "Seated ride for all 3 generations! Sit inside the heated indoor cabin if rainy or windy.",
        bookingNote: "CRITICAL TIMING: Official schedule lists Eminönü 14:40, Üsküdar 14:55, Ortaköy 15:10. Arrive 20–30 min early to confirm Üsküdar ticket purchase & return pier.",
        fallback: "If Üsküdar boarding isn't permitted or weather cancels the sightseeing boat, catch the 14:40 Eminönü departure OR enjoy a regular commuter ferry crossing instead.",
        mapPinId: "uskudar-pier",
        altMapPinId: "eminonu-pier",
        officialLink: { label: "Şehir Hatları Official", url: "https://sehirhatlari.istanbul" }
      },
      {
        id: "sat-home",
        time: "17:30",
        displayTime: "5:30 PM",
        title: "Return to Accommodation, Rest & Settle Family",
        category: "rest",
        duration: "2 hrs",
        costNote: "Transit / taxi",
        summary: "Warm up, dry off, have a relaxed family dinner or takeout, and settle grandparents & kids before the adults head out (OR if you saved your Family Live-Music Dinner for tonight, Ziyade Fasıl & Saki Balık are right in Kadıköy!).",
        mobility: "Essential warm-up & recharge break!"
      },
      {
        id: "sat-party",
        time: "21:00",
        displayTime: "9:00 PM+",
        title: "Adults-Only Istanbul Party Night (18+)",
        category: "nightlife",
        isAdultOnly: true,
        duration: "Late night",
        costNote: "~$44 tickets (Babylon) + $30–60 drinks/taxi",
        summary: "Three adult siblings head out! Choose ONE option in the Nightlife Picker below (Babylon Radyo Eksen is our budget-predictable Saturday default).",
        mobility: "Adults only (18+). Only with agreed evening supervision for grandparents & kids. Use licensed taxis home."
      }
    ]
  },
  {
    id: "sun",
    date: "2026-12-27",
    shortLabel: "Sun 27",
    fullDate: "Sunday, December 27 (Day 3 · The Underground & Finale)",
    dayNumber: 3,
    isTravelDay: false,
    theme: "The Underground, Colorful Balat, Cable Car & Galataport",
    subtitle: "Late recovery start, Basilica Cistern ('the underground'!), colorful Balat streets, Pierre Loti cable car, Galata exterior, F2 Tünel & modern Galataport!",
    startTime: "10:30 AM",
    endTime: "~9:00 PM",
    budgetRangeLabel: "$340–390",
    workingBudgetLabel: "$361",
    conservativeCeilingUsd: 390,
    color: "#6C4A8E",
    heroImage: "assets/day3-balat.jpg",
    heroAlt: "Editorial illustration of colorful terraced Balat houses, a red cable car gliding up Pierre Loti hill over the Golden Horn, and warm twilight lanterns.",
    keyAlert: {
      type: "info",
      title: "10:30 AM Late Start + Buy Basilica Cistern Tickets at the Door",
      text: "Easy recovery morning after Saturday night! For Basilica Cistern ('the underground'), purchase standard daytime tickets directly at the official venue counter (skip expensive resellers). Walkways are damp/slippery — wear grippy shoes and ask staff at the door about step-free lift availability. (Optional: if you popped into the Cistern Friday afternoon instead, Sunday opens up for Topkapı Palace or Rahmi M. Koç Museum!)"
    },
    highlights: ["Basilica Cistern (Underground)", "Balat & Fener", "Pierre Loti Cable Car", "Galata Exterior & Galataport"],
    schedule: [
      {
        id: "sun-cistern",
        time: "10:30",
        displayTime: "10:30 AM",
        title: "Basilica Cistern — The Underground (Yerebatan Sarnıcı)",
        category: "highlight",
        isCritical: true,
        duration: "1 hr",
        costNote: "~$306 for 7 (₺2,250/person daytime foreign rate)",
        summary: "Istanbul's iconic 6th-century Byzantine underground water palace: 336 dramatically lit marble columns rising from shallow water and the mysterious upside-down Medusa heads!",
        mobility: "DAMP WALKWAYS: Grippy shoes essential! Do NOT assume lift/step-free access without confirming directly with entrance staff.",
        bookingNote: "UNCONFIRMED: Open daily (day session ~09:00–18:30). Buy standard individual tickets right at the official door counter (no standalone official web portal — avoid reseller markups!).",
        fallback: "Budget/accessibility fallback: Şerefiye (Theodosius) Cistern offers a projection-mapping underground light show (~₺900/person, ~$122 for 7; official tickets on Passo).",
        mapPinId: "basilica-cistern",
        altMapPinId: "serefiye-cistern",
        officialLink: { label: "Yerebatan Official Info", url: "https://yerebatan.com" }
      },
      {
        id: "sun-brunch",
        time: "11:45",
        displayTime: "11:45 AM",
        title: "Relaxed Turkish Brunch (Kahvaltı)",
        category: "food",
        duration: "1 hr 15 min",
        costNote: "Excluded from daily budget",
        summary: "Unrushed Sunday Turkish breakfast/brunch spread — great fuel before exploring the Golden Horn.",
        mobility: "Seated recovery meal."
      },
      {
        id: "sun-balat",
        time: "13:15",
        displayTime: "1:15 PM",
        title: "Balat & Fener Neighborhoods",
        category: "neighborhood",
        duration: "1.5 hrs",
        costNote: "Free (taxis/ferry on transit budget)",
        summary: "Wander colorful bay-window wooden houses, antique & vintage shops, street murals, and charming artisan cafés along Vodina Caddesi (zero church stops!).",
        mobility: "SPLIT-GROUP TIP: Balat's famous photo alleys are steep & cobbled! Grandparents can enjoy flat Vodina Caddesi & Golden Horn waterfront cafés while younger travelers climb uphill.",
        mapPinId: "balat"
      },
      {
        id: "sun-pierre-loti",
        time: "15:00",
        displayTime: "3:00 PM",
        title: "TF2 Pierre Loti Aerial Cable Car & Viewpoint",
        category: "experience",
        duration: "1 hr 15 min (conditional)",
        costNote: "Istanbulkart fare each direction",
        summary: "Head straight to the TF2 Eyüp Teleferik station (no mosque visit) and glide up by aerial gondola to panoramic Golden Horn tea terrace views!",
        mobility: "Skips the steep uphill climb, though station queues & short walks still apply.",
        fallback: "WIND/QUEUE FALLBACK: If high winds, rain, or long queues hit, skip the cable car and enjoy extra time at Balat cafés or head early to Galataport!",
        mapPinId: "eyup-teleferik",
        altMapPinId: "pierre-loti",
        officialLink: { label: "Metro İstanbul TF2 Status", url: "https://www.metro.istanbul" }
      },
      {
        id: "sun-galata-tunel",
        time: "16:30",
        displayTime: "4:30 PM",
        title: "Galata Tower (Exterior) → F2 Tünel Funicular → Galataport",
        category: "neighborhood",
        duration: "2 hrs",
        costNote: "Free (F2 funicular on Istanbulkart; skip $225 tower interior)",
        summary: "See medieval Galata Tower from the square, ride the historic 1875 F2 Tünel underground funicular down to Karaköy, and finish along sleek, illuminated Galataport Bosphorus waterfront!",
        mobility: "KNEE-SAVER: Grandparents can skip steep cobblestones around Galata Tower and go straight to upper Tünel Beyoğlu station → flat modern Galataport promenade! (Verify public access if cruise ships are docked.)",
        mapPinId: "galataport",
        altMapPinId: "galata-tower",
        officialLink: { label: "Metro İstanbul F2 Info", url: "https://www.metro.istanbul" }
      },
      {
        id: "sun-dinner",
        time: "19:00",
        displayTime: "7:00 PM",
        title: "Grand Finale Family Dinner (Karaköy / Galata / Old City)",
        category: "music-dinner",
        duration: "2 hrs",
        costNote: "Food excluded from $400 cap",
        summary: "Celebrate your final evening together! If you haven't had your live-music dinner yet, check Galata Meyhanesi (steps from Tünel) or Giritli (Old City) — confirm Sunday live-music hours when calling. Pack bags early tonight for Monday's Travel Day!",
        mobility: "Relaxed final dinner; head back at a comfortable hour before Monday's flight."
      }
    ]
  },
  {
    id: "mon",
    date: "2026-12-28",
    shortLabel: "Mon 28 ✈️",
    fullDate: "Monday, December 28 — Travel Day (No Activities)",
    dayNumber: 4,
    isTravelDay: true,
    theme: "Travel & Departure Day — No Sightseeing",
    subtitle: "Cleared for packing, hotel checkout, and a calm, unhurried airport transfer for all 7 travelers.",
    startTime: "Pack & Checkout",
    endTime: "Airport Departure",
    budgetRangeLabel: "$0 sightseeing",
    workingBudgetLabel: "Travel Day (excluded from 3-day cap)",
    conservativeCeilingUsd: 0,
    color: "#2E7D6F",
    heroImage: "assets/day5-ortakoy.jpg",
    heroAlt: "Editorial illustration of Istanbul's Bosphorus waterfront and suspension bridge in crisp winter morning mist with steaming Turkish tea glasses.",
    keyAlert: {
      type: "info",
      title: "Travel Day Only — Protect Your 3.5–4 Hour Airport Buffer",
      text: "No sightseeing activities are scheduled today. Tap 'Set Stay' at the top right to save your flight time & airport (IST vs SAW) so everyone sees the exact leave-by time on their phone. Book a spacious private transfer van (or 2 large taxis) the night before for 7 passengers + luggage!"
    },
    highlights: ["No Sightseeing", "Calm Checkout", "Van / 2 Taxis for 7 + Bags", "3.5–4 hr Airport Buffer"],
    schedule: [
      {
        id: "mon-pack",
        time: "09:00",
        displayTime: "Morning",
        title: "Unrushed Breakfast, Packing & Room Check",
        category: "rest",
        duration: "Flexible",
        costNote: "No sightseeing planned",
        summary: "Double-check all 7 passports, IDs, Turkish lira/cards, chargers, souvenirs (wrap spices/lokum safely!), and hotel safes.",
        mobility: "Easy, zero-stress morning for grandparents & kids."
      },
      {
        id: "mon-transfer",
        time: "12:00",
        displayTime: "Flight − 4 hrs",
        title: "Airport Transfer (IST or SAW) — 7 Travelers + Luggage",
        category: "transit",
        isCritical: true,
        duration: "60–90+ min in traffic",
        costNote: "Travel expense (outside sightseeing budget)",
        summary: "Confirm pickup vehicle size Sunday night (a standard taxi fits only 3–4 people with suitcases — book a licensed Vito/Sprinter airport van via your hotel or split into 2 large taxis). Allow generous buffer for Bosphorus bridge & highway traffic.",
        mobility: "Door-to-door van pickup keeps things effortless for grandparents. Request airline buggy/wheelchair assistance in advance if helpful — IST Airport gates involve long walks!"
      }
    ]
  }
];

export const NIGHTLIFE_OPTIONS = [
  {
    id: "babylon-sat",
    badge: "RECOMMENDED SATURDAY DEFAULT",
    day: "Saturday, Dec 26 · 21:00",
    targetDayId: "sat",
    name: "Babylon — Radyo Eksen New Year's Party",
    venue: "Babylon, Bomontiada, Silahşör Cad., Şişli",
    vibe: "Indie, alternative, rock, post-punk & Britpop in a buzzing converted historic brewery complex with surrounding dinner spots & bars.",
    priceSummary: "~₺750/person (~$44 for 3 before fees)",
    ticketsUsdFor3: 44,
    drinksAllowanceUsd: 45,
    ageRestriction: "18+",
    status: "unconfirmed",
    verified: true,
    bookingNote: "Confirm Dec 26 date, live ticket inventory (via babylon.com.tr / Biletix), fees & entry rules.",
    officialLink: { label: "Babylon Official Calendar", url: "https://www.babylon.com.tr/" },
    secondaryLink: { label: "Radyo Eksen", url: "https://radioeksen.com/" },
    mapPinId: "babylon"
  },
  {
    id: "360-istanbul",
    badge: "PREMIUM SATURDAY ALTERNATIVE",
    day: "Saturday, Dec 26 · 23:00–04:00",
    targetDayId: "sat",
    name: "360 Istanbul — Glamorous Rooftop & Nightclub",
    venue: "Mısır Apt., İstiklal Cad. No. 163/8, Beyoğlu",
    vibe: "Classic glamorous Istanbul rooftop views, DJs & dancing. Suggested flow: 19:30 Nevizade meyhane → 21:30 Asmalımescit → 22:30 rooftop drinks → 23:30+ dancing.",
    priceSummary: "Unconfirmed — set a strict spending ceiling first!",
    ticketsUsdFor3: 135,
    drinksAllowanceUsd: 60,
    priceUnconfirmed: true,
    ageRestriction: "18+ / Dress code",
    status: "unconfirmed",
    verified: true,
    bookingNote: "Reserve ahead & ask explicitly about cover charge, table minimum, dress code & any Dec 26 special event. Phone/WhatsApp: +90 212 251 10 42 / +90 533 691 0 360.",
    officialLink: { label: "360 Istanbul Reservations", url: "https://360istanbul.com/" },
    mapPinId: "360-istanbul"
  },
  {
    id: "dj-alican",
    badge: "UNVERIFIED ALTERNATIVE",
    day: "Saturday, Dec 26 · 21:00 (unverified)",
    targetDayId: "sat",
    name: "Underground Electronic / DJ Alican",
    venue: "Venue not established in brief — verify live listing first",
    vibe: "House & electronic music for a dance-focused club atmosphere.",
    priceSummary: "Cover charge & ticket availability unknown",
    ticketsUsdFor3: 60,
    drinksAllowanceUsd: 45,
    priceUnconfirmed: true,
    ageRestriction: "18+ (expected)",
    status: "unverified",
    verified: false,
    bookingNote: "Shown strictly as an unverified alternative (no map pin). Verify actual venue, tickets & entry rules before treating as bookable.",
    officialLink: null,
    mapPinId: null
  },
  {
    id: "babylon-fri",
    badge: "FRIDAY SUBSTITUTE (TONIGHT!)",
    day: "Friday, Dec 25 · 21:00 (Replaces Sat)",
    targetDayId: "fri",
    name: "Babylon — Emir Yargın: Klas Pop",
    venue: "Babylon, Bomontiada, Şişli",
    vibe: "High-energy 90s & 2000s Turkish pop nostalgia & sing-along dancing — extra fun for Turkish-speaking siblings! Pick this only if replacing Saturday's party.",
    priceSummary: "~₺750/person (~$44 for 3 before fees)",
    ticketsUsdFor3: 44,
    drinksAllowanceUsd: 45,
    ageRestriction: "18+",
    status: "unconfirmed",
    verified: true,
    bookingNote: "Replaces Saturday's party (pick ONE night out, not both). Check live ticket availability for tonight via babylon.com.tr / Biletix.",
    officialLink: { label: "Babylon Official Calendar", url: "https://www.babylon.com.tr/" },
    mapPinId: "babylon"
  }
];

export const MAP_PINS = [
  // Friday (Day 1 — Tonight: Bazaar, Blue Mosque Outside, Taksim, İstiklal & Beyoğlu Dinner)
  { id: "spice-bazaar", day: "fri", type: "attraction", name: "Egyptian Spice Bazaar", note: "3:15 PM start — covered market: spices, tea, lokum & sweets", lat: 41.0164, lng: 28.9706 },
  { id: "blue-mosque-outside", day: "fri", type: "attraction", name: "Blue Mosque (Outside / Square Only)", note: "4:25 PM — exterior domes & sunset lights (no interior visit)", lat: 41.0054, lng: 28.9768 },
  { id: "taksim", day: "fri", type: "transit", name: "Taksim Square & T2 Red Tram", note: "5:15 PM — start downhill evening stroll along İstiklal Avenue", lat: 41.0369, lng: 28.9858 },
  { id: "cicek-pasaji", day: "fri", type: "attraction", name: "Çiçek Pasajı & İstiklal Arcades", note: "Historic illuminated passage & shops along İstiklal", lat: 41.0341, lng: 28.9779 },
  { id: "galata-meyhanesi", day: "fri", type: "dinner", name: "Galata Meyhanesi (Live-Music Dinner)", note: "Unplugged acoustic live fasıl since 1992 · Asmalımescit (+90 532 585 56 84)", lat: 41.0284, lng: 28.9748 },

  // Saturday (Day 2 — Kadıköy, Moda, Bosphorus Cruise & Nightlife)
  { id: "kadikoy-pier", day: "sat", type: "ferry", name: "Kadıköy Ferry Pier", note: "10:00 AM Europe-to-Asia ferry arrival pier", lat: 40.9909, lng: 29.0187 },
  { id: "kadikoy-carsi", day: "sat", type: "attraction", name: "Kadıköy Market (Çarşı)", note: "Food stalls, street art, comics, vinyl, cafés & lunch", lat: 40.9915, lng: 29.0264 },
  { id: "moda-sahili", day: "sat", type: "attraction", name: "Moda Waterfront & T3 Tram", note: "Nostalgic tram loop & seaside break", lat: 40.9812, lng: 29.0255 },
  { id: "salacak-sahili", day: "sat", type: "attraction", name: "Maiden's Tower Viewpoint (Salacak)", note: "Free shoreline view of Kız Kulesi & Old City", lat: 41.0206, lng: 29.0092 },
  { id: "uskudar-pier", day: "sat", type: "ferry", name: "Üsküdar Pier (14:55 Bosphorus Boat)", note: "Confirm Short Bosphorus Tour boarding here (arrive 20–30m early)", lat: 41.0276, lng: 29.0152 },
  { id: "eminonu-pier", day: "sat", type: "ferry", name: "Eminönü Boğaz Pier (14:40 Fallback)", note: "Official Şehir Hatları Short Bosphorus Tour start (fallback pier)", lat: 41.0177, lng: 28.9744 },
  { id: "ziyade-fasil", day: "sat", type: "dinner", name: "Ziyade Fasıl (Live-Music Dinner · Kadıköy)", note: "7-piece live fasıl dinner show · Kozyatağı (+90 533 293 58 83)", lat: 40.9785, lng: 29.0880 },
  { id: "saki-balik", day: "sat", type: "dinner", name: "Saki Balık (Live-Music Dinner · Caddebostan)", note: "Relaxed seaside seafood + nightly fasıl (+90 216 386 11 77)", lat: 40.9632, lng: 29.0620 },
  { id: "babylon", day: "sat", type: "nightlife", name: "Babylon (Bomontiada) · 18+", note: "Default Sat Radyo Eksen party (or Fri Klas Pop substitute)", lat: 41.0583, lng: 28.9808 },
  { id: "360-istanbul", day: "sat", type: "nightlife", name: "360 Istanbul Rooftop · 18+", note: "Premium Sat nightclub alternative (reserve ahead)", lat: 41.0327, lng: 28.9767 },

  // Sunday (Day 3 — The Underground, Balat, Pierre Loti Cable Car & Galataport)
  { id: "basilica-cistern", day: "sun", type: "attraction", name: "Basilica Cistern (The Underground!)", note: "10:30 AM (or Fri 4:45 PM add-on) — buy tickets at door; damp walkways", lat: 41.0081, lng: 28.9778 },
  { id: "serefiye-cistern", day: "sun", type: "attraction", name: "Şerefiye Cistern (Budget Fallback)", note: "Underground light-show fallback cistern (~₺900/person)", lat: 41.0075, lng: 28.9719 },
  { id: "balat", day: "sun", type: "attraction", name: "Balat & Vodina Caddesi", note: "Colorful houses, vintage shops & flat waterfront cafés", lat: 41.0328, lng: 28.9456 },
  { id: "eyup-teleferik", day: "sun", type: "transit", name: "TF2 Eyüp Cable Car Station", note: "Lower station up to Pierre Loti (no mosque stop; weather-dependent)", lat: 41.0502, lng: 28.9344 },
  { id: "pierre-loti", day: "sun", type: "attraction", name: "Pierre Loti Hill Viewpoint", note: "Golden Horn panoramic tea terrace (skip in heavy rain/wind)", lat: 41.0542, lng: 28.9338 },
  { id: "galata-tower", day: "sun", type: "attraction", name: "Galata Tower (Exterior Only)", note: "Square views & boutiques — no interior entry planned", lat: 41.0257, lng: 28.9742 },
  { id: "tunel-upper", day: "sun", type: "transit", name: "F2 Tünel Beyoğlu (Upper Station)", note: "Board 1875 funicular here to skip steep walk to Karaköy", lat: 41.0285, lng: 28.9740 },
  { id: "tunel-lower", day: "sun", type: "transit", name: "F2 Tünel Karaköy (Lower Station)", note: "Exit here for flat walk to Galataport", lat: 41.0228, lng: 28.9739 },
  { id: "galataport", day: "sun", type: "attraction", name: "Galataport Waterfront", note: "Flat modern Bosphorus promenade, shops & cafés", lat: 41.0236, lng: 28.9795 },
  { id: "giritli", day: "sun", type: "dinner", name: "Giritli Restaurant (Live-Music Dinner)", note: "Ottoman wooden house · Aegean mezes & live music · Sultanahmet (+90 212 458 22 70)", lat: 41.0035, lng: 28.9818 }
];

export const CHECKLIST_GROUPS = [
  {
    id: "completed",
    title: "Already Completed (Do Not Re-Schedule)",
    isPreCompleted: true,
    isOptional: false,
    items: [
      { id: "chk-hagia-sophia", label: "Hagia Sophia", defaultChecked: true },
      { id: "chk-blue-mosque", label: "Blue Mosque (interior)", defaultChecked: true },
      { id: "chk-grand-bazaar", label: "Grand Bazaar (incl. bargaining & shopping)", defaultChecked: true },
      { id: "chk-dolmabahce", label: "Dolmabahçe Palace", defaultChecked: true }
    ]
  },
  {
    id: "must-dos",
    title: "Must-Do Highlights & Underground",
    isOptional: false,
    items: [
      { id: "chk-cistern", label: "Basilica Cistern (The Underground!)", day: "Sun" },
      { id: "chk-music-dinner", label: "Fun family dinner with live Turkish music (fasıl!)", day: "Fri/Sat" },
      { id: "chk-bosphorus-cruise", label: "Short Bosphorus sightseeing cruise", day: "Sat" },
      { id: "chk-ferry", label: "Public ferry between Europe & Asia", day: "Sat" },
      { id: "chk-blue-mosque-ext", label: "Blue Mosque illuminated exterior (outside only)", day: "Fri" },
      { id: "chk-galata-ext", label: "Galata Tower exterior", day: "Sun" }
    ]
  },
  {
    id: "experiences",
    title: "Rides, Markets & Nightlife",
    isOptional: false,
    items: [
      { id: "chk-spice-bazaar", label: "Egyptian Spice Bazaar", day: "Fri" },
      { id: "chk-red-tram", label: "Nostalgic red tram on İstiklal (T2)", day: "Fri" },
      { id: "chk-moda", label: "Moda nostalgic tram (T3) & waterfront", day: "Sat" },
      { id: "chk-cable-car", label: "Pierre Loti aerial cable car (TF2)", day: "Sun" },
      { id: "chk-tunel", label: "Historic Tünel underground funicular (F2)", day: "Sun" },
      { id: "chk-party", label: "Adults-only party night (18+)", day: "Sat" }
    ]
  },
  {
    id: "neighborhoods",
    title: "Neighborhoods & Local Life",
    isOptional: false,
    items: [
      { id: "chk-taksim", label: "Taksim, İstiklal Avenue & Çiçek Pasajı", day: "Fri" },
      { id: "chk-kadikoy", label: "Kadıköy Market (Çarşı)", day: "Sat" },
      { id: "chk-uskudar", label: "Üsküdar & Maiden's Tower viewpoint (Salacak)", day: "Sat" },
      { id: "chk-balat", label: "Balat & Fener colorful streets", day: "Sun" },
      { id: "chk-galataport", label: "Karaköy & Galataport waterfront", day: "Sun" }
    ]
  },
  {
    id: "bonus-optional",
    title: "Optional Swaps (Only If Moving Cistern to Friday Afternoon)",
    isOptional: true,
    items: [
      { id: "chk-topkapi", label: "Topkapı Palace & Harem (optional Sun swap)", day: "Opt" },
      { id: "chk-koc", label: "Rahmi M. Koç Museum (optional Sat/Sun add-on)", day: "Opt" }
    ]
  }
];

export const BOOKINGS_LIST = [
  {
    id: "live-music-dinner",
    priority: "High",
    day: "Fri Dec 25 (or Sat 26) · 19:30",
    title: "Book Fun Family Dinner with Live Music (7 people)",
    details: "Tonight off İstiklal: Galata Meyhanesi (+90 532 585 56 84, unplugged acoustic fasıl). Saturday in Kadıköy: Ziyade Fasıl (+90 533 293 58 83) or Saki Balık (+90 216 386 11 77). Ask for 7:30 PM early seating for 7 incl. 9yo & grandparents!",
    url: "https://www.beyoglugalatameyhanesi.com",
    linkLabel: "Galata Meyhanesi"
  },
  {
    id: "bosphorus-tour",
    priority: "High",
    day: "Sat Dec 26 · 14:55 Üsküdar",
    title: "Confirm Short Bosphorus Tour boarding at Üsküdar",
    details: "Official times: Eminönü 14:40 / Üsküdar 14:55 / Ortaköy 15:10 (~₺340 foreign). Arrive 20–30 min early to buy pier tickets & confirm return pier.",
    url: "https://sehirhatlari.istanbul",
    linkLabel: "sehirhatlari.istanbul"
  },
  {
    id: "adult-party",
    priority: "High",
    day: "Sat Dec 26 · 21:00",
    title: "Pick & book adults-only party (Default: Sat Babylon)",
    details: "Babylon Radyo Eksen (~₺750/person) via babylon.com.tr, OR 360 Istanbul (reserve ahead & check cover/minimum).",
    url: "https://www.babylon.com.tr/",
    linkLabel: "babylon.com.tr",
    secondaryUrl: "https://360istanbul.com/",
    secondaryLabel: "360istanbul.com"
  },
  {
    id: "basilica-cistern",
    priority: "High",
    day: "Sun Dec 27 · 10:30 (or Fri 4:45 PM)",
    title: "Basilica Cistern ('The Underground') — Door Tickets & Lift Check",
    details: "Open daily until 6:30 PM. Standard daytime tickets bought directly at the official door counter (~₺2,250; skip expensive resellers). Fallback: Şerefiye Cistern via Passo (~₺900).",
    url: "https://yerebatan.com",
    linkLabel: "yerebatan.com",
    secondaryUrl: "https://www.passo.com.tr/en/event-group/serefiye-sarnici-istanbul-muzeleri-bilet/3655321",
    secondaryLabel: "Şerefiye (Passo)"
  },
  {
    id: "childcare-saturday",
    priority: "Medium",
    day: "Sat Dec 26 · Evening",
    title: "Confirm supervision arrangement for Saturday night",
    details: "Ensure grandparents & both children (9 & 16) have an agreed, relaxed evening plan before the 3 siblings go out."
  },
  {
    id: "monday-flight",
    priority: "High",
    day: "Mon Dec 28 · Travel Day",
    title: "Book airport van / 2 taxis for 7 travelers + luggage",
    details: "Monday has zero sightseeing — arrange a spacious Vito/Sprinter van (or 2 large taxis) Sunday night and leave 3.5–4 hrs before flight."
  }
];

export const PRACTICAL_GUIDE = {
  istanbulkart: [
    "Buy 2 Anonymous Istanbulkarts at a yellow/blue Biletmatik machine — verified rule allows up to 5 passengers per anonymous card, so 2 cards cover all 7 travelers smoothly.",
    "Never share personalized/discounted resident cards (can incur fines). Transfer discounts usually apply only to the 1st tap on a shared card.",
    "Works on ferries, T1 tram, T2 İstiklal red tram, T3 Moda tram, F1 Taksim funicular, F2 Tünel funicular & TF2 Pierre Loti cable car. Budget ~$8–11 total for 7 on a commuter ferry (Short Bosphorus Tour uses separate tickets)."
  ],
  taxisAndTransit: [
    "For hills or late-night returns, order licensed taxis via reputable apps (BiTaksi / Uber Taxi) or your hotel desk.",
    "A standard yellow taxi legally seats 4 passengers — for all 7, either split into 2 taxis or request a licensed turquoise/van taxi with enough legal seats (especially for Monday's airport run with luggage!).",
    "Build generous traffic buffers before fixed departures (Sat 14:55 Bosphorus boat, dinner reservation, Monday airport)."
  ],
  mobilityAndPacing: [
    "No mandatory death-marches! Grandparents can enjoy flat waterfront cafés while younger travelers climb steep Balat lanes — always pick a clear meeting point.",
    "Grandparent-friendly wins: T1 tram between Spice Bazaar & Blue Mosque square, starting İstiklal downhill from Taksim, heated Bosphorus ferry cabins, F2 Tünel funicular (skips Galata climb), flat Galataport promenade.",
    "Pack grippy shoes (wet cobblestones + damp Basilica Cistern walkways) and warm windproof layers for ferries.",
    "Do not assume step-free lifts at Basilica Cistern — ask staff directly at the entrance on arrival."
  ],
  emergency: [
    { label: "All Emergencies (Police / Ambulance / Fire)", number: "112", tel: "112", note: "Free unified line; English routing available in Istanbul" },
    { label: "Istanbul Tourist Police", number: "+90 212 527 45 03", tel: "+902125274503", note: "Lost passports, theft reports & English help" },
    { label: "Ministry of Health Foreign Hotline (SABİM)", number: "184", tel: "184", note: "Hospital guidance & medical translation" },
    { label: "Istanbul Municipality White Desk", number: "153", tel: "153", note: "Lost items, municipal transit & city help" }
  ],
  pharmacyTip: "Regular pharmacies (red 'E' Eczane sign) run Mon–Sat ~9:00–19:00 and close Sundays. After hours or Sunday, look for a 24-hour on-duty pharmacy (Nöbetçi Eczane) — every closed pharmacy posts the nearest open one on its window, or tap below.",
  phrases: [
    { tr: "Merhaba / Teşekkürler", pron: "MEHR-ha-ba / te-shek-koor-LEHR", en: "Hello / Thank you" },
    { tr: "Yedi kişiyiz", pron: "yeh-DEE kee-shee-yeez", en: "We are seven people" },
    { tr: "Canlı müzik saat kaçta başlıyor?", pron: "jahn-LUH moo-ZEEK sah-AHT kach-TAH bahsh-lee-yor", en: "What time does the live music start?" },
    { tr: "Hesap, lütfen", pron: "heh-SAHP loot-fen", en: "The bill, please" },
    { tr: "İskele nerede?", pron: "ees-keh-LEH neh-reh-deh", en: "Where is the ferry pier?" },
    { tr: "Taksimetre açar mısınız?", pron: "tak-see-MEH-treh ah-CHAR muh-suh-nuz", en: "Could you turn on the taxi meter?" },
    { tr: "Nöbetçi eczane nerede?", pron: "nuh-bet-CHEE ej-zah-NEH neh-reh-deh", en: "Where is the 24h duty pharmacy?" },
    { tr: "İki çay, lütfen", pron: "ee-KEE chai loot-fen", en: "Two teas, please" }
  ],
  omissions: [
    { item: "All interior mosque & church visits", why: "Removed by request (Blue Mosque is exterior square view only tonight)." },
    { item: "Hagia Sophia, Grand Bazaar & Dolmabahçe", why: "Already visited and enjoyed — focusing on fresh experiences." },
    { item: "Monday sightseeing", why: "Monday Dec 28 is strictly Travel Day — no sightseeing stress before flights." },
    { item: "Galata Tower interior & Maiden's Tower interior", why: "Exterior views & Salacak shoreline deliver the magic without ~$225+ in extra tickets." },
    { item: "Tourist dinner cruises", why: "Replaced with a real local live-music (fasıl) family dinner + public Short Bosphorus Tour!" }
  ]
};
