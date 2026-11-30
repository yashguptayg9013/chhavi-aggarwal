/* ------------------------------------------------------------------
   Works — edit this list to add, remove or reorder artworks.
   size: what is shown in captions. dims: the two measurements in inches
   (used for the true-scale wall). px: the image file's width × height.
------------------------------------------------------------------- */
const SERIES = {
  etching: "Etchings",
  relief:  "Woodcut & Relief",
  print:   "Lithography & Serigraphy",
  paint:   "Painting & Drawing",
};

const WORKS = [
  { id: "purified",                title: "Purified",                 medium: "Etching",                  series: "etching", size: "19 × 27 in",   dims: [19, 27],   year: 2026, px: [871, 1246] },
  { id: "a-naive-player",          title: "A Naive Player",           medium: "Etching",                  series: "etching", size: "28 × 27 in",   dims: [28, 27],   year: 2026, px: [924, 1041] },
  { id: "desire",                  title: "Desire",                   medium: "Etching",                  series: "etching", size: "19.5 × 17 in", dims: [19.5, 17], year: 2026, px: [831, 894] },
  { id: "i-am-one-of-them",        title: "I Am One of Them",         medium: "Etching",                  series: "etching", size: "15.5 × 13 in", dims: [15.5, 13], year: 2026, px: [860, 899] },
  { id: "time-heals",              title: "Time Heals?",              medium: "Etching",                  series: "etching", size: "18 × 14 in",   dims: [18, 14],   year: 2026, px: [947, 577] },
  { id: "nothing-to-wear",         title: "Nothing to Wear",          medium: "Etching",                  series: "etching", size: "17 × 15 in",   dims: [17, 15],   year: 2025, px: [919, 886] },
  { id: "too-naive-for-the-world", title: "Too Naive for the World",  medium: "Etching",                  series: "etching", size: "25.5 × 19 in", dims: [25.5, 19], year: 2025, px: [959, 671] },
  { id: "only-focus",              title: "Only Focus",               medium: "Etching",                  series: "etching", size: "20 × 11.5 in", dims: [20, 11.5], year: 2025, px: [567, 1045] },
  { id: "binge-eating",            title: "Binge Eating",             medium: "Etching",                  series: "etching", size: "13 × 14 in",   dims: [13, 14],   year: 2025, px: [878, 936] },

  { id: "burden-of-beauty",        title: "Burden of Beauty",         medium: "Woodcut, triptych",        series: "relief",  size: "7 × 5 ft",     dims: [84, 60],   year: 2025, px: [917, 606] },
  { id: "may-be-in-dreams",        title: "May Be in Dreams?",        medium: "Woodcut",                  series: "relief",  size: "3 × 5 ft",     dims: [36, 60],   year: 2026, px: [975, 500] },
  { id: "loves-me-loves-me-not",   title: "Loves Me? Loves Me Not?",  medium: "Installation, wood carving", series: "relief", size: "4 × 3 ft",    dims: [48, 36],   year: 2025, px: [779, 1045] },

  { id: "under-surveillance",      title: "Under Surveillance",       medium: "Lithograph",               series: "print",   size: "16 × 24 in",   dims: [16, 24],   year: 2026, px: [1004, 659] },
  { id: "gaze-ii",                 title: "Gaze II",                  medium: "Serigraph on canvas",      series: "print",   size: "27 × 17.5 in", dims: [27, 17.5], year: 2026, px: [756, 1186] },
  { id: "about-to-blast",          title: "About to Blast",           medium: "Oleograph",                series: "print",   size: "24 × 20 in",   dims: [24, 20],   year: 2024, px: [737, 985] },
  { id: "whats-being-alive",       title: "What’s Being Alive?",      medium: "Serigraph",                series: "print",   size: "24 × 20 in",   dims: [24, 20],   year: 2024, px: [787, 1030] },

  { id: "just-look-at-you",        title: "Just Look at You",         medium: "Acrylic",                  series: "paint",   size: "70 × 46 in",   dims: [70, 46],   year: 2025, px: [979, 607] },
  { id: "unstoppable-gaze",        title: "Unstoppable Gaze",         medium: "Mixed media",              series: "paint",   size: "28 × 16 in",   dims: [28, 16],   year: 2025, px: [575, 1019] },
  { id: "labelling",               title: "Labelling",                medium: "Drawing ink",              series: "paint",   size: "30 × 32 in",   dims: [30, 32],   year: 2025, px: [846, 922] },
  { id: "finding-love",            title: "Finding Love",             medium: "Acrylic",                  series: "paint",   size: "20 × 30 in",   dims: [20, 30],   year: 2026, px: [757, 1113] },
  { id: "absorbing-in-sorrow",     title: "Absorbing in Sorrow",      medium: "Oil pastel",               series: "paint",   size: "",             dims: [14, 10.5], year: 2026, px: [799, 1055], approx: true },
  { id: "quick-snack",             title: "Quick Snack",              medium: "Acrylic",                  series: "paint",   size: "9 × 10 in",    dims: [9, 10],    year: 2025, px: [789, 1033] },
];

