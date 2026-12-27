(function () {
  "use strict";
  const T = window.TRIP;
  const S = window.Store;
  const view = document.getElementById("view");

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const todayStr = () => ymd(new Date());
  function parseYmd(s) { const [y, m, d] = s.slice(0, 10).split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)); }
  function fmtDate(s, withDow = true) {
    const d = parseYmd(s);
    return (withDow ? DOW[d.getUTCDay()] + " " : "") + d.getUTCDate() + " " + MON[d.getUTCMonth()];
  }
  const fmtTime = s => s.slice(11, 16);
  const daysBetween = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 86400000);
  const placeById = id => T.places.find(p => p.id === id);
  const bookingById = id => T.bookings.find(b => b.id === id);
  function legById(id) {
    for (const b of T.bookings) for (const l of (b.legs || [])) if (l.id === id) return { leg: l, booking: b };
    return null;
  }
  const mapsQ = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const mapsLL = (lat, lon) => mapsQ(lat + "," + lon);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  function copy(text) {
    const done = () => toast("Copied: " + text);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, () => fallback());
    } else fallback();
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Copy failed"); }
      ta.remove();
    }
  }

  const ICON = {
    pin: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" class="ic"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>',
    up: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 15l6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 9l6 6 6-6"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plane: '<svg viewBox="0 0 24 24" class="ic"><path d="M10 14l-7-3 1-2 8 1 4-6h2l-2 7 5 1 1 2-6 1-3 5h-2l1-6z"/></svg>',
    bus: '<svg viewBox="0 0 24 24" class="ic"><rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M7 21v-3M17 21v-3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/></svg>',
    bed: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" class="ic"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    doc: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>'
  };

  function codeChip(label, value) {
    return `<button class="code" data-copy="${esc(value)}" type="button"><span class="code-label">${esc(label)}</span><span class="code-value">${esc(value)}</span>${ICON.copy}</button>`;
  }

  /* ---------- trip timing ---------- */
  function tripState() {
    const today = todayStr();
    const total = T.days.length;
    if (today < T.start) return { phase: "before", today, total, index: 0, daysLeft: daysBetween(today, T.start) };
    if (today > T.end) return { phase: "after", today, total, index: total - 1 };
    const idx = T.days.findIndex(d => d.date === today);
    return { phase: "during", today, total, index: idx < 0 ? 0 : idx };
  }
  const dayEdit = d => S.get("dayEdits." + d.date, {});
  const dayTitle = d => dayEdit(d).title || d.title;

  /* ---------- weather (Open-Meteo, free, no key) ---------- */
  const WMO = { 0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Fog", 48: "Fog",
    51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain",
    66: "Freezing rain", 67: "Freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
    80: "Light showers", 81: "Showers", 82: "Heavy showers", 85: "Snow showers", 86: "Snow showers",
    95: "Thunderstorm", 96: "Thunderstorm, hail", 99: "Thunderstorm, hail" };
  const wCache = {};
  function fetchWeather(lat, lon) {
    const k = lat.toFixed(2) + "," + lon.toFixed(2);
    if (wCache[k] && Date.now() - wCache[k].t < 15 * 60000) return Promise.resolve(wCache[k].data);
    if (!navigator.onLine) return Promise.reject(new Error("offline"));
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
      "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m" +
      "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&timezone=auto&forecast_days=3";
    return fetch(url).then(r => { if (!r.ok) throw new Error("weather"); return r.json(); })
      .then(data => { wCache[k] = { t: Date.now(), data }; return data; });
  }
  function weatherHtml(label, w) {
    const c = w.current, d = w.daily;
    const days = d.time.map((t, i) => `<div class="wday"><span>${i === 0 ? "Today" : DOW[parseYmd(t).getUTCDay()]}</span>
      <span>${Math.round(d.temperature_2m_min[i])}-${Math.round(d.temperature_2m_max[i])}&deg;</span>
      <span class="muted">${d.precipitation_probability_max[i] == null ? "" : d.precipitation_probability_max[i] + "% rain"}</span></div>`).join("");
    return `<div class="weather">
      <div class="wmain"><div class="wtemp">${Math.round(c.temperature_2m)}&deg;C</div>
        <div><div class="wlabel">${esc(label)}</div><div class="muted">${esc(WMO[c.weather_code] || "")}, feels ${Math.round(c.apparent_temperature)}&deg;, humidity ${c.relative_humidity_2m}%, wind ${Math.round(c.wind_speed_10m)} km/h</div></div></div>
      <div class="wdays">${days}</div></div>`;
  }
  function weatherEmpty(label) {
    return `<div class="weather wempty"><div class="wmain"><div class="wtemp">--&deg;C</div>
      <div><div class="wlabel">${esc(label)}</div><div class="muted">Weather appears here when online</div></div></div>
      <div class="wdays"><div class="wday">&nbsp;</div><div class="wday">&nbsp;</div><div class="wday">&nbsp;</div></div></div>`;
  }
  function fillWeather(el, label, lat, lon) {
    el.hidden = false;
    el.innerHTML = weatherEmpty(label);
    fetchWeather(lat, lon).then(w => { el.innerHTML = weatherHtml(label, w); }).catch(() => {});
  }
  function nearestPlace(lat, lon) {
    let best = null, bestD = Infinity;
    T.places.filter(p => p.lat != null).forEach(p => {
      const dx = (p.lat - lat) * 111, dy = (p.lon - lon) * 111 * Math.cos(lat * Math.PI / 180);
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < bestD) { bestD = dist; best = p; }
    });
    return bestD < 60 ? best : null;
  }


  /* ---------- check-in reminders ---------- */
  function checkinReminders() {
    const now = Date.now(), out = [];
    T.bookings.forEach(b => (b.legs || []).forEach(l => {
      if (!l.checkinOpensH || !l.tz) return;
      const depNaive = Date.parse(l.dep + ":00Z");               // local time treated as UTC for formatting
      const depAbs = Date.parse(l.dep + ":00" + l.tz);           // real moment
      const openAbs = depAbs - l.checkinOpensH * 3600000;
      const closeAbs = depAbs - (l.checkinClosesMin || 60) * 60000;
      const fmt = ms => { const d = new Date(ms); return DOW[d.getUTCDay()] + " " + d.getUTCDate() + " " + MON[d.getUTCMonth()] + ", " + String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0"); };
      out.push({ b, l, openAbs, closeAbs,
        openTxt: fmt(depNaive - l.checkinOpensH * 3600000) + " " + l.tzName,
        closeTxt: fmt(depNaive - (l.checkinClosesMin || 60) * 60000) + " " + l.tzName,
        state: now < openAbs ? "future" : now < closeAbs ? "open" : "past" });
    }));
    const open = out.filter(r => r.state === "open");
    const next = out.filter(r => r.state === "future").sort((a, b) => a.openAbs - b.openAbs)[0];
    return next ? [...open, next] : open;
  }
  function untilTxt(ms) {
    const h = Math.round((ms - Date.now()) / 3600000);
    if (h < 1) return "in less than an hour";
    if (h < 48) return "in " + h + " hour" + (h === 1 ? "" : "s");
    const d = Math.round(h / 24);
    return "in " + d + " days";
  }
  function remindersHtml() {
    return checkinReminders().map(r => {
      const route = r.l.from.name.replace(/ \(.*$/, "").replace(/ Tan Son Nhat| International Airport| Airport| Schiphol| Pudong/g, "") + " - " +
        r.l.to.name.replace(/ \(.*$/, "").replace(/ Tan Son Nhat| International Airport| Airport| Schiphol| Pudong/g, "");
      const text = r.state === "open"
        ? `Check-in is open for <strong>${esc(r.l.number)}</strong> (${esc(route)}). It closes ${esc(r.closeTxt)}.`
        : `Check-in for <strong>${esc(r.l.number)}</strong> (${esc(route)}) opens ${untilTxt(r.openAbs)}: ${esc(r.openTxt)}.`;
      return `<a class="reminder ${r.state}" href="#bookings/${esc(r.b.id)}"><span class="reminder-dot"></span><span>${text}</span></a>`;
    }).join("");
  }

  /* ---------- documents widget ---------- */
  function docsBlock(owner, label) {
    return `<div class="docs" data-owner="${esc(owner)}">
      <div class="section-title">${esc(label || "Documents on this device")}</div>
      <ul class="doc-list"><li class="muted">Loading...</li></ul>
      <label class="btn btn-ghost small">${ICON.doc} Add document
        <input type="file" accept="application/pdf,image/*" hidden data-doc-add="${esc(owner)}"></label>
    </div>`;
  }
  function loadDocs(root) {
    root.querySelectorAll(".docs").forEach(box => {
      const owner = box.dataset.owner;
      S.docs.list(owner).then(list => {
        const ul = box.querySelector(".doc-list");
        ul.innerHTML = list.length ? list.map(d => `<li><button class="link" data-doc-open="${esc(d.id)}">${ICON.doc} ${esc(d.name)}</button>
          <button class="icon-btn" title="Remove" data-doc-del="${esc(d.id)}">${ICON.x}</button></li>`).join("")
          : '<li class="muted">No documents yet.</li>';
      });
    });
  }

  /* ---------- leg / stay rendering ---------- */
  function legHtml(legId) {
    const found = legById(legId);
    if (!found) return "";
    const { leg, booking } = found;
    const icon = booking.type === "bus" ? ICON.bus : ICON.plane;
    const arrDate = leg.arr.slice(0, 10) !== leg.dep.slice(0, 10) ? `<span class="muted"> (${fmtDate(leg.arr)})</span>` : "";
    return `<div class="leg">
      <div class="leg-head">${icon}<strong>${esc(booking.carrier)}</strong>${leg.number ? `<span class="pill">${esc(leg.number)}</span>` : ""}</div>
      <div class="leg-route">
        <div class="stop"><div class="time">${fmtTime(leg.dep)}</div>
          <a class="place-link" href="${mapsQ(leg.from.maps)}" target="_blank" rel="noopener">${ICON.pin}${esc(leg.from.name)}</a></div>
        <div class="stop"><div class="time">${fmtTime(leg.arr)}${arrDate}</div>
          <a class="place-link" href="${mapsQ(leg.to.maps)}" target="_blank" rel="noopener">${ICON.pin}${esc(leg.to.name)}</a></div>
      </div>
      <div class="codes">${(booking.codes || []).map(c => codeChip(c.label, c.value)).join("")}</div>
      ${leg.checkin && leg.checkin.length ? `<div class="checkin"><div class="checkin-title">Check-in</div><ul>${leg.checkin.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div>` : ""}
      ${leg.remarks && leg.remarks.length ? `<ul class="remarks">${leg.remarks.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
    </div>`;
  }
  function isPaid(b) { return S.get("paid." + b.id, b.paid); }
  function stayHtml(b, full) {
    return `<div class="stay">
      <div class="leg-head">${ICON.bed}<strong>${esc(b.name)}</strong></div>
      <div class="kv"><span>Check-in</span><span>${fmtDate(b.checkIn)}, ${esc(b.checkInTime)}</span></div>
      <div class="kv"><span>Check-out</span><span>${fmtDate(b.checkOut)}, ${esc(b.checkOutTime)}</span></div>
      <div class="kv"><span>Paid</span><span><label class="check"><input type="checkbox" data-paid="${esc(b.id)}" ${isPaid(b) ? "checked" : ""}> ${isPaid(b) ? "Yes" : "No, pay at property"}</label></span></div>
      <a class="place-link" href="${mapsLL(b.lat, b.lon)}" target="_blank" rel="noopener">${ICON.pin}${esc(b.address)}</a>
      <a class="place-link" href="tel:${esc(b.phone.replace(/\s/g, ""))}">${ICON.phone}${esc(b.phone)}</a>
      <div class="codes">${b.codes.map(c => codeChip(c.label, c.value)).join("")}</div>
      ${full && b.info ? `<ul class="remarks">${b.info.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
    </div>`;
  }

  /* ---------- day card ---------- */
  function dayBody(d, i) {
    const ed = dayEdit(d);
    const stay = d.stay ? bookingById(d.stay) : null;
    const place = d.place ? placeById(d.place) : null;
    return `
      <div class="kv"><span>Date</span><span>${fmtDate(d.date)} ${parseYmd(d.date).getUTCFullYear()}</span></div>
      <div class="kv"><span>Sleep</span><span>${esc(d.sleep)}</span></div>
      ${place ? `<div class="kv"><span>Place</span><span><a href="#places/${place.id}">${esc(place.short)}</a></span></div>` : ""}
      ${ed.plan ? `<p class="plan">${esc(ed.plan)}</p>` : ""}
      ${(d.info || []).map(x => `<div class="note-info">${esc(x)}</div>`).join("")}
      ${(d.todo || []).map(x => `<div class="note-todo">To do: ${esc(x)}</div>`).join("")}
      ${(d.legs || []).map(legHtml).join("")}
      ${stay ? stayHtml(stay, false) : ""}
      <div class="section-title">My notes</div>
      <textarea class="notes" data-note="day.${d.date}" rows="3" placeholder="Notes for this day">${esc(S.get("notes.day." + d.date, ""))}</textarea>
      ${docsBlock("day:" + d.date)}
      <details class="edit">
        <summary>Edit this day</summary>
        <label>Title<input type="text" data-edit-title="${d.date}" value="${esc(ed.title || "")}" placeholder="${esc(d.title)}"></label>
        <label>Plan<textarea data-edit-plan="${d.date}" rows="2" placeholder="What's planned">${esc(ed.plan || "")}</textarea></label>
        <div class="row"><button class="btn small" data-edit-save="${d.date}">Save</button>
          <button class="btn btn-ghost small" data-edit-reset="${d.date}">Reset to original</button></div>
      </details>`;
  }

  /* ---------- pages ---------- */
  const pages = {};

  pages.home = function () {
    const st = tripState();
    const d = T.days[st.index];
    const label = st.phase === "before" ? `Starts in ${st.daysLeft} day${st.daysLeft === 1 ? "" : "s"}` :
      st.phase === "after" ? "Trip finished" : "Today";
    view.innerHTML = `
      ${remindersHtml()}
      <section id="home-weather" class="card weather-card"></section>
      <section class="card">
        <h2>VND to EUR</h2>
        <div class="converter">
          <input id="vnd" type="text" inputmode="numeric" placeholder="Amount in VND" autocomplete="off">
          <div class="eur" id="eur">&euro; 0.00</div>
        </div>
        <div class="examples">${T.rateExamples.map(v => `<div><span>${v.toLocaleString("en-US")} VND</span><strong>&euro; ${(v / T.rate.vndPerEur).toFixed(2)}</strong></div>`).join("")}</div>
        <div class="muted small-text">Rate: 1 EUR = ${T.rate.vndPerEur.toLocaleString("en-US")} VND (${esc(T.rate.source)}, ${fmtDate(T.rate.date, false)} ${T.rate.date.slice(0, 4)})</div>
      </section>
      <section class="card day-card ${st.phase === "during" ? "current" : ""}">
        <div class="eyebrow">${label}</div>
        <h2>Day ${st.index + 1} - ${esc(dayTitle(d))}</h2>
        ${dayBody(d, st.index)}
      </section>`;

    const input = document.getElementById("vnd"), out = document.getElementById("eur");
    input.addEventListener("input", () => {
      const raw = input.value.replace(/[^\d]/g, "");
      const n = Number(raw || 0);
      input.value = raw ? n.toLocaleString("en-US") : "";
      out.innerHTML = "&euro; " + (n / T.rate.vndPerEur).toFixed(2);
    });

    const wEl = document.getElementById("home-weather");
    if (st.phase === "before") {
      const p = placeById(T.homePlace);
      fillWeather(wEl, p.short, p.lat, p.lon);
    } else {
      const fallback = () => { const p = placeById(d.place || T.homePlace); fillWeather(wEl, p.short, p.lat, p.lon); };
      if (navigator.geolocation && navigator.onLine) {
        navigator.geolocation.getCurrentPosition(pos => {
          const { latitude: la, longitude: lo } = pos.coords;
          const near = nearestPlace(la, lo);
          fillWeather(wEl, near ? "Your location (" + near.short + ")" : "Your location", la, lo);
        }, fallback, { timeout: 8000, maximumAge: 15 * 60000 });
      } else fallback();
    }
    loadDocs(view);
  };

  pages.itinerary = function () {
    const st = tripState();
    const highlight = st.phase === "after" ? -1 : st.index;
    const done = st.phase === "before" ? 0 : st.phase === "after" ? st.total : st.index + 1;
    const pct = Math.round(done / st.total * 100);
    const label = st.phase === "before" ? `Starts in ${st.daysLeft} day${st.daysLeft === 1 ? "" : "s"}` :
      st.phase === "after" ? "Trip finished" : `Day ${st.index + 1} of ${st.total}`;
    view.innerHTML = `
      <section class="card progress-card">
        <div class="progress-top"><strong>${label}</strong><span class="muted">${fmtDate(T.start, false)} - ${fmtDate(T.end, false)}</span></div>
        <div class="progress"><div style="width:${pct}%"></div></div>
      </section>
      <ol class="timeline">
        ${T.days.map((d, i) => {
          const isDone = S.get("dayDone." + d.date, false);
          const cls = [i === highlight ? "current" : "", isDone ? "done" : "", i < highlight ? "past" : ""].join(" ");
          return `<li class="tl-item ${cls}" id="day-${d.date}">
            <input type="checkbox" class="done-box" data-day-done="${d.date}" ${isDone ? "checked" : ""} aria-label="Mark day as done">
            <details ${i === highlight ? "open" : ""}>
              <summary>
                <span class="tl-text"><span class="tl-title">Day ${i + 1} - ${esc(dayTitle(d))}</span><span class="tl-date">${fmtDate(d.date)}</span></span>
              </summary>
              <div class="tl-body">${dayBody(d, i)}</div>
            </details></li>`;
        }).join("")}
      </ol>`;
    loadDocs(view);
    if (highlight >= 0) {
      const el = document.getElementById("day-" + T.days[highlight].date);
      if (el && highlight > 2) setTimeout(() => el.scrollIntoView({ block: "start" }), 50);
    }
  };

  /* ----- places: spots ----- */
  function allSpots(placeId) {
    const moved = S.get("spots.moved", {});
    const fromData = [];
    [...T.places.flatMap(p => (p.spots || []).map(s => ({ ...s, home: p.id }))),
     ...(T.unassignedSpots || []).map(s => ({ ...s, home: "unassigned" }))].forEach(s => {
      const where = moved[s.id] || s.home;
      if (where === placeId) fromData.push({ ...s, custom: false });
    });
    const custom = S.get("spots.custom", []).filter(s => s.placeId === placeId).map(s => ({ ...s, custom: true }));
    let list = [...fromData, ...custom].map(s => ({ ...s, tag: S.get("spots.state." + s.id + ".tag", s.tag || "Misc") }));
    const order = S.get("spots.order." + placeId, []);
    list.sort((a, b) => {
      const ia = order.indexOf(a.id), ib = order.indexOf(b.id);
      return (ia < 0 ? 1e6 : ia) - (ib < 0 ? 1e6 : ib);
    });
    const vis = s => S.get("spots.state." + s.id + ".visited", false);
    return [...list.filter(s => !vis(s)), ...list.filter(vis)];
  }
  function spotHtml(s, placeId) {
    const place = placeById(placeId);
    const href = s.url || mapsQ(s.name + (place && place.maps ? ", " + place.maps : ""));
    const visited = S.get("spots.state." + s.id + ".visited", false);
    const comment = S.get("spots.state." + s.id + ".comment", "");
    return `<li class="spot ${visited ? "visited" : ""}" data-spot="${esc(s.id)}" data-place="${esc(placeId)}">
      <div class="spot-main">
        <div class="spot-top">
          <a href="${esc(href)}" target="_blank" rel="noopener" class="spot-name">${esc(s.name)}</a>
          <div class="spot-side">
            <label class="tag tag-pick ${tagClass(s.tag || "Misc")}">${esc(s.tag || "Misc")}<select data-retag="${esc(s.id)}" aria-label="Change label">${TAG_ORDER.map(t => `<option ${t === (s.tag || "Misc") ? "selected" : ""}>${t}</option>`).join("")}</select></label>
            <input type="checkbox" data-visit="${esc(s.id)}" ${visited ? "checked" : ""} aria-label="Visited">
          </div>
        </div>
        ${s.desc ? `<div class="spot-desc">${esc(s.desc)}</div>` : ""}
        <div class="spot-bottom">
          <input type="text" class="spot-comment" data-comment="${esc(s.id)}" value="${esc(comment)}" placeholder="My comment">
          ${s.custom ? `<button class="icon-btn" data-spot-del="${esc(s.id)}" title="Remove">${ICON.x}</button>` : ""}
        </div>
      </div></li>`;
  }
  const openSpotLists = new Set(); // which spot lists are expanded (kept while the app is open)
  const openSpotGroups = new Set();
  const TAG_ORDER = ["Vinyl shop", "Bar", "Party", "Food", "Coffee", "Wellness", "Nature Spot", "Misc"];
  const tagClass = t => "tag-" + t.toLowerCase().replace(/\s+/g, "-");
  function spotGroups(list) {
    const m = new Map();
    list.forEach(s => { const t = s.tag || "Misc"; if (!m.has(t)) m.set(t, []); m.get(t).push(s); });
    return [...m.entries()].sort((a, b) => TAG_ORDER.indexOf(a[0]) - TAG_ORDER.indexOf(b[0]));
  }
  function spotsSection(placeId) {
    const list = allSpots(placeId);
    const visited = list.filter(s => S.get("spots.state." + s.id + ".visited", false)).length;
    return `<details class="spots-fold" data-spots-fold="${placeId}" ${openSpotLists.has(placeId) ? "open" : ""}>
      <summary><span class="section-title">Spots</span><span class="muted small-text">${list.length}${visited ? `, ${visited} visited` : ""}</span></summary>
      <p class="muted small-text spots-hint">Tick the circle when you've been there: the spot greys out and moves to the bottom. Press and hold a spot, then drag it to reorder. Swipe left to send it to the bottom.</p>
      ${list.length ? spotGroups(list).map(([tag, items]) => {
        const key = placeId + "|" + tag;
        const seen = items.filter(s => S.get("spots.state." + s.id + ".visited", false)).length;
        return `<details class="tag-fold" data-tag-fold="${esc(key)}" ${openSpotGroups.has(key) ? "open" : ""}>
          <summary><span class="tag ${tagClass(tag)}">${esc(tag)}</span><span class="muted small-text">${items.length}${seen ? `, ${seen} visited` : ""}</span></summary>
          <ul class="spots" data-spots="${placeId}">${items.map(s => spotHtml(s, placeId)).join("")}</ul>
        </details>`;
      }).join("") : '<p class="muted">No spots yet.</p>'}
      <form class="add-spot" data-add-spot="${placeId}">
        <input type="text" name="name" placeholder="Name">
        <input type="url" name="url" placeholder="Google Maps link (optional)">
        <button class="btn small" type="submit">Add spot</button>
      </form>
    </details>`;
  }
  function nameFromMapsUrl(u) {
    const m = /\/place\/([^/@?]+)/.exec(u);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }

  /* ----- places: links ----- */
  const getLinks = p => S.get("links." + p.id, p.links || []);
  function linksSection(p, editing) {
    const links = getLinks(p);
    if (!editing) {
      return `<div class="section-title">Useful links <button class="link small-text" data-links-edit="${p.id}">Edit</button></div>
        <ul class="links">${links.length ? links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title || l.url)}</a></li>`).join("") : '<li class="muted">No links yet.</li>'}</ul>`;
    }
    return `<div class="section-title">Useful links (editing)</div>
      <div class="links-edit" data-links-form="${p.id}">
        ${links.map(l => `<div class="link-row"><input type="text" data-f="title" value="${esc(l.title)}" placeholder="Title"><input type="url" data-f="url" value="${esc(l.url)}" placeholder="https://..."><button class="icon-btn" data-link-del>${ICON.x}</button></div>`).join("")}
        <div class="row"><button class="btn btn-ghost small" data-link-add="${p.id}">Add link</button>
          <button class="btn small" data-links-save="${p.id}">Save</button>
          <button class="btn btn-ghost small" data-links-reset="${p.id}">Reset</button></div>
      </div>`;
  }

  function placeCard(p, open) {
    const stays = T.bookings.filter(b => b.type === "stay" && b.placeId === p.id);
    const activities = T.bookings.filter(b => b.type === "activity" && b.placeId === p.id);
    const transport = T.bookings.filter(b => (b.type === "flight" || b.type === "bus") && b.placeId === p.id);
    return `<details class="card place" id="place-${p.id}" data-place-card="${p.id}" ${open ? "open" : ""}>
      <summary><h2>${esc(p.name)}</h2>
        ${p.misc ? "" : `<a class="maps-btn" href="${mapsQ(p.maps)}" target="_blank" rel="noopener" title="Open in Google Maps">${ICON.pin}</a>`}</summary>
      <div class="place-body">
        ${p.misc ? '<p class="muted small-text">Spots outside the places on the route.</p>' : `<div class="place-weather" hidden></div>
        <div class="section-title">Stay</div>
        ${stays.length ? stays.map(b => stayHtml(b, false)).join("") : '<p class="muted">No stay confirmed.</p>'}`}
        ${activities.length ? `<div class="section-title">Activities</div>${activities.map(b => `<div class="stay"><strong>${esc(b.title)}</strong><div class="codes">${(b.codes || []).map(c => codeChip(c.label, c.value)).join("")}</div></div>`).join("")}` : ""}
        ${transport.length ? `<div class="section-title">Transport</div>${transport.map(b => `<a class="booking-link" href="#bookings/${b.id}">${b.type === "bus" ? ICON.bus : ICON.plane}${esc(b.title)}</a>`).join("")}` : ""}
        <div data-spots-wrap="${p.id}">${spotsSection(p.id)}</div>
        <div data-links-wrap="${p.id}">${linksSection(p, false)}</div>
        <div class="section-title">My notes</div>
        <textarea class="notes" data-note="place.${p.id}" rows="3" placeholder="Notes about ${esc(p.short)}">${esc(S.get("notes.place." + p.id, ""))}</textarea>
      </div></details>`;
  }

  pages.places = function (arg) {
    const st = tripState();
    const cur = arg || (st.phase === "during" && T.days[st.index].place) || null;
    const hasUnassigned = allSpots("unassigned").length > 0;
    view.innerHTML = T.places.map(p => placeCard(p, p.id === cur)).join("") +
      (hasUnassigned ? `<section class="card place"><h2>Unassigned spots</h2>
        <p class="muted">Pins that could not be matched to a place. Use the selector to move them.</p>
        <div data-spots-wrap="unassigned">${spotsSection("unassigned")}</div></section>` : "");
    view.querySelectorAll("details.place").forEach(det => {
      const load = () => {
        if (!det.open || det.dataset.wloaded) return;
        det.dataset.wloaded = 1;
        const p = placeById(det.dataset.placeCard);
        if (p.misc || p.lat == null) return;
        fillWeather(det.querySelector(".place-weather"), "Now in " + p.short, p.lat, p.lon);
      };
      det.addEventListener("toggle", load);
      load();
    });
    if (cur) setTimeout(() => { const el = document.getElementById("place-" + cur); el && el.scrollIntoView({ block: "start" }); }, 50);
  };

  function refreshSpots(placeId) {
    const wrap = view.querySelector(`[data-spots-wrap="${placeId}"]`);
    if (wrap) wrap.innerHTML = spotsSection(placeId);
    if (placeId !== "unassigned" && !view.querySelector('[data-spots-wrap="unassigned"]') && allSpots("unassigned").length) pages.places(placeId);
  }

  pages.bookings = function (arg) {
    const groups = [["flight", "Flights"], ["bus", "Buses"], ["stay", "Stays"], ["activity", "Activities"], ["protection", "Ticket protection"]];
    view.innerHTML = groups.map(([type, label]) => {
      const list = T.bookings.filter(b => b.type === type);
      if (!list.length) return "";
      return `<h3 class="group-title">${label}</h3>` + list.map(b => {
        const first = b.legs ? b.legs[0].dep.slice(0, 10) : b.checkIn;
        return `<details class="card booking" id="booking-${b.id}" ${arg === b.id ? "open" : ""}>
          <summary><div><h2>${esc(b.title)}</h2>${first ? `<div class="muted">${fmtDate(first)}${b.checkOut ? " - " + fmtDate(b.checkOut) : ""}</div>` : ""}</div></summary>
          <div class="booking-body">
            ${b.type === "stay" ? stayHtml(b, true) : `
              ${(b.legs || []).map(l => `<div class="leg-date">${fmtDate(l.dep)}</div>` + legHtml(l.id)).join("")}
              ${b.legs ? "" : `<div class="codes">${(b.codes || []).map(c => codeChip(c.label, c.value)).join("")}</div>`}
              ${b.info ? `<ul class="remarks">${b.info.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}`}
            ${docsBlock("booking:" + b.id)}
          </div></details>`;
      }).join("");
    }).join("") + `<p class="muted small-text pad">Missing a booking? Send the confirmation PDF in the chat and it will be added here and in the itinerary.</p>`;
    loadDocs(view);
    if (arg) setTimeout(() => { const el = document.getElementById("booking-" + arg); el && el.scrollIntoView({ block: "start" }); }, 50);
  };

  /* ----- to-do list (device-local) ----- */
  function getTodos() {
    let list = S.get("todos", null);
    if (!Array.isArray(list)) list = (T.todos || []).map((text, i) => ({ id: "t" + i, text, done: false }));
    return list;
  }
  function todosHtml() {
    const list = getTodos();
    const sorted = [...list.filter(t => !t.done), ...list.filter(t => t.done)];
    return `<section class="card" id="todo-card">
      <h2>To do</h2>
      <ul class="todos">${sorted.length ? sorted.map(t => `<li class="todo ${t.done ? "done" : ""}">
        <input type="checkbox" data-todo-done="${esc(t.id)}" ${t.done ? "checked" : ""} aria-label="Done">
        <span class="todo-text">${esc(t.text)}</span>
        <button class="icon-btn" data-todo-del="${esc(t.id)}" title="Remove">${ICON.x}</button></li>`).join("") : '<li class="muted">Nothing to do.</li>'}</ul>
      <form class="todo-add" data-todo-add>
        <input type="text" name="text" placeholder="New item" autocomplete="off">
        <button class="btn small" type="submit">Add</button>
      </form>
    </section>`;
  }
  function refreshTodos() {
    const card = document.getElementById("todo-card");
    if (card) card.outerHTML = todosHtml();
  }


  /* ----- camera cheat sheet ----- */
  function scaleRow(cls, left, title, right, ticks, mid) {
    return `<div class="scale ${cls}">
      <div class="scale-bar"><span>${left}</span><strong>${title}</strong><span>${right}</span></div>
      <div class="scale-ticks" style="grid-template-columns:repeat(${ticks.length},minmax(0,1fr))">${ticks.map((t, i) => `<span class="${i === mid ? "mid" : ""}">${t}</span>`).join("")}</div>
    </div>`;
  }
  function iris(f, i) {
    const r = 15 - i * 2; // hole radius shrinks as the f-number grows
    return `<div class="iris"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" class="iris-blade"/><circle cx="18" cy="18" r="${r}" class="iris-hole"/></svg><span>f/${f}</span></div>`;
  }
  const CAM_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <filter id="cam-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.1"/></filter>
    <symbol id="cam-bird" viewBox="0 0 40 30"><g fill="currentColor">
      <ellipse cx="18" cy="17" rx="8" ry="4.5" transform="rotate(-20 18 17)"/><circle cx="26" cy="11.5" r="3.2"/>
      <path d="M28.5 10.5 L39 6.5 L29 12 Z"/><path d="M17 14 L9 1 L23 12 Z"/><path d="M11 19 L1 25 L4 19 L1 15 Z"/></g></symbol>
    <symbol id="cam-ele" viewBox="0 0 40 30"><g fill="currentColor">
      <ellipse cx="18" cy="15" rx="11" ry="8"/><circle cx="30" cy="11" r="6"/><ellipse cx="27.5" cy="12" rx="4" ry="5.5"/>
      <path d="M34 13 C37 16 37 22 36 27 L33.5 27 C34 22 33.5 18 31.5 16 Z"/>
      <rect x="9" y="19" width="4" height="9" rx="1"/><rect x="15" y="20" width="4" height="8" rx="1"/><rect x="21" y="20" width="4" height="8" rx="1"/><rect x="25.5" y="19" width="4" height="9" rx="1"/></g></symbol>
  </defs></svg>`;
  const camIcon = {
    slow: `<svg class="cam-ic" viewBox="0 0 60 30"><g filter="url(#cam-blur)"><use href="#cam-bird" x="0" width="40" height="30" opacity=".25"/><use href="#cam-bird" x="7" width="40" height="30" opacity=".45"/><use href="#cam-bird" x="14" width="40" height="30" opacity=".8"/></g></svg>`,
    fast: `<svg class="cam-ic" viewBox="0 0 60 30"><use href="#cam-bird" x="10" width="40" height="30"/></svg>`,
    wide: `<svg class="cam-ic" viewBox="0 0 60 30"><g filter="url(#cam-blur)" opacity=".55"><use href="#cam-ele" x="36" y="9" width="20" height="15"/><use href="#cam-ele" x="25" y="6" width="26" height="19"/></g><use href="#cam-ele" x="0" y="0" width="40" height="30"/></svg>`,
    narrow: `<svg class="cam-ic" viewBox="0 0 60 30"><use href="#cam-ele" x="0" y="11" width="18" height="13"/><use href="#cam-ele" x="13" y="7" width="24" height="18"/><use href="#cam-ele" x="27" y="2" width="33" height="25"/></svg>`
  };
  const CAM_RECIPES = [
    { title: "Landscape in good light", mode: "A", ap: "f/8 - f/11", sh: "about 1/250 - 1/500 in sun",
      tips: ["Zoom at 35mm or the 50mm.", "Narrow aperture keeps foreground and horizon sharp; focus about a third into the scene.", "If the speed shown drops below 1/60 (1/125 at 105mm), open up to f/5.6."] },
    { title: "Portrait with bokeh", mode: "A", ap: "50mm: f/1.7 - f/2.8. Zoom: 105mm at f/4.5", sh: "camera picks, max 1/1000",
      tips: ["The 50mm f/1.7 gives the strongest blur; with the zoom use the 105mm end and stand close.", "Focus on the eyes; keep the background far behind the person.", "In full sun f/1.7 needs more than 1/1000: go to f/4 - f/5.6 or move into shade. Kodak Gold tolerates a little overexposure, not a lot.", "In shade, overcast or evening light f/1.7 - f/2.8 works well."] },
    { title: "Night street with light trails (tripod)", mode: "B (or A)", ap: "f/8 - f/11", sh: '4" - 15"',
      tips: ["Tripod plus self-timer or cable release, so nothing moves the camera.", "Bulb: hold the release and count, try 4, 8 and 15 seconds. In A the camera times up to 4 seconds itself.", "Moving cars become light trails, buildings stay sharp. Longer = longer trails.", "Beyond about 1 second film needs a bit more time than metered, so go slightly longer and take a few versions."] },
    { title: "Street, sharp overall (day / evening)", mode: "A", ap: "f/8 by day, f/2.8 - f/4 in the evening", sh: "1/125 or faster, never below 1/60",
      tips: ["By day f/8 keeps most of the scene in focus.", "In the evening the 50mm f/1.7 is the better lens: open up until the speed is 1/60 or faster.", "1/250 or faster freezes people walking."] }
  ];
  function cameraHtml() {
    const sides = (a, b, ia, ib) => `<div class="scale-sides"><div>${ia ? camIcon[ia] : ""}${a}</div><div>${ib ? camIcon[ib] : ""}${b}</div></div>`;
    return `${CAM_DEFS}<details class="card camera fold" id="camera-card">
      <summary><h2>Camera cheater</h2></summary>

      <div class="section-title">Shutter speed</div>
      ${scaleRow("s-shutter", "Slow", "Shutter speed / movement", "Fast", ['4"', '2"', '1"', "1/2", "1/4", "1/8", "1/15", "1/30", "1/60", "1/125", "1/250", "1/500", "1/1000"], 8)}
      ${sides("<b>Slow:</b> more light, blurs movement, pair with a narrow aperture.", "<b>Fast:</b> less light, freezes movement, pair with a wide aperture.", "slow", "fast")}
      <ul class="remarks">
        <li>Handheld, keep the shutter at least 1/focal length: 1/60 with the 50mm, 1/125 at the zoom's 105mm end.</li>
        <li>The X-700 tops out at 1/1000.</li>
        <li>500 on screen means 1/500 s. A quote mark means whole seconds: 2" = 2 seconds.</li>
        <li>Darker scene: slower shutter. Brighter scene: faster shutter.</li>
      </ul>

      <div class="section-title">Aperture</div>
      <div class="scale s-aperture"><div class="scale-bar"><span>Wide</span><strong>Aperture / focus</strong><span>Narrow</span></div></div>
      <div class="irises">${["2.8", "4", "5.6", "8", "11", "16", "22"].map(iris).join("")}</div>
      ${sides("<b>Wide (low f):</b> more light, faster shutter, shallow depth of field (blurry background).", "<b>Narrow (high f):</b> less light, slower shutter, deep depth of field (more in focus).", "wide", "narrow")}
      <ul class="remarks">
        <li>Higher f-number = smaller hole. The range depends on the lens: the 50mm opens to f/1.7, the 35-105mm zoom only to f/3.5 (at 35mm) or f/4.5 (at 105mm).</li>
      </ul>

      <div class="section-title">Exposure compensation</div>
      ${scaleRow("s-ev", "Darker (-)", "Exposure compensation", "(+) Brighter", ["-3", "-2", "-1", "0", "+1", "+2", "+3"], 3)}
      ${sides("<b>Minus:</b> darker photo, keeps detail in highlights, loses it in shadows.", "<b>Plus:</b> brighter photo, keeps detail in shadows, loses it in highlights.")}
      <ul class="remarks">
        <li>The X-700 dial goes to -2 / +2 in half steps (unlock it with the small button).</li>
        <li>Always set it back to 0 afterwards.</li>
      </ul>

      <div class="section-title">Your setup: Minolta X-700 + Kodak Gold 200</div>
      <div class="modes">
        <div><span class="mode-key">P</span><b>Program</b><span>Camera sets both. Fine for quick snaps; it leans to fast speeds and wide apertures.</span></div>
        <div><span class="mode-key">A</span><b>Aperture priority</b><span>You set the aperture ring on the lens, the camera picks the shutter (4" to 1/1000). Use this most of the time.</span></div>
        <div><span class="mode-key">M</span><b>Manual</b><span>You set both (1" to 1/1000). The viewfinder LED shows the speed the meter recommends.</span></div>
        <div><span class="mode-key">B</span><b>Bulb</b><span>Shutter stays open as long as you hold the release. For night shots on a tripod.</span></div>
      </div>
      <ul class="remarks">
        <li>No shutter priority (S/Tv) on the X-700: to pick the speed yourself, use M.</li>
        <li>Set the film speed dial to ISO 200 for Kodak Gold 200.</li>
        <li>At ISO 200 the auto exposure is reliable from 1/2 to 1/1000 s. The meter struggles in very dark scenes.</li>
        <li>AE lock: point at the important part, hold the lock, recompose, shoot.</li>
      </ul>
      <ol class="steps">
        <li>Turn the mode dial to A.</li>
        <li>Set the aperture on the lens ring.</li>
        <li>Half-press the shutter button: the viewfinder shows the shutter speed the camera chose.</li>
        <li>Too slow for handheld? Open the aperture (smaller f-number) until it is fast enough.</li>
      </ol>

      <div class="section-title">Examples</div>
      <div class="recipes">${CAM_RECIPES.map(r => `<div class="recipe">
        <div class="recipe-head"><b>${r.title}</b><span class="mode-key">${r.mode}</span></div>
        <div class="recipe-vals"><div><span>Aperture</span><strong>${r.ap}</strong></div><div><span>Shutter</span><strong>${r.sh}</strong></div></div>
        <ul class="remarks">${r.tips.map(t => `<li>${t}</li>`).join("")}</ul>
      </div>`).join("")}</div>
      <p class="muted small-text">Shutter speeds are a guide for ISO 200 film. In A mode the camera sets the speed for you.</p>
    </details>`;
  }

  pages.helpers = function () {
    const E = T.emergency;
    view.innerHTML = `
      ${todosHtml()}
      ${cameraHtml()}
      <details class="card fold">
        <summary><h2>Emergency numbers (Vietnam)</h2></summary>
        <ul class="numbers">${E.numbers.map(n => `<li><span>${esc(n.label)}</span><a class="btn small" href="tel:${esc(n.value.replace(/\s/g, ""))}">${ICON.phone}${esc(n.value)}</a></li>`).join("")}</ul>
      </details>
      <details class="card fold">
        <summary><h2>Insurance</h2></summary>
        ${E.insurance ? (I => `
          <a class="ins-call" href="tel:${esc(I.phone.replace(/\s/g, ""))}">${ICON.phone}<span><strong>${esc(I.phone)}</strong><small>Assistance ${esc(I.phoneNote)}</small></span></a>
          <div class="codes">${codeChip("Policy", I.policy)}</div>
          <div class="kv"><span>Insurer</span><span>${esc(I.insurer)}</span></div>
          <div class="kv"><span>Valid</span><span>${esc(I.valid)}</span></div>
          <div class="kv"><span>Zone</span><span>${esc(I.zone)}</span></div>
          <div class="section-title">Coverage per person</div>
          ${I.coverage.map(([k, v]) => `<div class="kv"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join("")}
          <div class="section-title">If something happens</div>
          <ol class="steps">${I.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
          <p class="muted small-text">${esc(I.notCovered)}</p>
          <div class="section-title">Links</div>
          <ul class="links">${I.links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
        `)(E.insurance) : '<p class="muted">Travel insurance details will be added when the document is uploaded.</p>'}
        ${docsBlock("insurance", "Insurance documents on this device")}
      </details>
      `;
    loadDocs(view);
  };

  /* ---------- router ---------- */
  const TITLES = { home: "Home", itinerary: "Itinerary", places: "Places", bookings: "Bookings", helpers: "Helpers" };
  function route() {
    const [page, arg] = (location.hash.replace(/^#/, "") || "home").split("/");
    const name = page === "emergency" ? "helpers" : (pages[page] ? page : "home");
    document.querySelectorAll(".tabbar a").forEach(a => a.classList.toggle("active", a.dataset.tab === name));
    document.getElementById("page-title").textContent = "VIETNAM BABBBY: " + TITLES[name];
    document.title = "VIETNAM BABBBY: " + TITLES[name];
    window.scrollTo(0, 0);
    pages[name](arg);
  }
  window.addEventListener("hashchange", route);

  /* ---------- delegated events ---------- */
  view.addEventListener("click", e => {
    const t = e.target.closest("button, a, input");
    if (!t) return;
    const ds = t.dataset;

    if (ds.copy) { e.preventDefault(); copy(ds.copy); return; }

    if (ds.docOpen) {
      S.docs.get(ds.docOpen).then(d => { if (d) window.open(URL.createObjectURL(d.blob), "_blank"); });
      return;
    }
    if (ds.docDel) {
      if (confirm("Remove this document from the device?")) S.docs.remove(ds.docDel).then(() => loadDocs(view));
      return;
    }

    if (ds.editSave) {
      const date = ds.editSave;
      const title = view.querySelector(`[data-edit-title="${date}"]`).value.trim();
      const plan = view.querySelector(`[data-edit-plan="${date}"]`).value.trim();
      S.set("dayEdits." + date, (title || plan) ? { title, plan } : undefined);
      toast("Saved"); route(); return;
    }
    if (ds.editReset) { S.set("dayEdits." + ds.editReset, undefined); toast("Reset"); route(); return; }

    if (ds.move) {
      const li = t.closest(".spot"), placeId = li.dataset.place;
      const ids = allSpots(placeId).map(s => s.id);
      const i = ids.indexOf(li.dataset.spot), j = ds.move === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]];
      S.set("spots.order." + placeId, ids);
      refreshSpots(placeId); return;
    }
    if (ds.todoDel) {
      S.set("todos", getTodos().filter(t => t.id !== ds.todoDel));
      refreshTodos(); return;
    }
    if (ds.spotDel) {
      const li = t.closest(".spot");
      S.set("spots.custom", S.get("spots.custom", []).filter(s => s.id !== ds.spotDel));
      refreshSpots(li.dataset.place); return;
    }

    if (ds.linksEdit) { view.querySelector(`[data-links-wrap="${ds.linksEdit}"]`).innerHTML = linksSection(placeById(ds.linksEdit), true); return; }
    if (ds.linkAdd) {
      const row = document.createElement("div");
      row.className = "link-row";
      row.innerHTML = `<input type="text" data-f="title" placeholder="Title"><input type="url" data-f="url" placeholder="https://..."><button class="icon-btn" data-link-del>${ICON.x}</button>`;
      t.closest(".row").before(row); return;
    }
    if ("linkDel" in ds) { t.closest(".link-row").remove(); return; }
    if (ds.linksSave) {
      const p = placeById(ds.linksSave);
      const rows = [...view.querySelectorAll(`[data-links-form="${p.id}"] .link-row`)];
      const links = rows.map(r => ({ title: r.querySelector('[data-f="title"]').value.trim(), url: r.querySelector('[data-f="url"]').value.trim() }))
        .filter(l => l.url).map(l => ({ title: l.title || l.url, url: /^https?:\/\//i.test(l.url) ? l.url : "https://" + l.url }));
      S.set("links." + p.id, links);
      view.querySelector(`[data-links-wrap="${p.id}"]`).innerHTML = linksSection(p, false);
      toast("Links saved"); return;
    }
    if (ds.linksReset) {
      const p = placeById(ds.linksReset);
      S.set("links." + p.id, undefined);
      view.querySelector(`[data-links-wrap="${p.id}"]`).innerHTML = linksSection(p, false); return;
    }
  });

  view.addEventListener("change", e => {
    const t = e.target, ds = t.dataset;
    if (ds.dayDone) {
      S.set("dayDone." + ds.dayDone, t.checked || undefined);
      t.closest(".tl-item").classList.toggle("done", t.checked); return;
    }
    if (ds.todoDone) {
      const checked = t.checked;
      S.set("todos", getTodos().map(x => x.id === ds.todoDone ? { ...x, done: checked } : x));
      refreshTodos(); return;
    }
    if (ds.paid) { S.set("paid." + ds.paid, t.checked); route(); return; }
    if (ds.retag) {
      S.set("spots.state." + ds.retag + ".tag", t.value);
      const placeId = t.closest(".spot").dataset.place;
      openSpotGroups.add(placeId + "|" + t.value);
      refreshSpots(placeId);
      toast("Moved to " + t.value);
      return;
    }
    if (ds.visit) {
      S.set("spots.state." + ds.visit + ".visited", t.checked || undefined);
      refreshSpots(t.closest(".spot").dataset.place); return;
    }
    if (ds.reassign) {
      const from = t.closest(".spot").dataset.place, to = t.value;
      if (ds.custom === "1") {
        S.set("spots.custom", S.get("spots.custom", []).map(s => s.id === ds.reassign ? { ...s, placeId: to } : s));
      } else {
        const moved = S.get("spots.moved", {}); moved[ds.reassign] = to; S.set("spots.moved", moved);
      }
      toast("Moved"); pages.places(to === "unassigned" ? from : to); return;
    }
    if (ds.docAdd && t.files && t.files[0]) {
      const f = t.files[0];
      S.docs.add(ds.docAdd, f).then(() => { toast("Added " + f.name); loadDocs(view); })
        .catch(() => toast("Could not save the document"));
      t.value = ""; return;
    }
  });

  view.addEventListener("toggle", e => {
    const d = e.target;
    if (d.dataset && d.dataset.tagFold) {
      if (d.open) openSpotGroups.add(d.dataset.tagFold); else openSpotGroups.delete(d.dataset.tagFold);
    }
    if (d.dataset && d.dataset.spotsFold) {
      if (d.open) openSpotLists.add(d.dataset.spotsFold); else openSpotLists.delete(d.dataset.spotsFold);
    }
  }, true);

  let noteTimer;
  view.addEventListener("input", e => {
    const t = e.target, ds = t.dataset;
    if (ds.note) {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => S.set("notes." + ds.note, t.value || undefined), 300);
    }
    if (ds.comment) S.set("spots.state." + ds.comment + ".comment", t.value || undefined);
  });

  view.addEventListener("submit", e => {
    const f = e.target;
    if ("todoAdd" in f.dataset) {
      e.preventDefault();
      const text = f.text.value.trim();
      if (!text) return;
      S.set("todos", [...getTodos(), { id: "t-" + uid(), text, done: false }]);
      refreshTodos();
      const inp = document.querySelector("#todo-card input[name=text]"); if (inp) inp.focus();
      return;
    }
    if (!f.dataset.addSpot) return;
    e.preventDefault();
    const url = f.url.value.trim();
    const name = f.name.value.trim() || nameFromMapsUrl(url);
    if (!name) { toast("Give the spot a name"); return; }
    const list = S.get("spots.custom", []);
    list.push({ id: "c-" + uid(), placeId: f.dataset.addSpot, name, url, desc: "" });
    S.set("spots.custom", list);
    refreshSpots(f.dataset.addSpot);
    toast("Spot added");
  });

  // spots: press and hold to drag and reorder (like iOS Weather), swipe left to send to the bottom
  const HOLD_MS = 350;
  let g = null;           // current gesture
  let suppressClick = false;
  const point = e => e.touches ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);

  function gestureStart(e) {
    const li = e.target.closest(".spot");
    if (!li || e.target.closest("input, select, button, textarea")) return;
    if (e.type === "mousedown" && e.button !== 0) return;
    const p = point(e);
    g = { li, x0: p.clientX, y0: p.clientY, y: p.clientY, mode: "wait", touch: !!e.touches };
    g.timer = setTimeout(() => startDrag(), HOLD_MS);
  }
  function startDrag() {
    if (!g || g.mode !== "wait") return;
    const ul = g.li.parentElement;
    const items = [...ul.querySelectorAll(":scope > .spot")];
    g.mode = "drag";
    g.items = items;
    g.idx = items.indexOf(g.li);
    g.rects = items.map(el => el.getBoundingClientRect());
    g.h = g.rects[g.idx].height;
    g.newIdx = g.idx;
    g.li.classList.add("dragging");
    items.forEach(el => { if (el !== g.li) el.classList.add("shiftable"); });
    if (navigator.vibrate) navigator.vibrate(10);
  }
  function gestureMove(e) {
    if (!g) return;
    const p = point(e);
    const dx = p.clientX - g.x0, dy = p.clientY - g.y0;
    if (g.mode === "wait") {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        clearTimeout(g.timer);
        g.mode = (g.touch && dx < 0 && Math.abs(dx) > Math.abs(dy)) ? "swipe" : "none";
      }
      if (g.mode === "none") { g = null; return; }
    }
    if (g.mode === "swipe") {
      g.li.style.transform = `translateX(${Math.max(dx, -120)}px)`;
      return;
    }
    if (g.mode === "drag") {
      if (e.cancelable) e.preventDefault();       // stop the page scrolling while dragging
      g.li.style.transform = `translateY(${dy}px) scale(1.02)`;
      const mid = g.rects[g.idx].top + g.h / 2 + dy;
      let newIdx = g.idx;
      g.items.forEach((el, i) => {
        if (i === g.idx) return;
        const r = g.rects[i], c = r.top + r.height / 2;
        let shift = 0;
        if (i < g.idx && mid < c) { shift = g.h; newIdx = Math.min(newIdx, i); }
        if (i > g.idx && mid > c) { shift = -g.h; newIdx = Math.max(newIdx, i); }
        el.style.transform = shift ? `translateY(${shift}px)` : "";
      });
      g.newIdx = newIdx;
    }
  }
  function gestureEnd(e) {
    if (!g) return;
    clearTimeout(g.timer);
    const cur = g; g = null;
    const placeId = cur.li.dataset.place;
    if (cur.mode === "swipe") {
      const p = point(e);
      cur.li.style.transform = "";
      if (p.clientX - cur.x0 < -80) {
        const ids = allSpots(placeId).map(s => s.id).filter(id => id !== cur.li.dataset.spot);
        ids.push(cur.li.dataset.spot);
        S.set("spots.order." + placeId, ids);
        refreshSpots(placeId);
        toast("Moved to the bottom");
      }
      return;
    }
    if (cur.mode === "drag") {
      suppressClick = true; setTimeout(() => { suppressClick = false; }, 400);
      const group = cur.items.map(el => el.dataset.spot);
      const [moved] = group.splice(cur.idx, 1);
      group.splice(cur.newIdx, 0, moved);
      // write the group's new order back into the place's full order
      const full = allSpots(placeId).map(x => x.id), inGroup = new Set(group);
      let k = 0;
      S.set("spots.order." + placeId, full.map(id => inGroup.has(id) ? group[k++] : id));
      refreshSpots(placeId);
    }
  }
  view.addEventListener("touchstart", gestureStart, { passive: true });
  view.addEventListener("touchmove", gestureMove, { passive: false });
  view.addEventListener("touchend", gestureEnd);
  view.addEventListener("touchcancel", gestureEnd);
  view.addEventListener("mousedown", gestureStart);
  window.addEventListener("mousemove", gestureMove);
  window.addEventListener("mouseup", gestureEnd);
  view.addEventListener("click", e => { if (suppressClick) { e.preventDefault(); e.stopPropagation(); } }, true);
  view.addEventListener("contextmenu", e => { if (e.target.closest(".spot")) e.preventDefault(); });

  /* ---------- offline badge + service worker ---------- */
  const badge = document.getElementById("offline-badge");
  const net = () => { badge.hidden = navigator.onLine; };
  window.addEventListener("online", () => { net(); route(); });
  window.addEventListener("offline", net);
  net();

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  route();
})();
