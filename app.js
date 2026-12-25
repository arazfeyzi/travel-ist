import {
  TRIP_META,
  WEATHER_SNAPSHOT,
  DAYS,
  LIVE_MUSIC_DINNERS,
  NIGHTLIFE_OPTIONS,
  MAP_PINS,
  CHECKLIST_GROUPS,
  BOOKINGS_LIST,
  PRACTICAL_GUIDE
} from "./data/trip-data.js?v=4";
import { LIVE_UPDATES } from "./data/live-updates.js?v=4";

const STORAGE_KEY = "istanbul_trip_2026_state_v4";
const PREV_STORAGE_KEY = "istanbul_trip_2026_state_v3";

const STAY_PRESETS = {
  sultanahmet: { label: "Sultanahmet / Sirkeci", lat: 41.0086, lng: 28.9769, pierHint: "Eminönü Pier (~10 min via T1 tram)" },
  karakoy: { label: "Karaköy / Galata", lat: 41.0235, lng: 28.9756, pierHint: "Karaköy Pier (walking distance!)" },
  beyoglu: { label: "Beyoğlu / Taksim / Cihangir", lat: 41.0338, lng: 28.9815, pierHint: "Karaköy Pier (via F2 Tünel) or Kabataş Pier (via F1)" },
  besiktas: { label: "Beşiktaş / Ortaköy", lat: 41.0422, lng: 29.0067, pierHint: "Beşiktaş Pier (direct ferry to Kadıköy!)" },
  kadikoy: { label: "Kadıköy / Moda (Asia)", lat: 40.9903, lng: 29.0252, pierHint: "Already on the Asian side — start directly at Kadıköy Market!" },
  sisli: { label: "Şişli / Bomonti / Nişantaşı", lat: 41.0558, lng: 28.9854, pierHint: "Beşiktaş or Kabataş Pier (~15–20 min taxi/metro)" }
};

// Map schedule stop IDs to checklist IDs for seamless sync
const STOP_TO_CHECKLIST = {
  "fri-bazaar": "chk-spice-bazaar",
  "fri-bluem-out": "chk-blue-mosque-ext",
  "fri-istiklal": "chk-red-tram",
  "fri-dinner": "chk-music-dinner",
  "sat-ferry": "chk-ferry",
  "sat-kadikoy": "chk-kadikoy",
  "sat-moda": "chk-moda",
  "sat-maiden": "chk-uskudar",
  "sat-cruise": "chk-bosphorus-cruise",
  "sat-party": "chk-party",
  "sun-cistern": "chk-cistern",
  "sun-balat": "chk-balat",
  "sun-pierre-loti": "chk-cable-car",
  "sun-galata-tunel": "chk-galataport",
  "sun-dinner": "chk-music-dinner"
};

function buildDefaultChecklist() {
  const map = {};
  for (const grp of CHECKLIST_GROUPS) {
    for (const item of grp.items) {
      map[item.id] = Boolean(item.defaultChecked);
    }
  }
  return map;
}

function loadState() {
  const defaults = {
    activeTab: "plan",
    selectedDay: "overview",
    currencyMode: "both", // "both" | "usd" | "try"
    stay: {
      preset: "",
      name: LIVE_UPDATES.homeBase.name || "",
      address: LIVE_UPDATES.homeBase.address || LIVE_UPDATES.homeBase.mapsUrl || "",
      lat: LIVE_UPDATES.homeBase.lat || null,
      lng: LIVE_UPDATES.homeBase.lng || null,
      flightTime: LIVE_UPDATES.departure.flightTime || "",
      flightAirport: LIVE_UPDATES.departure.airport || ""
    },
    checklist: buildDefaultChecklist(),
    bookingDone: {},
    mapFilterDay: "all",
    budget: {
      fxRate: TRIP_META.planningFx.tryPerUsd,
      cisternPlan: "sun-basilica", // "sun-basilica" | "fri-basilica" | "sun-serefiye"
      sunOptionalAddon: "none", // "none" | "topkapi-2" | "topkapi-0" | "koc-2"
      nightlifeId: "babylon-sat",
      liveMusicVenueId: "galata-meyhanesi",
      actuals: {}
    }
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Carry over hotel/stay & checklist if user already entered them in v1
      const prevRaw = localStorage.getItem(PREV_STORAGE_KEY);
      if (prevRaw) {
        const prev = JSON.parse(prevRaw);
        return {
          ...defaults,
          stay: { ...defaults.stay, ...(prev.stay || {}) },
          checklist: { ...defaults.checklist, ...(prev.checklist || {}) }
        };
      }
      return defaults;
    }
    const saved = JSON.parse(raw);
    return {
      ...defaults,
      ...saved,
      stay: { ...defaults.stay, ...(saved.stay || {}) },
      checklist: { ...defaults.checklist, ...(saved.checklist || {}) },
      bookingDone: { ...defaults.bookingDone, ...(saved.bookingDone || {}) },
      budget: {
        ...defaults.budget,
        ...(saved.budget || {}),
        actuals: { ...(saved.budget?.actuals || {}) }
      }
    };
  } catch {
    return defaults;
  }
}

let state = loadState();
let weatherState = {
  isLive: false,
  sourceLabel: WEATHER_SNAPSHOT.retrievedLabel,
  fetchedNote: WEATHER_SNAPSHOT.caveat,
  days: JSON.parse(JSON.stringify(WEATHER_SNAPSHOT.days))
};

let leafletMap = null;
let markerLayer = null;
let toastTimer = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

/* ---------- Formatting & Helpers ---------- */
function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtUsd(amount) {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

function fmtTry(usdAmount) {
  const rate = Number(state.budget.fxRate) || TRIP_META.planningFx.tryPerUsd;
  return `₺${Math.round(usdAmount * rate).toLocaleString("en-US")}`;
}

function fmtMoney(usdAmount) {
  if (state.currencyMode === "usd") return fmtUsd(usdAmount);
  if (state.currencyMode === "try") return fmtTry(usdAmount);
  return `${fmtUsd(usdAmount)} · ${fmtTry(usdAmount)}`;
}

function getIstanbulNow() {
  const now = new Date();
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TRIP_META.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(now);
  const y = dateParts.find((p) => p.type === "year").value;
  const m = dateParts.find((p) => p.type === "month").value;
  const d = dateParts.find((p) => p.type === "day").value;

  const timeParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TRIP_META.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(now);
  const hh = Number(timeParts.find((p) => p.type === "hour").value);
  const mm = Number(timeParts.find((p) => p.type === "minute").value);

  const prettyClock = new Intl.DateTimeFormat("en-US", {
    timeZone: TRIP_META.timezone,
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(now);

  return {
    isoDate: `${y}-${m}-${d}`,
    minutesOfDay: hh * 60 + mm,
    prettyClock: `${prettyClock} TRT`
  };
}

function timeToMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return 9999;
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function getPinById(id) {
  return MAP_PINS.find((p) => p.id === id) || null;
}

function googleMapsUrl(lat, lng) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

function googleMapsSearchUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function appleMapsUrl(lat, lng, label = "Istanbul Stop") {
  return `https://maps.apple.com/?ll=${lat},${lng}&q=${encodeURIComponent(label)}`;
}

function getStayMapsUrl() {
  const s = state.stay;
  if (s.address && /^https?:\/\//i.test(s.address.trim())) return s.address.trim();
  if (s.lat && s.lng) return googleMapsUrl(s.lat, s.lng);
  if (s.address) return googleMapsSearchUrl(`${s.address}, Istanbul`);
  if (s.name) return googleMapsSearchUrl(`${s.name}, Istanbul`);
  return "";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

async function shareOrCopy(title, text, url = "") {
  const payload = url ? `${text}\n${url}` : text;
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url: url || undefined });
      return;
    } catch {
      // User cancelled or share unsupported — fall through to clipboard
    }
  }
  try {
    await navigator.clipboard.writeText(payload);
    showToast("Copied update for WhatsApp!");
  } catch {
    showToast("Ready to share: " + title);
  }
}

/* ---------- Live Weather Fetch (Open-Meteo with Honest Fallback) ---------- */
function wmoSummary(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2].includes(code)) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Misty / fog";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "Rain showers";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Wintry mix";
  if ([95, 96, 99].includes(code)) return "Storm risk";
  return "Variable skies";
}

async function refreshLiveWeather(manualTrigger = false) {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=41.0082&longitude=28.9784" +
    "&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
    "&timezone=Europe%2FIstanbul&forecast_days=10";

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("Weather request failed");
    const data = await res.json();
    if (!data?.daily?.time) throw new Error("Unexpected weather payload");

    let matched = 0;
    const updatedDays = JSON.parse(JSON.stringify(WEATHER_SNAPSHOT.days));

    data.daily.time.forEach((isoDate, idx) => {
      if (updatedDays[isoDate]) {
        matched += 1;
        const rainPct = Math.round(data.daily.precipitation_probability_max?.[idx] ?? 0);
        updatedDays[isoDate] = {
          ...updatedDays[isoDate],
          high: Math.round(data.daily.temperature_2m_max[idx]),
          low: Math.round(data.daily.temperature_2m_min[idx]),
          rainPct,
          summary: wmoSummary(data.daily.weathercode?.[idx])
        };
      }
    });

    if (matched > 0) {
      const now = getIstanbulNow();
      weatherState = {
        isLive: true,
        sourceLabel: `Live Open-Meteo · ${now.prettyClock}`,
        fetchedNote: `Updated live for ${matched} trip day(s). Sunset ~${TRIP_META.sunsetApprox}; ferries feel colder than streets.`,
        days: updatedDays
      };
      renderPlanTab();
      if (manualTrigger) showToast("Weather refreshed live from Open-Meteo!");
    } else if (manualTrigger) {
      showToast("Trip dates outside live 10-day window — showing Dec 23 snapshot.");
    }
  } catch {
    if (manualTrigger) {
      showToast("Offline or weather unavailable — showing Dec 23 planning snapshot.");
    }
  }
}