const byId = Object.fromEntries(WORKS.map(w => [w.id, w]));
const img = id => `images/works/${id}.jpg`;
const meta = w => [w.medium, w.size, w.year].filter(Boolean).join(" · ");
const $ = s => document.querySelector(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- grid + filters ---------- */
const grid = $("#grid");
grid.innerHTML = WORKS.map(w => `
  <li data-series="${w.series}">
    <button class="card" data-open="${w.id}">
      <div class="frame"><img src="${img(w.id)}" alt="${w.title} — ${w.medium.toLowerCase()}, ${w.year}" width="${w.px[0]}" height="${w.px[1]}" loading="lazy"></div>
      <h3>${w.title}</h3>
      <p>${meta(w)}</p>
    </button>
  </li>`).join("");

const filters = $("#filters");
const counts = WORKS.reduce((m, w) => (m[w.series] = (m[w.series] || 0) + 1, m), {});
filters.innerHTML = [["all", "All works", WORKS.length], ...Object.entries(SERIES).map(([k, v]) => [k, v, counts[k]])]
  .map(([k, label, n], i) => `<button class="chip" role="tab" data-filter="${k}" aria-selected="${i === 0}">${label}<span class="n">${n}</span></button>`).join("");

let currentFilter = "all";
filters.addEventListener("click", e => {
  const b = e.target.closest("[data-filter]"); if (!b) return;
  currentFilter = b.dataset.filter;
  filters.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-selected", c === b));
  grid.querySelectorAll("li").forEach(li => li.hidden = currentFilter !== "all" && li.dataset.series !== currentFilter);
});

/* ---------- lightbox ---------- */
const lb = $("#lightbox"), lbImg = $("#lbImg");
let lbList = [], lbIndex = 0, lastFocus = null;

function openWork(id, list) {
  lbList = list || WORKS.filter(w => currentFilter === "all" || w.series === currentFilter).map(w => w.id);
  if (!lbList.includes(id)) lbList = WORKS.map(w => w.id);
  lbIndex = lbList.indexOf(id);
  lastFocus = document.activeElement;
  showWork();
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lbClose").focus();
}
function showWork() {
  const w = byId[lbList[lbIndex]];
  lbImg.src = img(w.id);
  lbImg.alt = `${w.title} — ${w.medium.toLowerCase()}, ${w.year}`;
  $("#lbTitle").textContent = w.title;
  $("#lbMeta").textContent = meta(w);
  $("#lbEnquire").dataset.work = w.id;
}
function closeWork() {
  lb.hidden = true;
  document.body.style.overflow = "";
  lastFocus && lastFocus.focus();
}
const step = d => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showWork(); };

