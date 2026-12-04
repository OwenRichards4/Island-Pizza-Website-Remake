/* Island Pizza: page behaviour. Content lives in js/data.js. */
(function () {
  "use strict";

  const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const WEEK_ORDER = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- Current time at the restaurant (Eastern), whatever the visitor's timezone ---------- */
  function restaurantNow() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23",
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return { day: DAYS.indexOf(get("weekday").toLowerCase()), minutes: (+get("hour")) * 60 + (+get("minute")) };
  }

  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  function fmt(mins) {
    mins %= 1440;
    const h = Math.floor(mins / 60), m = mins % 60;
    const ap = h < 12 ? "AM" : "PM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + String(m).padStart(2, "0") : "") + " " + ap;
  }

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const now = restaurantNow();
  const todayName = DAYS[now.day];

  /* ---------- Open / closed status ---------- */
  function renderStatus() {
    const out = document.getElementById("open-status");
    if (!out || typeof HOURS === "undefined") return;
    const today = HOURS[todayName];
    const yesterday = HOURS[DAYS[(now.day + 6) % 7]];
    const m = now.minutes;
    let text, open = true;

    if (m < toMin(yesterday.bar) - 1440) {
      text = "Bar open until " + fmt(toMin(yesterday.bar)) + " · Kitchen closed";
    } else if (m >= toMin(today.open) && m < toMin(today.kitchen)) {
      text = "Open now · Kitchen until " + fmt(toMin(today.kitchen));
    } else if (m >= toMin(today.open) && m < toMin(today.bar)) {
      text = "Bar open until " + fmt(toMin(today.bar)) + " · Kitchen closed";
    } else {
      open = false;
      const next = m < toMin(today.open) ? today : HOURS[DAYS[(now.day + 1) % 7]];
      text = "Closed · Opens " + (next === today ? "today" : "tomorrow") + " at " + fmt(toMin(next.open));
    }
    out.textContent = text;
    out.classList.toggle("is-open", open);
    out.hidden = false;
  }

  /* ---------- Hours table ---------- */
  function renderHours() {
    const body = document.querySelector("#hours-table tbody");
    if (!body || typeof HOURS === "undefined") return;
    WEEK_ORDER.forEach((day) => {
      const h = HOURS[day];
      const tr = el("tr");
      if (day === todayName) tr.className = "is-today";
      const th = el("th");
      th.append(el("span", "d-long", cap(day)), el("span", "d-short", cap(day).slice(0, 3)));
      th.scope = "row";
      if (day === todayName) th.append(el("span", "badge", "Today"));
      tr.append(th,
        el("td", null, fmt(toMin(h.open)) + " – " + fmt(toMin(h.kitchen))),
        el("td", null, fmt(toMin(h.open)) + " – " + fmt(toMin(h.bar))));
      tr.lastChild.previousSibling.innerHTML = tr.lastChild.previousSibling.textContent.replace(" – ", " –<wbr> ");
      tr.lastChild.innerHTML = tr.lastChild.textContent.replace(" – ", " –<wbr> ");
      body.append(tr);
    });
  }

  /* ---------- Food specials ---------- */
  function specialList(items) {
    const ul = el("ul", "special-list");
    items.forEach((s) => {
      const li = el("li");
      const name = el("span", "special-name", s.name);
      if (s.note) name.append(el("small", null, s.note));
      li.append(name, el("span", "price", s.price));
      ul.append(li);
    });
    return ul;
  }

  const MT = Object.assign({ lunchStarts: "10:30", lunchEnds: "15:00" },
    typeof MEAL_TIMES !== "undefined" ? MEAL_TIMES : {});

  // Which meal is being served right now (today only): "lunch", "dinner" or null
  function currentMeal() {
    if (typeof HOURS === "undefined") return null;
    const m = now.minutes;
    if (m >= toMin(MT.lunchStarts) && m < toMin(MT.lunchEnds)) return "lunch";
    if (m >= toMin(MT.lunchEnds) && m < toMin(HOURS[todayName].kitchen)) return "dinner";
    return null;
  }

  // Build one day's card: Lunch on top (only if there is one), Dinner below
  function fillDayCard(card, day, isToday) {
    const sp = DAILY_SPECIALS[day] || {};
    const active = isToday ? currentMeal() : null;

    const head = el("h4", null, cap(day));
    if (isToday) head.append(el("span", "badge", "Today"));
    card.append(head);

    [["lunch", "Lunch"], ["dinner", "Dinner"]].forEach(([key, label]) => {
      const items = sp[key] || [];
      if (!items.length && key === "lunch") return;
      const block = el("div", "meal-block");
      const title = el("p", "meal", label);
      if (active === key) title.append(el("span", "badge badge-now", "Now"));
      block.append(title);
      if (items.length) {
        block.append(specialList(items));
      } else {
        block.append(el("p", "special-none", "No dinner special on " + cap(day) + "s"));
      }
      card.append(block);
    });
    return true;
  }

  function renderMealTimes() {
    const l = document.getElementById("lunch-time"), d = document.getElementById("dinner-time");
    if (l) l.textContent = fmt(toMin(MT.lunchStarts)) + " – " + fmt(toMin(MT.lunchEnds));
    if (d) d.textContent = fmt(toMin(MT.lunchEnds)) + " – Close";
  }

  function renderSpecials() {
    const week = document.getElementById("week-specials");
    if (!week || typeof DAILY_SPECIALS === "undefined") return;

    // Today is featured on its own above, so leave it out of the week list
    WEEK_ORDER.filter((day) => day !== todayName).forEach((day) => {
      const card = el("article", "day-card");
      fillDayCard(card, day, false);
      week.append(card);
    });

    // Feature today's specials at the top
    const box = document.getElementById("today-special");
    if (box) {
      fillDayCard(box, todayName, true);
      box.hidden = false;
    }
  }

  /* ---------- Phones: fold the rest of the week behind a button ---------- */
  function setupWeekToggle() {
    const btn = document.querySelector(".week-toggle");
    const week = document.getElementById("week-specials");
    if (!btn || !week || !week.children.length) return;
    const label = btn.querySelector(".week-toggle-label");
    week.classList.add("is-collapsible");
    btn.hidden = false;
    btn.addEventListener("click", () => {
      const open = !week.classList.contains("is-open");
      week.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Hide the rest of the week" : "See the whole week";
    });
  }

  /* ---------- Drinks ---------- */
  function drinkCards(list, target) {
    if (!target) return;
    list.forEach((d) => {
      const card = el("article", "drink");
      card.append(el("h4", null, d.name), el("p", null, d.ingredients.join(" · ")));
      target.append(card);
    });
  }

  function renderDrinks() {
    if (typeof DRINK_SPECIALS !== "undefined") {
      const season = document.getElementById("drink-season");
      if (season) season.textContent = DRINK_SPECIALS.season + " cocktails";
      drinkCards(DRINK_SPECIALS.drinks, document.getElementById("seasonal-drinks"));
    }
    if (typeof HOUSE_DRINKS !== "undefined") drinkCards(HOUSE_DRINKS, document.getElementById("house-drinks"));
  }

  /* ---------- Mobile nav ---------- */
  function setupNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    const set = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    window.matchMedia("(min-width: 960px)").addEventListener("change", () => set(false));
  }

  renderStatus();
  renderHours();
  renderMealTimes();
  renderSpecials();
  setupWeekToggle();
  renderDrinks();
  setupNav();
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