/* ---------- Budget Model (Independent Daily $400 Caps) ---------- */
function computeBudget() {
  const b = state.budget;
  const fx = Number(b.fxRate) || TRIP_META.planningFx.tryPerUsd;
  const tryToUsd = (tryAmt) => Math.round(tryAmt / fx);

  const cisternBasilicaUsd = tryToUsd(15750);
  const cisternSerefiyeUsd = tryToUsd(6300);
  const friHasBasilica = b.cisternPlan === "fri-basilica";
  const sunHasBasilica = b.cisternPlan === "sun-basilica";
  const sunHasSerefiye = b.cisternPlan === "sun-serefiye";

  const chosenNightlife = NIGHTLIFE_OPTIONS.find((n) => n.id === b.nightlifeId) || null;
  const friHasParty = chosenNightlife?.targetDayId === "fri";
  const satHasParty = chosenNightlife?.targetDayId === "sat";

  const makeLine = (id, label, estUsd, note = "") => {
    const rawActual = b.actuals[id];
    const hasActual = rawActual !== undefined && rawActual !== "" && !Number.isNaN(Number(rawActual));
    const effectiveUsd = hasActual ? Number(rawActual) : estUsd;
    return { id, label, estUsd, actualUsd: hasActual ? Number(rawActual) : "", effectiveUsd, note };
  };

  const sunAddonLines = [];
  if (b.sunOptionalAddon === "topkapi-2") {
    sunAddonLines.push(makeLine("sun-topkapi", "Optional Topkapı Palace (2 student disc.)", tryToUsd(14750), "₺14,750 (requires physical ISIC 12–25)"));
  } else if (b.sunOptionalAddon === "topkapi-0") {
    sunAddonLines.push(makeLine("sun-topkapi", "Optional Topkapı Palace (all full price)", tryToUsd(19250), "₺19,250"));
  } else if (b.sunOptionalAddon === "koc-2") {
    sunAddonLines.push(makeLine("sun-koc", "Optional Rahmi M. Koç Museum (2 student)", tryToUsd(6000), "₺6,000"));
  }

  const daysBudget = [
    {
      dayId: "fri",
      title: "Fri, Dec 25 (Day 1 · 3–4 PM) — Bazaar, İstiklal & Dinner",
      capUsd: 400,
      isOptional: false,
      lines: [
        makeLine("fri-transit", "Istanbulkarts, T1/T2 trams, F1 & taxis", 45, "Bazaar, Blue Mosque outside, Taksim/İstiklal"),
        ...(friHasBasilica
          ? [makeLine("fri-cistern", "Basilica Cistern · 4:45 PM (The Underground)", cisternBasilicaUsd, "₺15,750 — frees up Sun budget!")]
          : []),
        ...(friHasParty
          ? [
              makeLine("fri-party-tix", "Babylon Klas Pop tickets (3 adults)", chosenNightlife.ticketsUsdFor3, "Replaces Sat party"),
              makeLine("fri-party-drinks", "Nightlife drinks & safe taxi", chosenNightlife.drinksAllowanceUsd, "Allowance")
            ]
          : [])
      ]
    },
    {
      dayId: "sat",
      title: "Sat, Dec 26 (Day 2) — Kadıköy, Bosphorus Cruise & Nightlife",
      capUsd: 400,
      isOptional: false,
      lines: [
        makeLine("sat-cruise", "Short Bosphorus Tour (7 pax)", tryToUsd(7 * 340), "₺340/pax est. (Üsküdar 14:55)"),
        makeLine("sat-transit", "Ferries, T3 Moda tram & taxis", 45, "Plan $30–60"),
        ...(satHasParty
          ? [
              makeLine(
                "sat-party-tix",
                `${chosenNightlife.name.split("—")[0].trim()} tickets/cover (3)`,
                chosenNightlife.ticketsUsdFor3,
                chosenNightlife.priceUnconfirmed ? "Unconfirmed — edit actual!" : "~₺750/person est."
              ),
              makeLine("sat-party-drinks", "Nightlife drinks & taxi home", chosenNightlife.drinksAllowanceUsd, "Plan $30–60")
            ]
          : [])
      ]
    },
    {
      dayId: "sun",
      title: "Sun, Dec 27 (Day 3) — The Underground, Balat & Galataport",
      capUsd: 400,
      isOptional: false,
      lines: [
        ...(sunHasBasilica
          ? [makeLine("sun-cistern", "Basilica Cistern — The Underground (7)", cisternBasilicaUsd, "₺15,750 daytime door rate")]
          : []),
        ...(sunHasSerefiye
          ? [makeLine("sun-serefiye", "Şerefiye Cistern Underground Fallback (7)", cisternSerefiyeUsd, "₺6,300 light show")]
          : []),
        ...sunAddonLines,
        makeLine("sun-transit", "Balat taxis/ferry, TF2 cable car & F2 Tünel", 55, "Plan $35–75")
      ]
    }
  ];

  daysBudget.forEach((d) => {
    d.totalUsd = d.lines.reduce((acc, l) => acc + l.effectiveUsd, 0);
    d.remainingUsd = d.capUsd - d.totalUsd;
    d.overCap = d.totalUsd > d.capUsd;
  });

  const threeDayTotal = daysBudget.reduce((acc, d) => acc + d.totalUsd, 0);
  const anyDayOverCap = daysBudget.some((d) => d.overCap);

  return { daysBudget, threeDayTotal, anyDayOverCap };
}

/* ---------- Smart "Next Up" Lookup ---------- */
function getSmartNextUp() {
  const now = getIstanbulNow();
  const todayObj = DAYS.find((d) => d.date === now.isoDate);

  if (todayObj) {
    const upcoming =
      todayObj.schedule.find((s) => timeToMinutes(s.time) >= now.minutesOfDay - 30) ||
      todayObj.schedule[todayObj.schedule.length - 1];
    return {
      isToday: true,
      label: timeToMinutes(upcoming.time) <= now.minutesOfDay ? "HAPPENING NOW · TODAY" : `UP NEXT TODAY · ${upcoming.displayTime}`,
      day: todayObj,
      stop: upcoming
    };
  }

  const firstDay = DAYS[0];
  return {
    isToday: false,
    label: `TRIP KICKS OFF · ${firstDay.shortLabel.toUpperCase()} ${firstDay.schedule[0].displayTime}`,
    day: firstDay,
    stop: firstDay.schedule[0]
  };
}