document.addEventListener("click", e => {
  const t = e.target.closest("[data-open]");
  if (t && !wallDragged) { e.preventDefault(); openWork(t.dataset.open, t.dataset.list ? JSON.parse(t.dataset.list) : null); }
});
$("#lbClose").onclick = closeWork;
$("#lbPrev").onclick = () => step(-1);
$("#lbNext").onclick = () => step(1);
lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-figure")) closeWork(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeWork();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});
$("#lbEnquire").addEventListener("click", e => {
  e.preventDefault();
  $("#workSelect").value = e.currentTarget.dataset.work;
  closeWork();
  $("#enquire").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  setTimeout(() => $("#enquireForm [name=name]").focus({ preventScroll: true }), 600);
});

/* ---------- the wall (true scale) ---------- */
const EYE_LEVEL = 57;   // inches — standard gallery hanging height
const PERSON = 64;      // inches — a 5′4″ figure for scale
const FLOOR = 46;       // px of floor at the bottom of the wall
const viewport = $("#wallViewport"), track = $("#wallTrack");
let scale = 0, fitScale = 0, wallDragged = false;

function workSize(w) {
  const [a, b] = w.dims, long = Math.max(a, b), short = Math.min(a, b);
  const ratio = w.px[0] / w.px[1];
  // trust the photo's proportions; use the larger measurement for the longer side
  return ratio >= 1 ? [long, long / ratio] : [long * ratio, long];
}

function buildWall(keepCenter) {
  const H = viewport.clientHeight;
  const tallest = Math.max(...WORKS.map(w => EYE_LEVEL + workSize(w)[1] / 2));
  fitScale = (H - FLOOR - 110) / tallest;
  if (!scale) scale = fitScale;
  const s = scale;
  const trackH = Math.max(H, tallest * s + FLOOR + 110);
  const floorY = trackH - FLOOR;
  const centerFrac = keepCenter ? (viewport.scrollLeft + viewport.clientWidth / 2) / (track.scrollWidth || 1) : 0;

  let x = 48, html = "";
  // the figure
  const pw = PERSON * 0.27 * s, ph = PERSON * s;
  html += `<div class="wall-person" style="left:${x}px;top:${floorY - ph}px;width:${pw}px;height:${ph}px" aria-hidden="true">${PERSON_SVG}<span>5′4″ figure<br>for scale</span></div>`;
  x += pw + Math.max(90, 34 * s);

  const ids = WORKS.map(w => w.id);
  for (const [key, label] of Object.entries(SERIES)) {
    html += `<div class="wall-label" style="left:${x}px">${label}<small>${counts[key]} works</small></div>`;
    for (const w of WORKS.filter(w => w.series === key)) {
      const [iw, ih] = workSize(w);
      const pxW = iw * s, pxH = ih * s;
      const top = floorY - (EYE_LEVEL + ih / 2) * s;
      html += `<button class="wall-item" data-open="${w.id}" data-list='${JSON.stringify(ids)}' style="left:${x}px;top:${top}px;width:${pxW}px;height:${pxH}px" aria-label="${w.title}, ${meta(w)}">
        <img src="${img(w.id)}" alt="" loading="lazy" draggable="false">
        <span class="tag"><b>${w.title}</b>${w.size || "Size not recorded"}</span>
      </button>`;
      x += pxW + Math.max(70, 16 * s);
    }
    x += Math.max(60, 26 * s);
  }
  track.style.width = x + 40 + "px";
  track.style.height = trackH + "px";
  track.innerHTML = html + `<div style="position:absolute;left:0;right:0;bottom:0;height:${FLOOR}px;background:linear-gradient(#d8cfc1,#cbc0b0)"></div>`;
  viewport.scrollTop = trackH;
  if (keepCenter) viewport.scrollLeft = centerFrac * x - viewport.clientWidth / 2;
  $("#wallScale").textContent = `${Math.round((scale / fitScale) * 100)}% · 1 ft ≈ ${Math.round(12 * s)} px`;
}

