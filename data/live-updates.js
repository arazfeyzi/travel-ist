/**
 * LIVE TRIP UPDATES — Edit this file and reload/redeploy to keep everyone posted!
 * -------------------------------------------------------------------------------
 * Updated Dec 25, 2026:
 * - Fri (Today, 3–4 PM start): Spice Bazaar → Blue Mosque (outside) → Taksim & İstiklal → Dinner in Beyoğlu
 * - Sat: Kadıköy, Moda, Maiden's Tower & Short Bosphorus Tour + Evening (Adults Party or Asian-side Live-Music Dinner)
 * - Sun: The Underground (Basilica Cistern) + Balat, Pierre Loti Cable Car, Galata Exterior, Tünel & Galataport
 * - Mon: Travel Day only (no activities)
 * - All interior mosque & church visits removed.
 */

export const LIVE_UPDATES = {
  lastUpdated: "Dec 25, 2026 · 13:50 TRT",

  pinnedAnnouncement: {
    active: true,
    level: "live", // "info" | "action" | "live"
    tag: "UPDATED PLAN · TONIGHT STARTS 3–4 PM",
    headline: "Today (3–4 PM): Spice Bazaar → Blue Mosque (outside) → Taksim & İstiklal → Beyoğlu Dinner!",
    message:
      "Kadıköy & Bosphorus cruise moved to Saturday, all interior mosque & church visits removed, and Basilica Cistern ('the underground') is locked in! Call ahead NOW if you want live acoustic Turkish music at Galata Meyhanesi tonight (~7:30 PM, steps off İstiklal).",
    meetingPoint: "Head out ~3:00–3:30 PM toward Eminönü / Spice Bazaar (grab 2 anonymous Istanbulkarts first!)"
  },

  updatesFeed: [
    {
      time: "Dec 25 · 13:50",
      badge: "Tonight",
      text: "3:15 PM Spice Bazaar → 4:15 PM Blue Mosque (outside only) → 5:15 PM Taksim & İstiklal → 7:30 PM Dinner in Beyoğlu (Galata Meyhanesi acoustic live fasıl is right there!)."
    },
    {
      time: "Dec 25 · 13:50",
      badge: "Sat & Sun",
      text: "Saturday = Kadıköy, Moda tram, Maiden's Tower & 14:55 Short Bosphorus Cruise (+ nightlife). Sunday = Basilica Cistern ('the underground'), Balat, Pierre Loti cable car & Galataport!"
    },
    {
      time: "Dec 25 · 13:50",
      badge: "Pro-Tip",
      text: "Basilica Cistern is 200m from Blue Mosque and open until 6:30 PM — save it for Sunday 10:30 AM (default), OR pop in at 4:30 PM today if you want Sunday free for Topkapı or Rahmi M. Koç Museum."
    }
  ],

  homeBase: {
    name: "",
    neighborhood: "",
    address: "",
    lat: null,
    lng: null,
    mapsUrl: ""
  },

  whatsappGroupUrl: "",

  departure: {
    flightTime: "",
    airport: "",
    leaveByNote: "Monday Dec 28 is Travel Day only — no activities. Leave 3.5–4 hrs before flight (van or 2 taxis for 7 + luggage)."
  },

  bookingStatuses: {
    "live-music-dinner": {
      status: "unconfirmed",
      note: "CALL TODAY for 7:30 PM table for 7: Galata Meyhanesi (+90 532 585 56 84, right off İstiklal tonight!) — or Ziyade Fasıl / Saki Balık on Saturday in Kadıköy."
    },
    "bosphorus-tour": {
      status: "unconfirmed",
      note: "Moved to Sat Dec 26 (Üsküdar 14:55 / Eminönü 14:40). Arrive 20–30 min early to buy tickets at pier (~₺340 foreign)."
    },
    "adult-party": {
      status: "unconfirmed",
      note: "Sat Dec 26 (18+): Default Babylon Radyo Eksen (~₺750/pax) or 360 Istanbul rooftop."
    },
    "basilica-cistern": {
      status: "unconfirmed",
      note: "LOCKED IN ('The Underground'): Sun 10:30 AM (or Fri 4:30 PM add-on). Buy standard daytime tickets at official door counter; ask staff about lift access."
    },
    "childcare-saturday": {
      status: "unconfirmed",
      note: "Confirm evening supervision for grandparents & kids before the 3 adults head out Saturday night."
    },
    "monday-flight": {
      status: "unconfirmed",
      note: "Mon Dec 28 Travel Day (no activities) — book airport van or 2 taxis for 7 + bags, leave 3.5–4 hrs before flight."
    }
  }
};