/* ---------- Render: PLAN TAB ---------- */
function renderPlanTab() {
  const container = document.getElementById("tab-plan");
  const now = getIstanbulNow();
  const nextUp = getSmartNextUp();
  const nextPin = nextUp.stop.mapPinId ? getPinById(nextUp.stop.mapPinId) : null;
  const ann = LIVE_UPDATES.pinnedAnnouncement;
  const highOpenBookings = getUnconfirmedBookingsCount();

  // Hero + Live Broadcast + Day Selector Strip
  let html = "";

  if (state.selectedDay === "overview") {
    html += `
      <div class="hero-card">
        <img src="assets/hero-bosphorus.jpg" alt="Editorial sunset illustration of a Bosphorus ferry crossing between historic European mosque domes and Maiden's Tower in Asia." class="hero-art" />
        <div class="hero-overlay">
          <div class="hero-kicker">Family Travel Hub · ${TRIP_META.datesLabel}</div>
          <h1 class="hero-title">${TRIP_META.title}</h1>
          <div class="hero-pills">
            <span class="hero-pill">7 Travelers · 3 Gens</span>
            <span class="hero-pill">$400/day Cap</span>
            <span class="hero-pill">Sunset ~${TRIP_META.sunsetApprox}</span>
          </div>
        </div>
      </div>
    `;
  }

  // Pinned Organizer Broadcast Banner
  if (ann?.active) {
    const meetingText = state.stay.name
      ? `Home Base: ${state.stay.name}${state.stay.preset ? ` (${STAY_PRESETS[state.stay.preset]?.pierHint || ""})` : ""}`
      : ann.meetingPoint;

    html += `
      <div class="broadcast-card level-${ann.level || "action"}">
        <div class="broadcast-top">
          <span class="broadcast-tag"><span class="pulse-dot"></span>${escapeHtml(ann.tag)}</span>
          <span class="broadcast-time">Updated ${escapeHtml(LIVE_UPDATES.lastUpdated)}</span>
        </div>
        <h2 class="broadcast-headline">${escapeHtml(ann.headline)}</h2>
        <p class="broadcast-msg">${escapeHtml(ann.message)}</p>
        ${meetingText ? `<p class="broadcast-msg" style="margin-bottom:8px;font-weight:700;color:var(--teal-dark);">📍 ${escapeHtml(meetingText)}</p>` : ""}
        ${LIVE_UPDATES.whatsappGroupUrl ? `<div style="margin-bottom:10px;"><a class="btn btn-primary btn-sm" href="${escapeHtml(LIVE_UPDATES.whatsappGroupUrl)}" target="_blank" rel="noopener">💬 Open Family Group Chat ↗</a></div>` : ""}
        ${
          LIVE_UPDATES.updatesFeed?.length
            ? `<div class="broadcast-feed">
                ${LIVE_UPDATES.updatesFeed
                  .map(
                    (u) => `
                  <div class="feed-item">
                    <span class="feed-badge">${escapeHtml(u.badge)}</span>
                    <span><strong>${escapeHtml(u.time)}:</strong> ${escapeHtml(u.text)}</span>
                  </div>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
    `;
  }

  // Right Now / Up Next live card
  html += `
    <div class="now-card">
      <div class="now-top">
        <span class="now-kicker">${escapeHtml(nextUp.label)}</span>
        <span class="now-time">${escapeHtml(nextUp.day.shortLabel)}</span>
      </div>
      <h2 class="now-title">${escapeHtml(nextUp.stop.title)}</h2>
      <p class="now-sub">${escapeHtml(nextUp.stop.summary)}</p>
      <div class="now-actions">
        <button type="button" class="btn-on-dark is-solid" data-open-day="${nextUp.day.id}">Open ${nextUp.day.shortLabel} Plan</button>
        ${
          nextPin
            ? `<a class="btn-on-dark" href="${googleMapsUrl(nextPin.lat, nextPin.lng)}" target="_blank" rel="noopener">Navigate ↗</a>`
            : ""
        }
        <button type="button" class="btn-on-dark" data-share-stop="${nextUp.stop.id}" data-share-day="${nextUp.day.id}">Share to Chat</button>
        ${
          getStayMapsUrl()
            ? `<a class="btn-on-dark" href="${getStayMapsUrl()}" target="_blank" rel="noopener">Back to Stay ↗</a>`
            : ""
        }
      </div>
    </div>
  `;

  // Sticky Day Switcher Strip
  html += `
    <div class="day-strip-wrap">
      <div class="day-strip" role="tablist" aria-label="Trip days">
        <button type="button" class="day-chip ${state.selectedDay === "overview" ? "is-active" : ""}" data-select-day="overview">
          Overview
        </button>
        ${DAYS.map((d) => {
          const isToday = d.date === now.isoDate;
          return `
            <button type="button" class="day-chip ${state.selectedDay === d.id ? "is-active" : ""}" data-select-day="${d.id}">
              ${isToday ? '<span class="today-dot" title="Today"></span>' : ""}
              ${escapeHtml(d.shortLabel)}${d.isOptionalDay ? " *" : ""}
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;

  if (state.selectedDay === "overview") {
    html += renderOverviewBody(highOpenBookings);
  } else {
    const day = DAYS.find((d) => d.id === state.selectedDay) || DAYS[0];
    html += renderDayDetail(day);
  }

  container.innerHTML = html;
}

function renderOverviewBody(highOpenBookings) {
  const budget = computeBudget();

  // Weather strip
  const weatherHtml = `
    <div class="weather-card">
      <div class="weather-header">
        <div class="weather-source">
          <span class="${weatherState.isLive ? "badge-live" : "badge-snapshot"}">${weatherState.isLive ? "LIVE" : "SNAPSHOT"}</span>
          <span>${escapeHtml(weatherState.sourceLabel)}</span>
        </div>
        <button type="button" class="btn btn-sm" id="refreshWeatherBtn">↻ Refresh Weather</button>
      </div>
      <div class="weather-grid" style="grid-template-columns:repeat(4, minmax(84px, 1fr));">
        ${DAYS.map((d) => {
          const w = weatherState.days[d.date];
          return `
            <button type="button" class="w-day ${w.rainPct >= 50 ? "is-rainy" : ""}" data-select-day="${d.id}">
              <div class="w-day-name">${d.shortLabel}</div>
              <div class="w-temps">${w.high}° / ${w.low}°</div>
              <div class="w-rain">💧 ${w.rainPct}%</div>
            </button>
          `;
        }).join("")}
      </div>
      <p class="weather-foot">${escapeHtml(weatherState.fetchedNote)}</p>
    </div>
  `;

  // Bookings alert bar
  const bookingAlert =
    highOpenBookings > 0
      ? `
      <div class="alert-box alert-critical" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <strong>${highOpenBookings} unconfirmed bookings &amp; checks</strong>
          <span>All activities are proposals until booked directly with official providers.</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-goto-tab="handy">Review Bookings →</button>
      </div>
    `
      : "";

  // At-a-glance Day Cards
  const dayCards = DAYS.map((d) => {
    const w = weatherState.days[d.date];
    const dayBudgetObj = budget.daysBudget.find((b) => b.dayId === d.id);
    const estCost = dayBudgetObj ? fmtMoney(dayBudgetObj.totalUsd) : d.budgetRangeLabel;

    return `
      <button type="button" class="day-preview-card" data-select-day="${d.id}">
        <img src="${d.heroImage}" alt="${escapeHtml(d.heroAlt)}" class="day-preview-thumb" loading="lazy" />
        <div class="day-preview-body">
          <div class="day-preview-top">
            <span class="day-preview-date" style="color:${d.color}">${escapeHtml(d.shortLabel)} · ${d.isTravelDay ? "Travel Day" : `Day ${d.dayNumber}`}</span>
            <span class="day-preview-cost">${escapeHtml(estCost)}</span>
          </div>
          <h3 class="day-preview-title">${escapeHtml(d.theme)}</h3>
          <div class="day-preview-tags">${escapeHtml(d.highlights.join(" · "))}</div>
          <div class="day-preview-meta">
            <span>🕒 ${escapeHtml(d.startTime)}</span>
            <span>·</span>
            <span>${w.high}°/${w.low}°C (💧${w.rainPct}%)</span>
          </div>
        </div>
      </button>
    `;
  }).join("");

  // Stay & Departure Quick Card
  const stayUrl = getStayMapsUrl();
  const stayCard = `
    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <span class="eyebrow">Home Base &amp; Departure</span>
          <h3 style="margin:3px 0 4px;font-size:16px;">${
            state.stay.name
              ? escapeHtml(state.stay.name)
              : "Accommodation not set yet"
          }</h3>
          <p class="form-hint">${
            state.stay.preset && STAY_PRESETS[state.stay.preset]
              ? `${STAY_PRESETS[state.stay.preset].label} · Morning pier tip: ${STAY_PRESETS[state.stay.preset].pierHint}`
              : "Tap Set Stay to add your hotel neighborhood for 1-tap 'Back to Hotel' directions."
          }</p>
          ${
            state.stay.flightTime
              ? `<p class="form-hint" style="margin-top:5px;font-weight:700;color:var(--teal-dark);">✈️ Mon Dec 28 Travel Day Flight: ${escapeHtml(state.stay.flightTime)} ${escapeHtml(state.stay.flightAirport || "")}</p>`
              : `<p class="form-hint" style="margin-top:4px;">✈️ Mon Dec 28 flight time (Travel Day — no activities): <em>Not set yet</em></p>`
          }
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          ${stayUrl ? `<a class="btn btn-map btn-sm" href="${stayUrl}" target="_blank" rel="noopener">Back to Stay ↗</a>` : ""}
          <button type="button" class="btn btn-sm" data-open-stay-modal>Edit Stay / Flight</button>
        </div>
      </div>
    </div>
  `;

  // Already completed landmarks card
  const completedCard = `
    <div class="card">
      <span class="eyebrow">Already Experienced — Do Not Re-Schedule</span>
      <div class="completed-strip">
        ${TRIP_META.completedLandmarks
          .map((item) => `<span class="done-chip">✓ ${escapeHtml(item.name)}</span>`)
          .join("")}
      </div>
    </div>
  `;

  return `
    ${weatherHtml}
    ${bookingAlert}
    <div class="section-head">
      <h2 class="section-title">Day-by-Day At a Glance</h2>
      <span class="section-sub">3-day est: <strong>${fmtUsd(budget.threeDayTotal)}</strong> / $1,200</span>
    </div>
    <div class="overview-days">${dayCards}</div>
    <div class="section-head">
      <h2 class="section-title">Trip Anchors</h2>
    </div>
    ${stayCard}
    ${completedCard}
  `;
}

function renderDayDetail(day) {
  const w = weatherState.days[day.date];
  const dayIdx = DAYS.findIndex((d) => d.id === day.id);
  const prevDay = dayIdx > 0 ? DAYS[dayIdx - 1] : null;
  const nextDay = dayIdx < DAYS.length - 1 ? DAYS[dayIdx + 1] : null;
  const budget = computeBudget();
  const dayBudget = budget.daysBudget.find((b) => b.dayId === day.id);

  const heroHtml = `
    <div class="day-hero">
      <img src="${day.heroImage}" alt="${escapeHtml(day.heroAlt)}" />
      <div class="day-hero-overlay">
        <div class="hero-kicker">${day.isTravelDay ? "Travel Day" : `Day ${day.dayNumber}`} · ${escapeHtml(day.fullDate)}</div>
        <h2 class="hero-title" style="font-size:clamp(21px,5.2vw,30px);">${escapeHtml(day.theme)}</h2>
        <div class="day-hero-meta">
          <span class="hero-pill">🕒 ${escapeHtml(day.startTime)} – ${escapeHtml(day.endTime)}</span>
          <span class="hero-pill">🌡 ${w.high}°/${w.low}°C · 💧${w.rainPct}% (${weatherState.isLive ? "Live" : "Dec 23"})</span>
          <span class="hero-pill">💰 ${dayBudget ? `${fmtUsd(dayBudget.totalUsd)} / $400` : escapeHtml(day.budgetRangeLabel)}</span>
        </div>
      </div>
    </div>
  `;

  const alertHtml = day.keyAlert
    ? `
      <div class="alert-box alert-${day.keyAlert.type}">
        <strong>${escapeHtml(day.keyAlert.title)}</strong>
        <span>${escapeHtml(day.keyAlert.text)}</span>
      </div>
    `
    : "";

  const weatherImplication = `
    <div class="card" style="padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
      <div style="font-size:13px;color:var(--ink-muted);">
        <strong style="color:var(--ink);">Weather plan (${escapeHtml(w.summary)}):</strong> ${escapeHtml(w.implication)}
      </div>
      <button type="button" class="btn btn-map btn-sm" data-map-day="${day.id}">View ${day.shortLabel} Pins ↗</button>
    </div>
  `;

  const stopsHtml = day.schedule
    .map((stop) => {
      const pin = stop.mapPinId ? getPinById(stop.mapPinId) : null;
      const altPin = stop.altMapPinId ? getPinById(stop.altMapPinId) : null;
      const chkId = STOP_TO_CHECKLIST[stop.id];
      const isDone = chkId ? Boolean(state.checklist[chkId]) : false;

      const isMusicDinner = stop.category === "music-dinner";

      return `
        <article class="stop-card ${stop.isCritical ? "is-critical" : ""} ${stop.isAdultOnly ? "is-adult" : ""} ${isMusicDinner ? "is-music-dinner" : ""}">
          <div class="stop-head">
            <div class="stop-time-group">
              <span class="stop-time-pill">${escapeHtml(stop.displayTime)}</span>
              ${stop.duration ? `<span class="stop-duration">${escapeHtml(stop.duration)}</span>` : ""}
              ${stop.isCritical ? `<span class="tag-pill tag-critical">Priority</span>` : ""}
              ${isMusicDinner ? `<span class="tag-pill tag-music">🎶 Live Music</span>` : ""}
              ${stop.isAdultOnly ? `<span class="tag-pill tag-adult">18+ Adults</span>` : ""}
            </div>
            ${stop.costNote ? `<span class="tag-pill tag-cost">${escapeHtml(stop.costNote)}</span>` : ""}
          </div>

          <h3 class="stop-title">${escapeHtml(stop.title)}</h3>
          <p class="stop-summary">${escapeHtml(stop.summary)}</p>

          ${
            stop.mobility
              ? `<div class="stop-callout callout-mobility"><strong>Pacing &amp; Accessibility:</strong> ${escapeHtml(stop.mobility)}</div>`
              : ""
          }
          ${
            stop.bookingNote
              ? `<div class="stop-callout callout-booking"><strong>Booking &amp; Verification:</strong> ${escapeHtml(stop.bookingNote)}</div>`
              : ""
          }
          ${
            stop.fallback
              ? `<div class="stop-callout callout-fallback"><strong>Fallback Plan:</strong> ${escapeHtml(stop.fallback)}</div>`
              : ""
          }

          <div class="stop-actions">
            ${
              pin
                ? `<a class="btn btn-map btn-sm" href="${googleMapsUrl(pin.lat, pin.lng)}" target="_blank" rel="noopener">📍 Google Maps</a>
                   <button type="button" class="btn btn-sm" data-focus-pin="${pin.id}" data-focus-day="${day.id}">On Map</button>`
                : ""
            }
            ${
              altPin
                ? `<a class="btn btn-sm" href="${googleMapsUrl(altPin.lat, altPin.lng)}" target="_blank" rel="noopener">Alt Pin: ${escapeHtml(altPin.name.split("(")[0].trim())} ↗</a>`
                : ""
            }
            ${
              stop.officialLink
                ? `<a class="btn btn-sm" href="${stop.officialLink.url}" target="_blank" rel="noopener">Official Site ↗</a>`
                : ""
            }
            <button type="button" class="btn btn-sm btn-ghost" data-share-stop="${stop.id}" data-share-day="${day.id}">Share</button>
            ${
              chkId
                ? `<button type="button" class="btn btn-sm ${isDone ? "btn-primary" : ""}" data-quick-check="${chkId}">${isDone ? "✓ Done" : "Mark Done"}</button>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");

  // Extra rich modules by day:
  // Fri & Sun -> Family Live-Music Dinner Picker; Sat -> After-Dark 18+ Nightlife Picker + Asian-side Dinner Picks
  let extraModule = "";
  if (day.id === "fri" || day.id === "sun") {
    extraModule = renderLiveMusicDinnerModule(day.id);
  } else if (day.id === "sat") {
    extraModule = renderNightlifeModule() + renderLiveMusicDinnerModule("sat");
  }

  const footerNav = `
    <div class="day-nav-footer">
      ${prevDay ? `<button type="button" class="btn" data-select-day="${prevDay.id}">← ${prevDay.shortLabel}</button>` : `<button type="button" class="btn" data-select-day="overview">← Overview</button>`}
      ${nextDay ? `<button type="button" class="btn btn-primary" data-select-day="${nextDay.id}">${nextDay.shortLabel} →</button>` : `<button type="button" class="btn btn-primary" data-goto-tab="budget">Review Budget →</button>`}
    </div>
  `;

  return `
    ${heroHtml}
    ${alertHtml}
    ${weatherImplication}
    <div class="timeline">${stopsHtml}</div>
    ${extraModule}
    ${footerNav}
  `;
}

function renderLiveMusicDinnerModule(dayId) {
  const introText =
    dayId === "fri"
      ? "Tonight's walk ends right in Beyoğlu — Galata Meyhanesi (unplugged acoustic live fasıl since 1992) is steps off lower İstiklal! Call NOW for a 7:30 PM family table for 7."
      : dayId === "sat"
        ? "If you kept Friday casual and want your live-music family dinner on the Asian Side tonight instead, Ziyade Fasıl & Saki Balık are right in Kadıköy!"
        : "If you haven't done your live-music dinner yet, finish the trip on a high note tonight! Confirm Sunday live-music hours when calling.";

  return `
    <section class="music-dinner-panel" aria-label="Family live music dinner picks">
      <div class="nightlife-header">
        <div class="music-dinner-eyebrow">🎶 All 3 Generations · Live Turkish Music (Fasıl)</div>
        <h3 class="nightlife-title">Fun Family Live-Music Dinner Picks</h3>
        <p class="nightlife-desc" style="color:#E8D5C0;">
          ${introText} Dinner food is excluded from the $400/day sightseeing cap (verify any set-menu or live-music fee when reserving).
        </p>
      </div>
      <div class="night-grid">
        ${LIVE_MUSIC_DINNERS.map((v) => {
          const isPicked = state.budget.liveMusicVenueId === v.id;
          const pin = v.mapPinId ? getPinById(v.mapPinId) : null;
          return `
            <div class="music-dinner-card ${isPicked ? "is-selected" : ""}">
              <div class="night-card-top">
                <span class="music-dinner-badge">${escapeHtml(v.badge)}</span>
              </div>
              <h4 class="night-name">${escapeHtml(v.name)}</h4>
              <div class="night-meta" style="color:#E8D5C0;">📍 ${escapeHtml(v.area)}</div>
              <div class="night-price">✨ ${escapeHtml(v.bestNight)}</div>
              <p class="night-meta" style="margin:0;color:#F3E6D8;">${escapeHtml(v.vibe)}</p>
              <div class="night-note" style="color:#F5DFC6;"><strong>Family Tip:</strong> ${escapeHtml(v.familyTip)}</div>
              <div class="night-actions">
                <a class="btn-on-dark is-solid" style="min-height:36px;padding:0 11px;font-size:12px;" href="tel:${escapeHtml(v.tel)}">📞 Call ${escapeHtml(v.phone)}</a>
                ${pin ? `<a class="btn-on-dark" style="min-height:36px;padding:0 10px;font-size:12px;" href="${googleMapsUrl(pin.lat, pin.lng)}" target="_blank" rel="noopener">Maps ↗</a>` : ""}
                ${v.url ? `<a class="btn-on-dark" style="min-height:36px;padding:0 10px;font-size:12px;" href="${v.url}" target="_blank" rel="noopener">${escapeHtml(v.linkLabel)} ↗</a>` : ""}
                <button type="button" class="btn-night-select" data-pick-dinner="${v.id}">${isPicked ? "★ Top Pick" : "Shortlist"}</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderNightlifeModule() {
  return `
    <section class="nightlife-panel" aria-label="Adults-only nightlife options">
      <div class="nightlife-header">
        <div class="nightlife-eyebrow">🌙 Adults-Only After Dark · 18+ · Pick One Option</div>
        <h3 class="nightlife-title">Istanbul Nightlife Picker (3 Adult Siblings)</h3>
        <p class="nightlife-desc">These are <strong>alternatives, not consecutive stops</strong>, and <strong>none are booked yet</strong>. Grandparents &amp; kids stay in only with an agreed supervision arrangement. Picking an option syncs directly to your Budget Tracker without double-counting.</p>
      </div>
      <div class="night-grid">
        ${NIGHTLIFE_OPTIONS.map((opt) => {
          const isSelected = state.budget.nightlifeId === opt.id;
          const pin = opt.mapPinId ? getPinById(opt.mapPinId) : null;
          const badgeClass = !opt.verified ? "is-unverified" : opt.targetDayId === "fri" ? "is-friday" : "";

          return `
            <div class="night-card ${isSelected ? "is-selected" : ""}">
              <div class="night-card-top">
                <span class="night-badge ${badgeClass}">${escapeHtml(opt.badge)}</span>
                <span class="night-age">${escapeHtml(opt.ageRestriction)}</span>
              </div>
              <h4 class="night-name">${escapeHtml(opt.name)}</h4>
              <div class="night-meta">📅 ${escapeHtml(opt.day)} · 📍 ${escapeHtml(opt.venue)}</div>
              <div class="night-price">🎟 ${escapeHtml(opt.priceSummary)}</div>
              <p class="night-meta" style="margin:0;">${escapeHtml(opt.vibe)}</p>
              <div class="night-note">${escapeHtml(opt.bookingNote)}</div>
              <div class="night-actions">
                <button type="button" class="btn-night-select" data-pick-nightlife="${opt.id}">
                  ${isSelected ? "✓ Active in Budget" : "Choose for Budget"}
                </button>
                ${
                  opt.officialLink
                    ? `<a class="btn-on-dark" style="min-height:36px;padding:0 10px;font-size:12px;" href="${opt.officialLink.url}" target="_blank" rel="noopener">${escapeHtml(opt.officialLink.label)} ↗</a>`
                    : ""
                }
                ${
                  pin
                    ? `<a class="btn-on-dark" style="min-height:36px;padding:0 10px;font-size:12px;" href="${googleMapsUrl(pin.lat, pin.lng)}" target="_blank" rel="noopener">Maps ↗</a>`
                    : `<span class="night-age" style="align-self:center;opacity:0.75;">No map pin (unverified)</span>`
                }
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

/* ---------- Render: MAP TAB ---------- */
function renderMapTab() {
  const container = document.getElementById("tab-map");
  const filter = state.mapFilterDay;
  const filteredPins = filter === "all" ? MAP_PINS : MAP_PINS.filter((p) => p.day === filter);
  const dayColorMap = Object.fromEntries(DAYS.map((d) => [d.id, d.color]));
  const typeLabelMap = { attraction: "Attraction", ferry: "Ferry Pier", transit: "Transit", dinner: "🎶 Live-Music Dinner", nightlife: "18+ Nightlife" };

  container.innerHTML = `
    <div class="section-head" style="margin-top:2px;">
      <div>
        <h2 class="section-title">Interactive Trip Map</h2>
        <span class="section-sub">Verified coordinates · tap any pin for real Google/Apple Maps routing</span>
      </div>
      <button type="button" class="btn btn-sm" data-open-stay-modal>${state.stay.name ? "Edit Home Base" : "+ Set Home Base"}</button>
    </div>

    <div class="day-strip" style="margin-bottom:10px;">
      <button type="button" class="day-chip ${filter === "all" ? "is-active" : ""}" data-map-filter="all">All (${MAP_PINS.length})</button>
      ${DAYS.map((d) => {
        const cnt = MAP_PINS.filter((p) => p.day === d.id).length;
        return `<button type="button" class="day-chip ${filter === d.id ? "is-active" : ""}" data-map-filter="${d.id}">${d.shortLabel} (${cnt})</button>`;
      }).join("")}
    </div>

    <div class="map-shell">
      <div id="istanbulMap"></div>
      <div class="map-legend">
        <span class="legend-item"><span class="legend-dot" style="background:#0F4C5C"></span>Fri (Day 1)</span>
        <span class="legend-item"><span class="legend-dot" style="background:#C95D3E"></span>Sat (Day 2)</span>
        <span class="legend-item"><span class="legend-dot" style="background:#1D5B8B"></span>Sun (Day 3)</span>
        <span class="legend-item"><span class="legend-dot" style="background:#C87E22"></span>🎶 Music Dinner</span>
        <span class="legend-item"><span class="legend-dot" style="background:#171326"></span>♪ 18+ Nightlife</span>
        ${state.stay.lat ? `<span class="legend-item"><span class="legend-dot" style="background:#2E7D6F"></span>⌂ Home Base</span>` : ""}
      </div>
    </div>

    <p class="form-hint" style="margin-bottom:12px;">
      Note: Straight-line routes are intentionally omitted because crossing the Bosphorus &amp; Golden Horn depends on live ferries, funiculars, and hills. DJ Alican (unverified venue) has no map pin.
    </p>

    <div class="pin-list">
      ${
        state.stay.lat
          ? `
          <div class="pin-row" style="border-color:var(--saffron);background:var(--saffron-soft);">
            <div class="pin-row-info">
              <div class="pin-row-title">⌂ ${escapeHtml(state.stay.name || "Home Base")} <span class="check-day">Stay</span></div>
              <p class="pin-row-note">${escapeHtml(STAY_PRESETS[state.stay.preset]?.label || state.stay.address || "Saved on this phone")}</p>
            </div>
            <div class="pin-row-actions">
              <a class="btn btn-primary btn-sm" href="${getStayMapsUrl()}" target="_blank" rel="noopener">Navigate ↗</a>
            </div>
          </div>`
          : ""
      }
      ${filteredPins
        .map((p) => {
          const dayObj = DAYS.find((d) => d.id === p.day);
          const color = p.type === "nightlife" ? "#171326" : p.type === "dinner" ? "#C87E22" : dayColorMap[p.day] || "#0F4C5C";
          return `
            <div class="pin-row">
              <div class="pin-row-info">
                <div class="pin-row-title">
                  <span class="legend-dot" style="background:${color};flex-shrink:0;"></span>
                  <span>${escapeHtml(p.name)}</span>
                  <span class="check-day">${escapeHtml(dayObj?.shortLabel || "")} · ${typeLabelMap[p.type]}</span>
                </div>
                <p class="pin-row-note">${escapeHtml(p.note)}</p>
              </div>
              <div class="pin-row-actions">
                <a class="btn btn-map btn-sm" href="${googleMapsUrl(p.lat, p.lng)}" target="_blank" rel="noopener">Google</a>
                <a class="btn btn-sm" href="${appleMapsUrl(p.lat, p.lng, p.name)}" target="_blank" rel="noopener">Apple</a>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;

  initOrUpdateMap(filteredPins);
}

function initOrUpdateMap(pins, focusPinId = null) {
  const mapEl = document.getElementById("istanbulMap");
  if (!mapEl) return;

  if (typeof window.L === "undefined") {
    mapEl.innerHTML = `
      <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;color:var(--ink-muted);">
        <strong style="color:var(--ink);margin-bottom:6px;">Interactive tiles unavailable offline</strong>
        <span>All verified Google Maps &amp; Apple Maps pin links below still work directly on your phone!</span>
      </div>
    `;
    return;
  }

  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
  }

  leafletMap = window.L.map("istanbulMap", {
    zoomControl: true,
    scrollWheelZoom: false
  }).setView([41.022, 28.98], 12);

  const primaryTiles = window.L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
  });
  let switchedToOsm = false;
  primaryTiles.on("tileerror", () => {
    if (switchedToOsm || !leafletMap) return;
    switchedToOsm = true;
    leafletMap.removeLayer(primaryTiles);
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(leafletMap);
  });
  primaryTiles.addTo(leafletMap);

  markerLayer = window.L.layerGroup().addTo(leafletMap);
  const dayColorMap = Object.fromEntries(DAYS.map((d) => [d.id, d.color]));
  const iconGlyph = { attraction: "★", ferry: "⚓", transit: "T", dinner: "♫", nightlife: "♪" };
  const bounds = [];
  let focusMarker = null;

  pins.forEach((p) => {
    const bg = p.type === "nightlife" ? "#171326" : p.type === "dinner" ? "#C87E22" : dayColorMap[p.day] || "#0F4C5C";
    const icon = window.L.divIcon({
      className: "",
      html: `<div class="custom-pin" style="background:${bg};"><span>${iconGlyph[p.type] || "•"}</span></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 28],
      popupAnchor: [0, -28]
    });

    const dayLabel = DAYS.find((d) => d.id === p.day)?.shortLabel || "";
    const popupHtml = `
      <div style="font-family:var(--font-sans);min-width:190px;">
        <div style="font-size:11px;font-weight:800;color:${bg};text-transform:uppercase;">${escapeHtml(dayLabel)} · ${escapeHtml(p.type)}</div>
        <div style="font-size:14px;font-weight:800;margin:2px 0 4px;">${escapeHtml(p.name)}</div>
        <div style="font-size:12px;color:#52616B;margin-bottom:8px;">${escapeHtml(p.note)}</div>
        <div style="display:flex;gap:8px;">
          <a href="${googleMapsUrl(p.lat, p.lng)}" target="_blank" rel="noopener" style="font-weight:700;font-size:12px;color:#0F4C5C;">Google Maps ↗</a>
          <a href="${appleMapsUrl(p.lat, p.lng, p.name)}" target="_blank" rel="noopener" style="font-weight:700;font-size:12px;color:#1D5B8B;">Apple Maps ↗</a>
        </div>
      </div>
    `;

    const marker = window.L.marker([p.lat, p.lng], { icon }).bindPopup(popupHtml);
    marker.addTo(markerLayer);
    bounds.push([p.lat, p.lng]);

    if (focusPinId && p.id === focusPinId) {
      focusMarker = marker;
    }
  });

  if (state.stay.lat && state.stay.lng) {
    const stayIcon = window.L.divIcon({
      className: "",
      html: `<div class="custom-pin" style="background:#D98C36;"><span>⌂</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30]
    });
    window.L.marker([state.stay.lat, state.stay.lng], { icon: stayIcon })
      .bindPopup(`<strong>⌂ ${escapeHtml(state.stay.name || "Home Base")}</strong><br/><a href="${getStayMapsUrl()}" target="_blank" rel="noopener">Directions Back to Stay ↗</a>`)
      .addTo(markerLayer);
    bounds.push([state.stay.lat, state.stay.lng]);
  }

  if (focusMarker) {
    leafletMap.setView(focusMarker.getLatLng(), 15);
    setTimeout(() => focusMarker.openPopup(), 250);
  } else if (bounds.length > 0) {
    leafletMap.fitBounds(bounds, { padding: [32, 32], maxZoom: 14 });
  }

  setTimeout(() => leafletMap?.invalidateSize(), 120);
}

/* ---------- Render: BUDGET TAB ---------- */
function renderBudgetTab() {
  const container = document.getElementById("tab-budget");
  const b = state.budget;
  const calc = computeBudget();
  const threeDayPct = Math.min(100, Math.round((calc.threeDayTotal / TRIP_META.threeDayCapUsd) * 100));
  const threeDayRemaining = TRIP_META.threeDayCapUsd - calc.threeDayTotal;

  container.innerHTML = `
    <div class="budget-summary-card">
      <div class="budget-big-row">
        <div>
          <div class="now-kicker">3 Sightseeing Days (Fri–Sun · 7 Travelers)</div>
          <div class="budget-big-num">${fmtUsd(calc.threeDayTotal)} <span style="font-size:16px;font-weight:600;opacity:0.78;">/ $1,200</span></div>
        </div>
        <div class="budget-sub-try">≈ ${fmtTry(calc.threeDayTotal)}</div>
      </div>
      <div class="meter">
        <div class="meter-fill ${calc.threeDayTotal > 1200 || calc.anyDayOverCap ? "is-over" : threeDayPct > 90 ? "is-warn" : ""}" style="width:${threeDayPct}%"></div>
      </div>
      <p style="margin:0;font-size:12.5px;color:rgba(255,255,255,0.88);">
        ${
          calc.anyDayOverCap
            ? "⚠️ One or more individual days exceed the strict $400 daily cap — adjust below!"
            : `${threeDayRemaining >= 0 ? `${fmtUsd(threeDayRemaining)} combined cushion` : `${fmtUsd(Math.abs(threeDayRemaining))} over 3-day ceiling`}. Independent $400 cap applies to each day individually. Food (incl. live-music dinner), lodging & Monday airport travel excluded.`
        }
      </p>
    </div>

    <!-- Interactive Scenarios -->
    <div class="card">
      <div class="section-head" style="margin:0 0 10px;">
        <h2 class="section-title" style="font-size:18px;">Live Scenario Controls</h2>
        <button type="button" class="btn btn-sm" id="resetActualsBtn">Clear Actuals</button>
      </div>
      <div class="budget-controls">
        <div class="seg-group">
          <div class="seg-label">The Underground — Basilica Cistern Placement (Must-Do!)</div>
          <div class="seg-buttons">
            <button type="button" class="seg-btn ${b.cisternPlan === "sun-basilica" ? "is-active" : ""}" data-set-cistern="sun-basilica">Sun 10:30 AM ($306 · Default)</button>
            <button type="button" class="seg-btn ${b.cisternPlan === "fri-basilica" ? "is-active" : ""}" data-set-cistern="fri-basilica">Fri 4:45 PM Next to Blue Mosque ($306)</button>
            <button type="button" class="seg-btn ${b.cisternPlan === "sun-serefiye" ? "is-active" : ""}" data-set-cistern="sun-serefiye">Sun Şerefiye Fallback ($122)</button>
          </div>
        </div>

        <div class="seg-group">
          <div class="seg-label">Optional Sunday Add-On (Only fits under $400 if doing Cistern on Friday!)</div>
          <div class="seg-buttons">
            <button type="button" class="seg-btn ${b.sunOptionalAddon === "none" ? "is-active" : ""}" data-set-sun-addon="none">None ($0)</button>
            <button type="button" class="seg-btn ${b.sunOptionalAddon === "topkapi-2" ? "is-active" : ""}" data-set-sun-addon="topkapi-2">Topkapı w/ 2 ISIC ($287)</button>
            <button type="button" class="seg-btn ${b.sunOptionalAddon === "topkapi-0" ? "is-active" : ""}" data-set-sun-addon="topkapi-0">Topkapı Full ($374)</button>
            <button type="button" class="seg-btn ${b.sunOptionalAddon === "koc-2" ? "is-active" : ""}" data-set-sun-addon="koc-2">Rahmi Koç Museum ($117)</button>
          </div>
        </div>

        <div class="seg-group">
          <div class="seg-label">Adults-Only Party Choice (Never Double-Counted)</div>
          <div class="seg-buttons">
            <button type="button" class="seg-btn ${b.nightlifeId === "babylon-sat" ? "is-active" : ""}" data-pick-nightlife="babylon-sat">Sat Babylon (Default)</button>
            <button type="button" class="seg-btn ${b.nightlifeId === "360-istanbul" ? "is-active" : ""}" data-pick-nightlife="360-istanbul">Sat 360 Rooftop</button>
            <button type="button" class="seg-btn ${b.nightlifeId === "babylon-fri" ? "is-active" : ""}" data-pick-nightlife="babylon-fri">Fri Klas Pop</button>
            <button type="button" class="seg-btn ${b.nightlifeId === "none" ? "is-active" : ""}" data-pick-nightlife="none">Skip Party</button>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:6px;border-top:1px solid var(--surface-alt);flex-wrap:wrap;">
          <div>
            <div class="seg-label">Planning FX Rate (₺ per $1 USD)</div>
            <div class="form-hint">Default ₺51.45 planning assumption — edit with live card rate</div>
          </div>
          <div class="actual-input-wrap">
            <span>₺</span>
            <input type="number" inputmode="decimal" step="0.1" min="1" id="fxRateInput" class="actual-input" value="${escapeHtml(b.fxRate)}" aria-label="TRY per USD exchange rate" />
          </div>
        </div>
      </div>
    </div>

    <!-- Independent Daily Cap Cards -->
    <div class="section-head">
      <h2 class="section-title">Daily $400 Caps (Editable Actuals)</h2>
      <span class="section-sub">Type real USD spent in right box</span>
    </div>

    ${calc.daysBudget
      .map((d) => {
        const pct = Math.min(100, Math.round((d.totalUsd / d.capUsd) * 100));
        const capCls = d.overCap ? "cap-over" : d.remainingUsd <= 25 ? "cap-tight" : "cap-ok";
        const capText = d.overCap
          ? `OVER CAP +${fmtUsd(Math.abs(d.remainingUsd))}`
          : `${fmtUsd(d.remainingUsd)} left of $400`;

        return `
          <div class="budget-day-card ${d.overCap ? "is-over-cap" : ""}">
            <div class="budget-day-head">
              <div>
                <h3 style="margin:0;font-size:16px;font-weight:800;">${escapeHtml(d.title)}</h3>
                <div style="font-family:var(--font-mono);font-size:12px;color:var(--ink-muted);">
                  ${fmtUsd(d.totalUsd)} · ≈ ${fmtTry(d.totalUsd)}
                </div>
              </div>
              <span class="cap-badge ${capCls}">${capText}</span>
            </div>
            <div class="meter day-meter">
              <div class="meter-fill ${d.overCap ? "is-over" : d.remainingUsd <= 25 ? "is-warn" : ""}" style="width:${pct}%"></div>
            </div>
            ${
              d.overCap
                ? `<p style="margin:4px 0 8px;font-size:12.5px;font-weight:700;color:var(--danger);">⚠️ Breaches the $400 daily limit! Trim taxis/extras or switch an option rather than borrowing from another day.</p>`
                : ""
            }
            ${d.lines
              .map(
                (l) => `
              <div class="budget-line">
                <div>
                  <div style="font-weight:700;">${escapeHtml(l.label)}</div>
                  ${l.note ? `<div style="font-size:11.5px;color:var(--ink-soft);">${escapeHtml(l.note)}</div>` : ""}
                </div>
                <div class="budget-line-est">
                  <div>Est. ${fmtUsd(l.estUsd)}</div>
                  <div style="font-size:11px;">${fmtTry(l.estUsd)}</div>
                </div>
                <label class="actual-input-wrap" title="Enter actual USD spent">
                  <span>$</span>
                  <input type="number" inputmode="decimal" min="0" step="1" class="actual-input" data-actual-id="${l.id}" placeholder="${l.estUsd}" value="${escapeHtml(l.actualUsd)}" />
                </label>
              </div>
            `
              )
              .join("")}
          </div>
        `;
      })
      .join("")}

    <!-- Monday Travel Day Card -->
    <div class="budget-day-card" style="border-style:dashed;">
      <div class="budget-day-head">
        <div>
          <span class="eyebrow" style="color:var(--sage);">Travel Day · No Sightseeing</span>
          <h3 style="margin:2px 0 0;font-size:16px;font-weight:800;">Mon, Dec 28 — Airport Departure Only</h3>
        </div>
        <span class="cap-badge cap-ok">$0 sightseeing</span>
      </div>
      <p class="form-hint" style="margin:8px 0 0;">Airport transfer (licensed van or 2 taxis for 7 + luggage) is tracked outside the sightseeing cap.</p>
    </div>
  `;
}

/* ---------- Render: CHECKLIST TAB ---------- */
function renderChecklistTab() {
  const container = document.getElementById("tab-checklist");

  const mandatoryItems = CHECKLIST_GROUPS.filter((g) => !g.isPreCompleted && !g.isOptional).flatMap((g) => g.items);
  const doneMandatory = mandatoryItems.filter((i) => state.checklist[i.id]).length;

  const preItems = CHECKLIST_GROUPS.find((g) => g.isPreCompleted).items;
  const donePre = preItems.filter((i) => state.checklist[i.id]).length;

  const optItems = CHECKLIST_GROUPS.find((g) => g.isOptional).items;
  const doneOpt = optItems.filter((i) => state.checklist[i.id]).length;

  const pct = Math.round((doneMandatory / mandatoryItems.length) * 100);

  container.innerHTML = `
    <div class="progress-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <span class="eyebrow">Saved on this phone</span>
          <h2 class="section-title" style="margin-top:2px;">Istanbul Experience Checklist</h2>
        </div>
        <button type="button" class="btn btn-sm" id="resetChecklistBtn">Reset</button>
      </div>
      <div class="meter day-meter" style="margin-top:12px;">
        <div class="meter-fill" style="width:${pct}%;"></div>
      </div>
      <div class="progress-stats">
        <div class="stat-box">
          <div class="stat-num">${doneMandatory}/${mandatoryItems.length}</div>
          <div class="stat-lbl">New Stops (${pct}%)</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${donePre}/${preItems.length}</div>
          <div class="stat-lbl">Already Done</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${doneOpt}/${optItems.length}</div>
          <div class="stat-lbl">Optional</div>
        </div>
      </div>
    </div>

    ${CHECKLIST_GROUPS.map(
      (grp) => `
      <div class="card" style="${grp.isOptional ? "border-style:dashed;" : ""}">
        <div class="section-head" style="margin:0 0 10px;">
          <h3 style="margin:0;font-size:16px;font-weight:800;">${escapeHtml(grp.title)}</h3>
        </div>
        <div class="check-list">
          ${grp.items
            .map((item) => {
              const checked = Boolean(state.checklist[item.id]);
              return `
                <label class="check-row ${checked ? "is-checked" : ""}">
                  <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
                  <span class="check-label">${escapeHtml(item.label)}</span>
                  ${item.day ? `<span class="check-day">${escapeHtml(item.day)}</span>` : `<span class="check-day">Prior</span>`}
                </label>
              `;
            })
            .join("")}
        </div>
      </div>
    `
    ).join("")}
  `;
}

/* ---------- Render: HANDY & BOOKINGS TAB ---------- */
function getBookingEffectiveStatus(id) {
  if (state.bookingDone[id]) return "confirmed";
  return LIVE_UPDATES.bookingStatuses[id]?.status || "unconfirmed";
}

function getUnconfirmedBookingsCount() {
  return BOOKINGS_LIST.filter((b) => b.priority === "High" && getBookingEffectiveStatus(b.id) !== "confirmed").length;
}

function renderHandyTab() {
  const container = document.getElementById("tab-handy");

  container.innerHTML = `
    <div class="section-head" style="margin-top:2px;">
      <div>
        <h2 class="section-title">Bookings &amp; Official Links</h2>
        <span class="section-sub">Links verified ${TRIP_META.linksVerifiedDate} · availability &amp; fares unconfirmed until booked</span>
      </div>
    </div>

    ${BOOKINGS_LIST.map((b) => {
      const status = getBookingEffectiveStatus(b.id);
      const isConf = status === "confirmed";
      const liveNote = LIVE_UPDATES.bookingStatuses[b.id]?.note;

      return `
        <div class="booking-card ${isConf ? "is-confirmed" : ""}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="status-pill ${isConf ? "status-confirmed" : "status-unconfirmed"}">${isConf ? "✓ Checked / Booked" : `${b.priority} Priority · Unconfirmed`}</span>
            <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-soft);">${escapeHtml(b.day)}</span>
          </div>
          <h3 style="margin:0;font-size:15.5px;font-weight:800;">${escapeHtml(b.title)}</h3>
          <p class="form-hint">${escapeHtml(liveNote || b.details)}</p>
          <div class="stop-actions">
            ${b.url ? `<a class="btn btn-primary btn-sm" href="${b.url}" target="_blank" rel="noopener">${escapeHtml(b.linkLabel)} ↗</a>` : ""}
            ${b.secondaryUrl ? `<a class="btn btn-sm" href="${b.secondaryUrl}" target="_blank" rel="noopener">${escapeHtml(b.secondaryLabel)} ↗</a>` : ""}
            <button type="button" class="btn btn-sm" data-toggle-booking="${b.id}">
              ${isConf ? "Mark Unconfirmed" : "Mark Done (This Phone)"}
            </button>
          </div>
        </div>
      `;
    }).join("")}

    <!-- Emergency & 24h Pharmacy -->
    <div class="section-head">
      <h2 class="section-title">Emergency &amp; 24h Pharmacy</h2>
      <span class="section-sub">Tap to dial</span>
    </div>
    <div class="card">
      <div class="emergency-grid">
        ${PRACTICAL_GUIDE.emergency
          .map(
            (e) => `
          <a class="emergency-btn" href="tel:${escapeHtml(e.tel)}">
            <div>
              <div style="font-weight:800;font-size:14px;">${escapeHtml(e.label)}</div>
              <div style="font-size:12px;color:var(--ink-muted);">${escapeHtml(e.note)}</div>
            </div>
            <span class="emergency-num">${escapeHtml(e.number)}</span>
          </a>
        `
          )
          .join("")}
      </div>
      <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--surface-alt);">
        <div style="font-weight:800;font-size:14px;margin-bottom:4px;">💊 Pharmacies (Eczane &amp; 24h Nöbetçi Eczane)</div>
        <p class="form-hint" style="margin-bottom:9px;">${escapeHtml(PRACTICAL_GUIDE.pharmacyTip)}</p>
        <a class="btn btn-map btn-sm" href="${googleMapsSearchUrl("nöbetçi eczane Istanbul")}" target="_blank" rel="noopener">Find Open Nöbetçi Eczane on Maps ↗</a>
      </div>
    </div>

    <!-- Istanbulkart & Transit -->
    <div class="section-head">
      <h2 class="section-title">Istanbulkart, Ferries &amp; Taxis</h2>
    </div>
    <div class="card">
      <h3 style="margin:0 0 8px;font-size:15px;">Istanbulkart Rules (7 Travelers)</h3>
      <ul class="bullet-list" style="margin-bottom:14px;">
        ${PRACTICAL_GUIDE.istanbulkart.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
      </ul>
      <h3 style="margin:0 0 8px;font-size:15px;">Taxis, Vans &amp; Traffic</h3>
      <ul class="bullet-list">
        ${PRACTICAL_GUIDE.taxisAndTransit.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
      </ul>
      <div class="stop-actions" style="margin-top:12px;">
        <a class="btn btn-sm" href="https://sehirhatlari.istanbul" target="_blank" rel="noopener">Şehir Hatları Ferries ↗</a>
        <a class="btn btn-sm" href="https://www.metro.istanbul" target="_blank" rel="noopener">Metro İstanbul Status ↗</a>
      </div>
    </div>

    <!-- Accessibility & Pacing -->
    <div class="section-head">
      <h2 class="section-title">Grandparent Pacing &amp; Accessibility</h2>
    </div>
    <div class="card">
      <ul class="bullet-list">
        ${PRACTICAL_GUIDE.mobilityAndPacing.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
      </ul>
    </div>

    <!-- Turkish Phrases -->
    <div class="section-head">
      <h2 class="section-title">Handy Turkish Phrases</h2>
      <span class="section-sub">Tap any card for big screen</span>
    </div>
    <div class="phrase-grid">
      ${PRACTICAL_GUIDE.phrases
        .map(
          (p, i) => `
        <button type="button" class="phrase-card" data-phrase-idx="${i}">
          <span class="phrase-tr">${escapeHtml(p.tr)}</span>
          <span class="phrase-pron">${escapeHtml(p.pron)}</span>
          <span class="phrase-en">${escapeHtml(p.en)}</span>
        </button>
      `
        )
        .join("")}
    </div>

    <!-- Intentional Omissions -->
    <div class="section-head">
      <h2 class="section-title">Why We Skipped These</h2>
    </div>
    <div class="card">
      <ul class="bullet-list">
        ${PRACTICAL_GUIDE.omissions
          .map((o) => `<li><strong>${escapeHtml(o.item)}:</strong> ${escapeHtml(o.why)}</li>`)
          .join("")}
      </ul>
    </div>

    <p class="form-hint" style="text-align:center;margin:18px 0 8px;">
      Istanbul: Four Days, Two Continents · Planning brief Dec 24–28, 2026.<br/>
      All schedules, prices &amp; availability are planning proposals — verify live with official providers.
    </p>
  `;
}

/* ---------- Navigation & Shell Updates ---------- */
function switchTab(tabId, { focusPinId = null } = {}) {
  state.activeTab = tabId;
  saveState();

  document.querySelectorAll(".tab-panel").forEach((el) => {
    const active = el.id === `tab-${tabId}`;
    el.hidden = !active;
    el.classList.toggle("is-active", active);
  });

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.tab === tabId);
  });

  if (tabId === "plan") renderPlanTab();
  if (tabId === "map") {
    renderMapTab();
    if (focusPinId) {
      const pins = state.mapFilterDay === "all" ? MAP_PINS : MAP_PINS.filter((p) => p.day === state.mapFilterDay);
      initOrUpdateMap(pins, focusPinId);
    }
  }
  if (tabId === "budget") renderBudgetTab();
  if (tabId === "checklist") renderChecklistTab();
  if (tabId === "handy") renderHandyTab();

  updateTopbarAndBadges();
  window.scrollTo(0, 0);
}