const PERSON_SVG = `<svg viewBox="0 0 27 100" preserveAspectRatio="none" fill="currentColor"><circle cx="13.5" cy="6" r="5.4"/><path d="M8 13.5h11c2.6 0 4.4 1.8 4.7 4.4l2 23.5c.2 1.6-2.6 2-3 .4L20 22.5v30L19 97c0 1.8-3.4 1.8-3.6 0L13.8 58h-.6L11.6 97c-.2 1.8-3.6 1.8-3.6 0L7 52.5v-30L4.3 41.8c-.4 1.6-3.2 1.2-3-.4l2-23.5C3.6 15.3 5.4 13.5 8 13.5z"/></svg>`;

buildWall();
let rT; addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { const f = scale / fitScale; scale = 0; buildWall(); scale = fitScale * f; buildWall(true); }, 150); });
$("#zoomIn").onclick = () => { scale = Math.min(scale * 1.3, fitScale * 4); buildWall(true); };
$("#zoomOut").onclick = () => { scale = Math.max(scale / 1.3, fitScale * 0.5); buildWall(true); };

// drag to pan
let drag = null;
viewport.addEventListener("pointerdown", e => {
  if (e.pointerType === "touch") return; // touch scrolls natively
  drag = { x: e.clientX, y: e.clientY, sl: viewport.scrollLeft, st: viewport.scrollTop, moved: false };
});
addEventListener("pointermove", e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; viewport.classList.add("dragging"); }
  if (drag.moved) { viewport.scrollLeft = drag.sl - dx; viewport.scrollTop = drag.st - dy; }
});
addEventListener("pointerup", () => {
  if (!drag) return;
  wallDragged = drag.moved;
  viewport.classList.remove("dragging");
  drag = null;
  setTimeout(() => wallDragged = false, 0);
});
// vertical wheel walks along the wall, until you reach either end
viewport.addEventListener("wheel", e => {
  if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  const max = viewport.scrollWidth - viewport.clientWidth;
  if ((e.deltaY > 0 && viewport.scrollLeft < max - 1) || (e.deltaY < 0 && viewport.scrollLeft > 0)) {
    e.preventDefault();
    viewport.scrollLeft += e.deltaY;
  }
}, { passive: false });
viewport.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") viewport.scrollLeft += 120;
  if (e.key === "ArrowLeft") viewport.scrollLeft -= 120;
});

/* ---------- the watching eyes ---------- */
const eyesBox = $("#eyes");
const eyes = [];
(function makeEyes() {
  const spots = [];
  const n = innerWidth < 720 ? 9 : 15;
  let tries = 0;
  while (spots.length < n && tries++ < 600) {
    const x = Math.random() * 96 + 2, y = Math.random() * 94 + 3;
    if (x > 21 && x < 81 && y > 12 && y < 97) continue;            // keep clear of the artwork and its caption
    if (spots.some(p => Math.hypot(p.x - x, (p.y - y) * 0.8) < 11)) continue;
    spots.push({ x, y });
  }
  spots.forEach((p, i) => {
    const w = 34 + Math.random() * 62;
    const red = i === 3;
    const el = document.createElement("div");
    el.innerHTML = `<svg class="eye${red ? " red" : ""}" viewBox="-30 -16 60 32" width="${w}" height="${w * 32 / 60}"
        style="left:${p.x}%;top:${p.y}%;transform:translate(-50%,-50%) rotate(${(Math.random() - .5) * 22}deg);--o:${(.55 + Math.random() * .45).toFixed(2)};animation-delay:${(.2 + i * .08).toFixed(2)}s">
      <defs><clipPath id="eyeclip${i}"><path d="M-28 0Q0-22 28 0Q0 22-28 0Z"/></clipPath></defs>
      <g class="inner">
        <path class="lid" d="M-28 0Q0-22 28 0Q0 22-28 0Z"/>
        <g clip-path="url(#eyeclip${i})"><g class="look"><circle class="iris" r="9"/><circle class="pupil" r="4.6"/></g></g>
        <path d="M-28 0Q0-22 28 0Q0 22-28 0Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
      </g>
    </svg>`;
    const svg = el.firstElementChild;
    eyesBox.appendChild(svg);
    eyes.push({ svg, look: svg.querySelector(".look") });
  });
})();

