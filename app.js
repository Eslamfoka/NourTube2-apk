// NourTube2 Web - single-page preview app (sample data).
// Hash routing: #/ hub, #/live, #/movies, #/series, #/play/<kind>/<id>, #/detail/<kind>/<id>
(function () {
  "use strict";

  // ---- i18n -------------------------------------------------------------
  const STR = {
    en: {
      tagline: "Web preview - sample data",
      notice: "Preview running on bundled SAMPLE data. Real portals, live channels and downloads need the Android app: browsers block most IPTV portals (CORS / http mixed content) and cannot run the app's background player or download engine.",
      live: "LIVE TV", movies: "MOVIES", series: "SERIES",
      favourites: "FAVOURITES", all: "ALL", continueWatching: "CONTINUE WATCHING",
      updated: "Updated", justNow: "just now",
      play: "Play", back: "Back", episodes: "Episodes", season: "Season 1",
      fit: "Fit", fill: "Fill", fullscreen: "Fullscreen",
      home: "Home", liveTab: "Live TV", moviesTab: "Movies", seriesTab: "Series",
      samplePlayerNote: "Every title plays the bundled sample video in this preview.",
      dir: "ltr", langBtn: "العربية", themeBtn: "☾ / ☀",
    },
    ar: {
      tagline: "نسخة الويب - بيانات تجريبية",
      notice: "هذه النسخة تعمل ببيانات تجريبية (SAMPLE). القنوات الحقيقية والبث المباشر والتحميلات تحتاج تطبيق أندرويد: المتصفح يحجب أغلب بوابات IPTV (CORS / محتوى مختلط http) ولا يمكنه تشغيل مشغل الخلفية أو محرك التحميلات الخاص بالتطبيق.",
      live: "البث المباشر", movies: "الأفلام", series: "المسلسلات",
      favourites: "المفضلة", all: "الكل", continueWatching: "متابعة المشاهدة",
      updated: "آخر تحديث", justNow: "الآن",
      play: "تشغيل", back: "رجوع", episodes: "الحلقات", season: "الموسم 1",
      fit: "ملاءمة", fill: "ملء", fullscreen: "ملء الشاشة",
      home: "الرئيسية", liveTab: "مباشر", moviesTab: "أفلام", seriesTab: "مسلسلات",
      samplePlayerNote: "كل المحتوى يشغّل الفيديو التجريبي المرفق في هذه النسخة.",
      dir: "rtl", langBtn: "English", themeBtn: "☾ / ☀",
    },
  };

  const store = {
    get(k, d) { try { const v = localStorage.getItem("nt2web:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("nt2web:" + k, JSON.stringify(v)); } catch (e) {} },
  };

  let lang = store.get("lang", "ar");
  let theme = store.get("theme", "dark");
  let favMovies = new Set(store.get("favMovies", []));
  let favSeries = new Set(store.get("favSeries", []));
  let positions = store.get("positions", {}); // id -> {t, d, title, kind, updated}

  const t = () => STR[lang];
  const $ = (sel) => document.querySelector(sel);
  const el = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function applyChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = t().dir;
    document.body.classList.toggle("light", theme === "light");
    $("#langBtn").textContent = t().langBtn;
    $("#themeBtn").textContent = t().themeBtn;
    $("#clock").textContent = new Date().toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" });
    document.querySelectorAll("footer .tab").forEach((b) => b.classList.toggle("active", b.dataset.route === currentTab()));
    renderStaticLabels();
  }

  function renderStaticLabels() {
    $("#tabHome").innerHTML = '<span class="ico">⌂</span>' + t().home;
    $("#tabLive").innerHTML = '<span class="ico">📺</span>' + t().liveTab;
    $("#tabMovies").innerHTML = '<span class="ico">🎬</span>' + t().moviesTab;
    $("#tabSeries").innerHTML = '<span class="ico">🎞</span>' + t().seriesTab;
  }

  function currentTab() {
    const h = location.hash;
    if (h.startsWith("#/live") || h.startsWith("#/play/live")) return "#/live";
    if (h.startsWith("#/movies") || h.startsWith("#/detail/movie") || h.startsWith("#/play/movie")) return "#/movies";
    if (h.startsWith("#/series") || h.startsWith("#/detail/series") || h.startsWith("#/play/series")) return "#/series";
    return "#/";
  }

  // ---- pages ------------------------------------------------------------
  function hubPage() {
    return `
      <div class="notice">${t().notice}</div>
      <div class="cards">
        <div class="card live" data-go="#/live">
          <div class="glyph">📺</div><h3>${t().live}</h3>
          <small>${t().updated}<br>${t().justNow}</small>
        </div>
        <div class="card movies" data-go="#/movies">
          <div class="glyph">🎬</div><h3>${t().movies}</h3>
          <small>${t().updated}<br>${t().justNow}</small>
        </div>
        <div class="card series" data-go="#/series">
          <div class="glyph">🎞</div><h3>${t().series}</h3>
          <small>${t().updated}<br>${t().justNow}</small>
        </div>
      </div>`;
  }

  function livePage(cat) {
    cat = cat || "all";
    const cats = [{ id: "all", name: t().all }].concat(SAMPLE.liveCategories);
    const list = SAMPLE.channels.filter((c) => cat === "all" || c.cat === cat);
    return `
      <div class="backrow"><button class="btn" data-go="#/">← ${t().back}</button></div>
      <h2 class="section-title">${t().live}</h2>
      <div class="chips">${cats.map((c) => `<button class="chip ${c.id === cat ? "active" : ""}" data-go="#/live/${c.id}">${esc(c.name)}</button>`).join("")}</div>
      <div class="grid channels">
        ${list.map((c) => `
          <div class="tile channel" data-go="#/play/live/${c.id}">
            <span class="badge-live">● LIVE</span>
            <img src="${c.logo}" alt="">
            <div class="tname">${esc(c.name)}</div>
            <div class="tcount">${c.num}</div>
          </div>`).join("")}
      </div>`;
  }

  function vodSectionPage(kind) {
    const isMovies = kind === "movies";
    const cats = isMovies ? SAMPLE.movieCategories : SAMPLE.seriesCategories;
    const items = isMovies ? SAMPLE.movies : SAMPLE.series;
    const favs = isMovies ? favMovies : favSeries;
    const cont = continueItems(isMovies ? "movie" : "series");
    const tiles = [];
    if (cont.length) tiles.push(`<div class="tile" data-go="#/movies" data-bucket="continue"><div style="font-size:44px">▶</div><div class="tname">${t().continueWatching}</div><div class="tcount">${cont.length}</div></div>`);
    if (favs.size) tiles.push(`<div class="tile" data-bucket="fav"><div style="font-size:44px;color:var(--gold)">★</div><div class="tname">${t().favourites}</div><div class="tcount">${favs.size}</div></div>`);
    tiles.push(`<div class="tile" data-bucket="all"><div style="font-size:44px;color:var(--accent)">▦</div><div class="tname">${t().all}</div><div class="tcount">${items.length}</div></div>`);
    cats.forEach((c) => {
      const n = items.filter((m) => m.cat === c.id).length;
      if (n) tiles.push(`<div class="tile" data-bucket="${c.id}"><div style="font-size:44px">🎞</div><div class="tname">${esc(c.name)}</div><div class="tcount">${n}</div></div>`);
    });
    return `
      <div class="backrow"><button class="btn" data-go="#/">← ${t().back}</button></div>
      <h2 class="section-title">${isMovies ? t().movies : t().series}</h2>
      <div id="bucketGrid" class="grid">${tiles.join("")}</div>
      <div id="bucketContent"></div>`;
  }

  function continueItems(kind) {
    return Object.entries(positions)
      .filter(([, p]) => p.kind === kind && p.d > 0 && p.t > 5 && p.t / p.d < 0.95)
      .sort((a, b) => b[1].updated - a[1].updated)
      .map(([id]) => id);
  }

  function bucketContent(kind, bucket) {
    const isMovies = kind === "movies";
    const items = isMovies ? SAMPLE.movies : SAMPLE.series;
    const favs = isMovies ? favMovies : favSeries;
    let list;
    if (bucket === "continue") {
      const ids = new Set(continueItems(isMovies ? "movie" : "series"));
      list = items.filter((m) => ids.has(m.id));
    } else if (bucket === "fav") list = items.filter((m) => favs.has(m.id));
    else if (bucket === "all") list = items;
    else list = items.filter((m) => m.cat === bucket);
    if (!list.length) return `<p class="subtle">…</p>`;
    return `<div class="grid" style="margin-top:16px">${list.map((m) => tileFor(m, isMovies ? "movie" : "series")).join("")}</div>`;
  }

  function tileFor(m, kind) {
    const favs = kind === "movie" ? favMovies : favSeries;
    const on = favs.has(m.id);
    return `
      <div class="tile" data-go="#/detail/${kind}/${m.id}">
        <button class="heart ${on ? "on" : ""}" data-fav="${kind}:${m.id}">${on ? "♥" : "♡"}</button>
        <img src="${m.poster || m.cover}" alt="">
        <div class="tname">${esc(m.name)}</div>
      </div>`;
  }

  function detailPage(kind, id) {
    const isMovie = kind === "movie";
    const items = isMovie ? SAMPLE.movies : SAMPLE.series;
    const m = items.find((x) => x.id === id);
    if (!m) return `<p class="subtle">?</p>`;
    const favs = isMovie ? favMovies : favSeries;
    const on = favs.has(m.id);
    const pos = positions[m.id];
    let eps = "";
    if (!isMovie) {
      eps = `<h3>${t().episodes} · ${t().season}</h3><div class="ep-list">` +
        [1, 2, 3].map((n) => `<div class="ep" data-go="#/play/series/${m.id}"><span>S01E0${n} · SAMPLE · Episode ${n}</span><span>▶</span></div>`).join("") + "</div>";
    }
    return `
      <div class="backrow"><button class="btn" data-go="#/${isMovie ? "movies" : "series"}">← ${t().back}</button></div>
      <div class="detail">
        <img src="${m.poster || m.cover}" alt="">
        <div class="meta">
          <h2>${esc(m.name)}</h2>
          <p class="subtle">${isMovie ? "" : (m.year || "")}</p>
          <p class="subtle">${t().samplePlayerNote}</p>
          ${pos && pos.t > 5 ? `<p class="subtle">⏱ ${Math.floor(pos.t / 60)}:${String(Math.floor(pos.t % 60)).padStart(2, "0")}</p>` : ""}
          <p>
            <button class="btn btn-accent" data-go="#/play/${kind}/${m.id}">▶ ${t().play}</button>
            <button class="btn" data-fav="${kind}:${m.id}">${on ? "♥" : "♡"} ${t().favourites}</button>
          </p>
        </div>
      </div>
      ${eps}`;
  }

  function playPage(kind, id) {
    let title = "", poster = "";
    if (kind === "live") { const c = SAMPLE.channels.find((x) => x.id === id); title = c ? c.name : ""; poster = c ? c.logo : ""; }
    else { const items = kind === "movie" ? SAMPLE.movies : SAMPLE.series; const m = items.find((x) => x.id === id); title = m ? m.name : ""; poster = m ? (m.poster || m.cover) : ""; }
    return `
      <div class="backrow"><button class="btn" data-go="${kind === "live" ? "#/live" : "#/detail/" + kind + "/" + id}">← ${t().back}</button></div>
      <div class="player-wrap">
        <div class="player-title">${esc(title)}</div>
        <div class="subtle">${kind === "live" ? '<span class="badge-live">● LIVE</span> ' : ""}${t().samplePlayerNote}</div>
        <video id="vid" class="fit" controls playsinline preload="metadata" poster="${poster}" src="${SAMPLE.video}"></video>
        <div class="player-bar">
          <button class="btn" id="aspectBtn">${t().fit}</button>
          <button class="btn" id="fsBtn">${t().fullscreen}</button>
        </div>
      </div>`;
  }

  // ---- mount ------------------------------------------------------------
  const main = () => $("#main");

  function mount(html) {
    const m = main();
    m.innerHTML = html;
    m.querySelectorAll("[data-go]").forEach((n) => n.addEventListener("click", (e) => { location.hash = n.dataset.go; e.stopPropagation(); }));
    m.querySelectorAll("[data-fav]").forEach((n) => n.addEventListener("click", (e) => {
      e.stopPropagation();
      const [kind, id] = n.dataset.fav.split(":");
      const set = kind === "movie" ? favMovies : favSeries;
      if (set.has(id)) set.delete(id); else set.add(id);
      store.set(kind === "movie" ? "favMovies" : "favSeries", [...set]);
      route();
    }));
    m.querySelectorAll("[data-bucket]").forEach((n) => n.addEventListener("click", () => {
      const kind = location.hash.startsWith("#/series") ? "series" : "movies";
      $("#bucketContent").innerHTML = bucketContent(kind, n.dataset.bucket);
      $("#bucketContent").querySelectorAll("[data-go]").forEach((x) => x.addEventListener("click", () => { location.hash = x.dataset.go; }));
      $("#bucketContent").querySelectorAll("[data-fav]").forEach((x) => x.addEventListener("click", (e) => {
        e.stopPropagation();
        const [k, id] = x.dataset.fav.split(":");
        const set = k === "movie" ? favMovies : favSeries;
        if (set.has(id)) set.delete(id); else set.add(id);
        store.set(k === "movie" ? "favMovies" : "favSeries", [...set]);
        route();
      }));
    }));
    const vid = $("#vid");
    if (vid) {
      const id = location.hash.split("/").pop();
      const kind = location.hash.split("/")[2];
      const saved = positions[id];
      if (saved && saved.t > 5) vid.currentTime = saved.t;
      vid.addEventListener("timeupdate", () => {
        if (!vid.duration) return;
        positions[id] = { t: vid.currentTime, d: vid.duration, kind, updated: Date.now() };
        store.set("positions", positions);
      });
      $("#aspectBtn").addEventListener("click", () => {
        const fill = vid.classList.toggle("fill");
        vid.classList.toggle("fit", !fill);
        $("#aspectBtn").textContent = fill ? t().fill : t().fit;
      });
      $("#fsBtn").addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (vid.requestFullscreen) vid.requestFullscreen();
      });
    }
    applyChrome();
  }

  function route() {
    const h = location.hash || "#/";
    const parts = h.split("/");
    if (h === "#/" || h === "#") mount(hubPage());
    else if (parts[1] === "live" && parts.length === 2) mount(livePage());
    else if (parts[1] === "live") mount(livePage(parts[2]));
    else if (parts[1] === "movies" || parts[1] === "series") mount(vodSectionPage(parts[1]));
    else if (parts[1] === "detail") mount(detailPage(parts[2], parts[3]));
    else if (parts[1] === "play") mount(playPage(parts[2], parts[3]));
    else mount(hubPage());
  }

  // ---- boot -------------------------------------------------------------
  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", () => {
    $("#langBtn").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; store.set("lang", lang); route(); });
    $("#themeBtn").addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; store.set("theme", theme); route(); });
    document.querySelectorAll("footer .tab").forEach((b) => b.addEventListener("click", () => { location.hash = b.dataset.route; }));
    route();
  });
})();