function updateTopbarAndBadges() {
  const clockEl = document.getElementById("istanbulClock");
  if (clockEl) clockEl.textContent = getIstanbulNow().prettyClock;

  const curEl = document.getElementById("currencyLabel");
  if (curEl) {
    curEl.textContent = state.currencyMode === "both" ? "$ + ₺" : state.currencyMode === "usd" ? "$ USD" : "₺ TRY";
  }

  const stayBtn = document.getElementById("homeBaseOpenBtn");
  const stayTxt = document.getElementById("homeBaseBtnText");
  if (stayBtn && stayTxt) {
    if (state.stay.name || state.stay.preset) {
      stayBtn.classList.add("has-stay");
      const shortName = state.stay.name || STAY_PRESETS[state.stay.preset]?.label || "My Stay";
      stayTxt.textContent = shortName.length > 13 ? `${shortName.slice(0, 12)}…` : shortName;
    } else {
      stayBtn.classList.remove("has-stay");
      stayTxt.textContent = "Set Stay";
    }
  }

  const badge = document.getElementById("bookingsBadge");
  const openHigh = getUnconfirmedBookingsCount();
  if (badge) {
    badge.hidden = openHigh === 0;
    badge.textContent = String(openHigh);
  }
}

/* ---------- Home Base & Phrase Modals ---------- */
function openStayModal() {
  document.getElementById("stayPreset").value = state.stay.preset || "";
  document.getElementById("stayName").value = state.stay.name || "";
  document.getElementById("stayAddress").value = state.stay.address || "";
  document.getElementById("flightTime").value = state.stay.flightTime || "";
  document.getElementById("flightAirport").value = state.stay.flightAirport || "";
  updateAirportHint();
  document.getElementById("homeBaseModal").hidden = false;
}