let target = null, lastMove = 0, raf = 0;
function aim() {
  raf = 0;
  for (const e of eyes) {
    const r = e.svg.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = target.x - cx, dy = target.y - cy, d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 260);
    e.look.style.transform = `translate(${(dx / d) * 11 * k}px, ${(dy / d) * 6 * k}px)`;
  }
}
function lookAt(x, y) { target = { x, y }; if (!raf) raf = requestAnimationFrame(aim); }
addEventListener("pointermove", e => { if (e.pointerType !== "touch") { lastMove = Date.now(); lookAt(e.clientX, e.clientY); } }, { passive: true });
addEventListener("pointerdown", e => { lastMove = Date.now(); lookAt(e.clientX, e.clientY); }, { passive: true });

if (!reduceMotion) {
  // when nobody is moving the mouse, the eyes wander on their own
  setInterval(() => {
    if (Date.now() - lastMove < 2500) return;
    lookAt(Math.random() * innerWidth, Math.random() * innerHeight * 0.8);
  }, 1600);
  // blinking
  setInterval(() => {
    const e = eyes[Math.floor(Math.random() * eyes.length)];
    if (!e) return;
    e.svg.classList.add("blink");
    setTimeout(() => e.svg.classList.remove("blink"), 140);
  }, 700);
}

/* ---------- enquiry form ---------- */
const select = $("#workSelect");
Object.entries(SERIES).forEach(([k, label]) => {
  const g = document.createElement("optgroup"); g.label = label;
  WORKS.filter(w => w.series === k).forEach(w => g.appendChild(new Option(`${w.title} (${w.year})`, w.id)));
  select.appendChild(g);
});
$("#enquireForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), w = byId[f.get("work")];
  const subject = w ? `Enquiry: ${w.title} (${w.year})` : "Enquiry from your website";
  const body = `${f.get("message")}\n\n— ${f.get("name")}\n${f.get("email")}`;
  location.href = `mailto:chhaviaggarwal2000@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

/* ---------- loader ---------- */
(function runLoader() {
  const root = document.documentElement, loader = $("#loader");
  const finish = () => { root.classList.remove("loading"); loader && loader.remove(); };
  if (!loader || root.classList.contains("intro-seen")) return finish();

  const MIN = reduceMotion ? 500 : 2200;  // shortest time the intro shows
  const MAX = 5000;                        // never hold visitors longer than this
  const heroImg = $(".hero-frame img");
  let ready = false;
  Promise.all([
    document.fonts ? document.fonts.ready : null,
    heroImg.complete ? null : new Promise(r => { heroImg.onload = heroImg.onerror = r; }),
  ]).then(() => ready = true);
  setTimeout(() => ready = true, MAX);

  const count = $("#loaderCount"), bar = $("#loaderBar"), start = performance.now();
  let shown = 0;
  (function tick(now) {
    const t = Math.min(1, (now - start) / MIN);
    const eased = 1 - Math.pow(1 - t, 3);
    shown = Math.max(shown, Math.min(ready ? 1 : 0.92, eased));
    count.textContent = Math.round(shown * 100);
    bar.style.width = shown * 100 + "%";
    if (shown < 1) return requestAnimationFrame(tick);

    loader.classList.add("blink");
    setTimeout(() => {
      loader.classList.remove("blink");
      loader.classList.add("out");
      root.classList.remove("loading");
      try { sessionStorage.setItem("ca-intro", "1"); } catch (e) {}
      setTimeout(() => loader.remove(), 1100);
    }, 220);
  })(start);
})();

/* ---------- small things ---------- */
$("#year").textContent = new Date().getFullYear();
const bar = $(".topbar");
addEventListener("scroll", () => bar.classList.toggle("scrolled", scrollY > 10), { passive: true });
const navLinks = [...document.querySelectorAll(".topnav a")];
const sectionObserver = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
["work", "wall", "about", "enquire"].forEach(id => sectionObserver.observe(document.getElementById(id)));