function closeStayModal() {
  document.getElementById("homeBaseModal").hidden = true;
}

function updateAirportHint() {
  const ft = document.getElementById("flightTime").value;
  const ap = document.getElementById("flightAirport").value;
  const hint = document.getElementById("airportBufferHint");
  if (!hint) return;
  if (!ft) {
    hint.textContent = "Tip: Leave 3.5–4 hrs before international flights from central Istanbul to cover traffic + security.";
    return;
  }
  const [h, m] = ft.split(":").map(Number);
  const leaveTotal = Math.max(0, h * 60 + m - 240);
  const lh = String(Math.floor(leaveTotal / 60)).padStart(2, "0");
  const lm = String(leaveTotal % 60).padStart(2, "0");
  hint.textContent = `Suggested leave-by buffer: ~${lh}:${lm} (4 hrs before ${ft}${ap ? ` at ${ap}` : ""}). Do not cut airport travel close!`;
}

function openPhraseModal(idx) {
  const p = PRACTICAL_GUIDE.phrases[idx];
  if (!p) return;
  document.getElementById("phraseModalTr").textContent = p.tr;
  document.getElementById("phraseModalPron").textContent = p.pron;
  document.getElementById("phraseModalEn").textContent = p.en;
  document.getElementById("phraseModal").hidden = false;
}

/* ---------- Event Wiring ---------- */
function bindGlobalEvents() {
  // Primary nav tabs
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Brand logo → overview
  document.getElementById("brandHomeBtn").addEventListener("click", () => {
    state.selectedDay = "overview";
    switchTab("plan");
  });

  // Currency toggle
  document.getElementById("currencyToggleBtn").addEventListener("click", () => {
    const order = ["both", "usd", "try"];
    state.currencyMode = order[(order.indexOf(state.currencyMode) + 1) % order.length];
    saveState();
    updateTopbarAndBadges();
    if (state.activeTab === "plan") renderPlanTab();
    if (state.activeTab === "budget") renderBudgetTab();
    showToast(`Showing prices in ${state.currencyMode === "both" ? "USD + TRY" : state.currencyMode.toUpperCase()}`);
  });

  // Stay modal controls
  document.getElementById("homeBaseOpenBtn").addEventListener("click", openStayModal);
  document.getElementById("homeBaseCloseBtn").addEventListener("click", closeStayModal);
  document.getElementById("homeBaseModal").addEventListener("click", (e) => {
    if (e.target.id === "homeBaseModal") closeStayModal();
  });
  document.getElementById("flightTime").addEventListener("input", updateAirportHint);
  document.getElementById("flightAirport").addEventListener("change", updateAirportHint);

  document.getElementById("homeBaseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const presetKey = document.getElementById("stayPreset").value;
    const preset = STAY_PRESETS[presetKey] || null;
    state.stay = {
      preset: presetKey,
      name: document.getElementById("stayName").value.trim() || (preset ? preset.label : ""),
      address: document.getElementById("stayAddress").value.trim(),
      lat: preset ? preset.lat : null,
      lng: preset ? preset.lng : null,
      flightTime: document.getElementById("flightTime").value,
      flightAirport: document.getElementById("flightAirport").value
    };
    saveState();
    closeStayModal();
    updateTopbarAndBadges();
    if (state.activeTab === "plan") renderPlanTab();
    if (state.activeTab === "map") renderMapTab();
    showToast("Saved Home Base & departure on this phone!");
  });

  document.getElementById("clearStayBtn").addEventListener("click", () => {
    state.stay = { preset: "", name: "", address: "", lat: null, lng: null, flightTime: "", flightAirport: "" };
    saveState();
    closeStayModal();
    updateTopbarAndBadges();
    if (state.activeTab === "plan") renderPlanTab();
    if (state.activeTab === "map") renderMapTab();
    showToast("Home Base cleared.");
  });

  // Phrase modal
  document.getElementById("phraseCloseBtn").addEventListener("click", () => {
    document.getElementById("phraseModal").hidden = true;
  });
  document.getElementById("phraseModal").addEventListener("click", (e) => {
    if (e.target.id === "phraseModal") document.getElementById("phraseModal").hidden = true;
  });

  // Delegated clicks inside #appMain
  document.getElementById("appMain").addEventListener("click", (e) => {
    const target = e.target.closest("button");
    if (!target) return;

    if (target.id === "refreshWeatherBtn") {
      refreshLiveWeather(true);
      return;
    }
    if (target.dataset.selectDay || target.dataset.openDay) {
      state.selectedDay = target.dataset.selectDay || target.dataset.openDay;
      saveState();
      renderPlanTab();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (target.dataset.gotoTab) {
      switchTab(target.dataset.gotoTab);
      return;
    }
    if (target.hasAttribute("data-open-stay-modal")) {
      openStayModal();
      return;
    }
    if (target.dataset.mapDay) {
      state.mapFilterDay = target.dataset.mapDay;
      switchTab("map");
      return;
    }
    if (target.dataset.focusPin) {
      state.mapFilterDay = target.dataset.focusDay || "all";
      switchTab("map", { focusPinId: target.dataset.focusPin });
      return;
    }
    if (target.dataset.mapFilter) {
      state.mapFilterDay = target.dataset.mapFilter;
      saveState();
      renderMapTab();
      return;
    }
    if (target.dataset.shareStop) {
      const day = DAYS.find((d) => d.id === target.dataset.shareDay);
      const stop = day?.schedule.find((s) => s.id === target.dataset.shareStop);
      if (stop) {
        const pin = stop.mapPinId ? getPinById(stop.mapPinId) : null;
        const text = `📍 Istanbul Update (${day.shortLabel} · ${stop.displayTime}): ${stop.title} — ${stop.summary}`;
        shareOrCopy(stop.title, text, pin ? googleMapsUrl(pin.lat, pin.lng) : "");
      }
      return;
    }
    if (target.dataset.quickCheck) {
      const id = target.dataset.quickCheck;
      state.checklist[id] = !state.checklist[id];
      saveState();
      renderPlanTab();
      showToast(state.checklist[id] ? "Checked off in Checklist!" : "Unchecked.");
      return;
    }
    if (target.dataset.pickNightlife) {
      state.budget.nightlifeId = target.dataset.pickNightlife;
      saveState();
      if (state.activeTab === "plan") renderPlanTab();
      if (state.activeTab === "budget") renderBudgetTab();
      const picked = NIGHTLIFE_OPTIONS.find((n) => n.id === state.budget.nightlifeId);
      showToast(picked ? `Party choice set: ${picked.name.split("—")[0].trim()}` : "Party option cleared from budget");
      return;
    }
    if (target.dataset.setSunAddon !== undefined) {
      state.budget.sunOptionalAddon = target.dataset.setSunAddon;
      saveState();
      renderBudgetTab();
      return;
    }
    if (target.dataset.pickDinner) {
      state.budget.liveMusicVenueId = target.dataset.pickDinner;
      saveState();
      renderPlanTab();
      const picked = LIVE_MUSIC_DINNERS.find((v) => v.id === state.budget.liveMusicVenueId);
      showToast(picked ? `Shortlisted: ${picked.name}` : "Updated dinner pick");
      return;
    }
    if (target.dataset.setCistern) {
      state.budget.cisternPlan = target.dataset.setCistern;
      saveState();
      renderBudgetTab();
      return;
    }
    if (target.id === "resetActualsBtn") {
      state.budget.actuals = {};
      saveState();
      renderBudgetTab();
      showToast("Cleared actual spend entries.");
      return;
    }
    if (target.id === "resetChecklistBtn") {
      state.checklist = buildDefaultChecklist();
      saveState();
      renderChecklistTab();
      showToast("Checklist reset (4 prior landmarks kept checked).");
      return;
    }
    if (target.dataset.toggleBooking) {
      const id = target.dataset.toggleBooking;
      state.bookingDone[id] = !state.bookingDone[id];
      saveState();
      renderHandyTab();
      updateTopbarAndBadges();
      return;
    }
    if (target.dataset.phraseIdx !== undefined) {
      openPhraseModal(Number(target.dataset.phraseIdx));
    }
  });

  // Delegated input/change events (Checklist checkboxes + Budget inputs)
  document.getElementById("appMain").addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.checkId) {
      state.checklist[el.dataset.checkId] = el.checked;
      saveState();
      renderChecklistTab();
      return;
    }
    if (el.id === "fxRateInput") {
      const val = Number(el.value);
      if (val > 0) {
        state.budget.fxRate = val;
        saveState();
        renderBudgetTab();
      }
      return;
    }
    if (el.dataset.actualId) {
      const raw = el.value.trim();
      if (raw === "") {
        delete state.budget.actuals[el.dataset.actualId];
      } else {
        state.budget.actuals[el.dataset.actualId] = Math.max(0, Number(raw));
      }
      saveState();
      renderBudgetTab();
    }
  });
}

/* ---------- Boot ---------- */
function boot() {
  bindGlobalEvents();
  switchTab(state.activeTab || "plan");
  updateTopbarAndBadges();

  // Live Istanbul clock refresh every 30s
  setInterval(updateTopbarAndBadges, 30_000);

  // Opportunistic live weather refresh (keeps honest Dec 23 snapshot if offline/out-of-window)
  refreshLiveWeather(false);
}

boot();
