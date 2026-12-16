/* ==========================================================================
   Hamdy Yahia — Portfolio · V8
   No dependencies. Sections:
   1) Translations   2) Language   3) Intro   4) Header   5) Reveal
   6) Hero parallax  7) Cube       8) Project dialog   9) Contact links
   ========================================================================== */
(() => {
"use strict";

const CONFIG = window.SITE_CONFIG || { contact: {}, projects: [] };
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k){ try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v){ try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  sget(k){ try { return sessionStorage.getItem(k); } catch { return null; } },
  sset(k, v){ try { sessionStorage.setItem(k, v); } catch { /* private mode */ } }
};

/* ---------- 1) Translations ---------- */
const translations = {
  ar: {
    pageTitle: "حمدي يحيى | مصمم ومبدع رقمي",
    skip: "تخطَّ إلى المحتوى", navLabel: "التنقل الرئيسي", menuLabel: "القائمة",
    portraitLabel: "الصورة الشخصية لحمدي يحيى", cubeLabel: "مكعب تفاعلي لمعرض الأعمال. استخدم أسهم لوحة المفاتيح لتدويره.",
    navHome: "الرئيسية", navWorks: "الأعمال", navAbout: "من أنا", navServices: "الخدمات", navContact: "تواصل",
    welcomeEyebrow: "مرحباً، أنا", welcomeTitle: "أفكار تترك أثراً.",
    welcomeText: "أصمم وأطور تجارب رقمية وهويات بصرية وحملات إعلانية، وأوظف الإبداع والتقنية لصناعة أعمال لها حضورها.",
    explore: "استكشف الأعمال", contactMe: "تواصل معي",
    specialty1: "تصميم مواقع", specialty2: "هويات بصرية", specialty3: "موشن جرافيك", specialty4: "3D",
    worksEyebrow: "معرض الأعمال", cubeTitle: "استكشف <em>الأعمال.</em>",
    cubeHint: "اسحب المكعب لتدويره في جميع الاتجاهات. المس أي مربع لفتح مساحة المشروع.",
    drag: "اسحب باللمس أو الماوس", cubeFootnote: "يمكن تخصيص كل مساحة بصورة أو مشروع مستقل عند إضافة أعمالك.",
    aboutEyebrow: "نبذة عني", aboutTitle: "التصميم ليس شكلاً فقط،<br><em>بل إحساس وفكرة.</em>",
    aboutText: "أنا حمدي يحيى، مصمم ومهتم بالتجارب الرقمية. أعمل على تحويل الأفكار إلى هويات واضحة، ومواقع جذابة، وحملات بصرية، ومحتوى متحرك يجمع بين الإبداع والتقنية.",
    skill1: "تصميم", skill2: "ويب", skill3: "ذكاء اصطناعي", skill4: "هوية بصرية", skill5: "موشن جرافيك",
    servicesEyebrow: "ماذا أقدم", servicesTitle: "مجالات <em>العمل.</em>",
    s1: "تصميم المواقع", sd1: "تجارب رقمية حديثة ومتجاوبة.",
    s2: "الهويات البصرية", sd2: "شعارات وأنظمة بصرية متكاملة.",
    s3: "الذكاء الاصطناعي", sd3: "حلول وأفكار إبداعية بأدوات الذكاء الاصطناعي.",
    s4: "الحملات الإعلانية", sd4: "مفاهيم إعلانية ومخرجات بصرية مؤثرة.",
    s5: "الموشن جرافيك", sd5: "تحريك بصري وسرد قصصي.",
    contactEyebrow: "لنتواصل", contactTitle: "لديك فكرة؟<br><em>لنصنعها معاً.</em>",
    contactText: "يسعدني التعاون في المشاريع الإبداعية والتجارب الرقمية.",
    footerName: "حمدي يحيى — مصمم ومبدع رقمي", backTop: "العودة للأعلى ↑",
    close: "إغلاق", popNote: "يمكن إضافة تفاصيل المشروع وصوره هنا.",
    projectDefaultTitle: "مساحة مشروع",
    projectDefaultDesc: "هذه مساحة مخصصة لأحد أعمال حمدي يحيى. يمكن إضافة صورة المشروع ووصفه وتفاصيله عند تجهيز ملفاته.",
    openProject: "افتح مساحة المشروع", visitProject: "زيارة المشروع ↗", of: "من",
    mail: "البريد الإلكتروني"
  },
  en: {
    pageTitle: "Hamdy Yahia | Designer & Digital Creative",
    skip: "Skip to content", navLabel: "Main navigation", menuLabel: "Menu",
    portraitLabel: "Portrait of Hamdy Yahia", cubeLabel: "Interactive portfolio cube. Use the arrow keys to rotate it.",
    navHome: "HOME", navWorks: "WORK", navAbout: "ABOUT", navServices: "SERVICES", navContact: "CONTACT",
    welcomeEyebrow: "HELLO, I'M", welcomeTitle: "Ideas that leave a mark.",
    welcomeText: "Designer focused on visual identities, website experiences, advertising campaigns and creative content shaped with design and AI tools.",
    explore: "EXPLORE MY WORK", contactMe: "LET'S TALK",
    specialty1: "WEBSITE DESIGN", specialty2: "VISUAL IDENTITY", specialty3: "MOTION GRAPHICS", specialty4: "3D",
    worksEyebrow: "SELECTED WORK", cubeTitle: "EXPLORE THE <em>WORK.</em>",
    cubeHint: "Drag the cube in any direction. Tap a tile to open its project space.",
    drag: "DRAG WITH MOUSE OR TOUCH", cubeFootnote: "Each tile can become a dedicated space for a project or visual when your work is added.",
    aboutEyebrow: "ABOUT ME", aboutTitle: "Design is more than form.<br><em>It's feeling and thought.</em>",
    aboutText: "I'm Hamdy Yahia, a designer interested in digital experiences. I turn ideas into clear identities, engaging websites, visual campaigns and motion-led content that brings creativity and technology together.",
    skill1: "DESIGN", skill2: "WEB", skill3: "ARTIFICIAL INTELLIGENCE", skill4: "BRANDING", skill5: "MOTION GRAPHICS",
    servicesEyebrow: "WHAT I DO", servicesTitle: "MY <em>EXPERTISE.</em>",
    s1: "Website design", sd1: "Modern, responsive digital experiences.",
    s2: "Visual identities", sd2: "Distinctive logos and complete visual systems.",
    s3: "Artificial intelligence", sd3: "Creative ideas and solutions using AI tools.",
    s4: "Advertising campaigns", sd4: "Campaign concepts and impactful visual outputs.",
    s5: "Motion graphics", sd5: "Visual movement and storytelling.",
    contactEyebrow: "LET'S CONNECT", contactTitle: "Have an idea?<br><em>Let's make it real.</em>",
    contactText: "Open to creative collaborations and digital projects.",
    footerName: "Hamdy Yahia — Designer & Creative", backTop: "BACK TO TOP ↑",
    close: "CLOSE", popNote: "Project details and visuals can be added here.",
    projectDefaultTitle: "Project space",
    projectDefaultDesc: "A dedicated space for a Hamdy Yahia project. Add its visuals, description and case-study details when the project assets are ready.",
    openProject: "Open project space", visitProject: "Visit project ↗", of: "of",
    mail: "Email"
  }
};
const t = key => translations[lang][key] ?? key;

/* ---------- 2) Language ---------- */
let lang = store.get("hy-lang") === "en" ? "en" : "ar";
const langBtn = $("#language");
const metaDesc = $('meta[name="description"]');
const descriptions = {
  ar: "حمدي يحيى — مصمم مواقع وهويات بصرية وحملات إعلانية وموشن جرافيك، يوظف الإبداع والذكاء الاصطناعي لصناعة تجارب رقمية مؤثرة.",
  en: "Hamdy Yahia — designer of websites, visual identities, advertising campaigns and motion graphics, using creativity and AI to craft memorable digital experiences."
};

function setLang(next, persist = true){
  lang = next;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-t]").forEach(el => { const v = translations[lang][el.dataset.t]; if (v !== undefined) el.innerHTML = v; });
  $$("[data-t-aria]").forEach(el => { const v = translations[lang][el.dataset.tAria]; if (v !== undefined) el.setAttribute("aria-label", v); });
  document.title = t("pageTitle");
  if (metaDesc) metaDesc.content = descriptions[lang];
  langBtn.textContent = lang === "ar" ? "EN" : "عربي";
  langBtn.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  $$(".cube-tile").forEach(btn => btn.setAttribute("aria-label", `${t("openProject")} ${btn.dataset.n}`));
  if (dlg.open) renderProject(currentProject);
  renderContactLinks();
  if (persist) store.set("hy-lang", lang);
}
langBtn.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

/* ---------- 3) Intro ---------- */
const introEl = $("#introScreen");
const html = document.documentElement;
let introDone = false;

function revealHero(){
  document.body.classList.add("is-ready");
  $$(".welcome .reveal").forEach((el, i) => { el.style.setProperty("--i", i); requestAnimationFrame(() => el.classList.add("in")); });
}
function enterPortfolio(instant = false){
  if (introDone) return;
  introDone = true;
  store.sset("hy-intro", "1");
  detachIntroInput();
  html.classList.remove("intro-active");
  document.body.classList.remove("is-intro");
  introEl.setAttribute("aria-hidden", "true");
  if (instant) { introEl.style.display = "none"; }
  else {
    introEl.classList.add("hide");
    window.setTimeout(() => { introEl.style.display = "none"; }, 1450);
  }
  revealHero();
  if (location.hash === "" ) window.scrollTo(0, 0);
}
let touchY0 = null;
const onWheel = e => { if (e.deltaY > 18) enterPortfolio(); };
const onTouchStart = e => { touchY0 = e.touches[0].clientY; };
const onTouchMove = e => { if (touchY0 !== null && touchY0 - e.touches[0].clientY > 40) enterPortfolio(); };
const onIntroKey = e => { if (["Enter", " ", "ArrowDown", "PageDown", "Escape"].includes(e.key)) { e.preventDefault(); enterPortfolio(); } };
function detachIntroInput(){
  window.removeEventListener("wheel", onWheel);
  window.removeEventListener("touchstart", onTouchStart);
  window.removeEventListener("touchmove", onTouchMove);
  window.removeEventListener("keydown", onIntroKey);
}
$("#enterSite").addEventListener("click", () => enterPortfolio());
if (html.classList.contains("no-intro")) {
  introDone = false; enterPortfolio(true);
} else {
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  window.addEventListener("keydown", onIntroKey);
  window.setTimeout(() => enterPortfolio(), 4600);
}

/* ---------- 4) Header ---------- */
const header = $("#header");
const nav = $("#nav");
const menuBtn = $("#menuBtn");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

function setMenu(open){
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
document.addEventListener("click", e => { if (!e.target.closest("#header")) setMenu(false); });

const navLinks = $$("#nav a");
const sectionIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["home", "cube-gallery", "about", "services", "contact"].forEach(id => { const el = document.getElementById(id); if (el) sectionIO.observe(el); });

/* ---------- 5) Reveal on scroll ---------- */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); } });
}, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
$$(".reveal").forEach(el => { if (!el.closest(".welcome")) revealIO.observe(el); });
$$(".service-list .reveal").forEach((el, i) => el.style.setProperty("--i", i));

/* ---------- 6) Hero parallax (mouse only) ---------- */
(() => {
  const hero = $("#home"), stage = $("#figStage");
  if (!hero || !stage || reduceMotion) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (tx - cx) * .08; cy += (ty - cy) * .08;
    stage.style.setProperty("--mx", cx.toFixed(3));
    stage.style.setProperty("--my", cy.toFixed(3));
    raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > .002) ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  hero.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - .5) * 2;
    ty = ((e.clientY - r.top) / r.height - .5) * 2;
    kick();
  });
  hero.addEventListener("pointerleave", () => { tx = ty = 0; kick(); });
})();

/* ---------- 7) Cube: 6 faces x 9 tiles = 54 project spaces ---------- */
const cube = $("#portfolioCube");
const area = $("#cubeArea");
const faces = [
  { name: "front",  n: [0, 0, 1]  }, { name: "back",   n: [0, 0, -1] },
  { name: "right",  n: [1, 0, 0]  }, { name: "left",   n: [-1, 0, 0] },
  { name: "top",    n: [0, -1, 0] }, { name: "bottom", n: [0, 1, 0]  }
];
const TOTAL = faces.length * 9;
const pad2 = n => String(n).padStart(2, "0");
const tileButtons = [];
let tileCount = 0;

faces.forEach((face, fi) => {
  const el = document.createElement("div");
  el.className = "cube-face " + face.name;
  face.el = el; face.tiles = [];
  for (let i = 0; i < 9; i++) {
    const index = tileCount++;
    const proj = (CONFIG.projects || [])[index];
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "cube-tile"; btn.dataset.n = pad2(index + 1); btn.dataset.index = index;
    btn.style.setProperty("--tile-tone", String((index * 37 + fi * 19) % 100));
    btn.tabIndex = -1;
    const num = document.createElement("span"); num.className = "t-num"; num.textContent = pad2(index + 1);
    if (proj && proj.image) { const art = document.createElement("span"); art.className = "tile-art"; art.style.backgroundImage = `url("${proj.image}")`; btn.append(art); }
    btn.append(num);
    btn.addEventListener("click", () => openProject(index, btn));
    el.append(btn); face.tiles.push(btn); tileButtons.push(btn);
  }
  cube.append(el);
});

let rx = -24, ry = -35, vx = 0, vy = 0;
let dragging = false, moved = false, pid = null, lastX = 0, lastY = 0, startX = 0, startY = 0;
let lastFrame = performance.now(), cubeVisible = true;
const AUTO_SPEED = .10, DRAG_GAIN = .82, MAX_X = 88;
const clampX = v => Math.max(-MAX_X, Math.min(MAX_X, v));

/* Only faces turned toward the viewer are reachable by keyboard / screen readers. */
let facingKey = "";
function updateFacing(){
  const a = ry * Math.PI / 180, b = rx * Math.PI / 180;
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  const key = faces.map(f => {
    const [x, y, z] = f.n;
    const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;      // rotateY
    const z2 = y * sb + z1 * cb;                              // rotateX
    f.visible = z2 > .15; return f.visible ? 1 : 0;
  }).join("");
  if (key === facingKey) return;
  facingKey = key;
  faces.forEach(f => f.tiles.forEach(btn => { btn.tabIndex = -1; btn.setAttribute("aria-hidden", f.visible ? "false" : "true"); }));
  const first = faces.find(f => f.visible); if (first) first.tiles[0].tabIndex = 0;
}
function renderCube(){
  cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  updateFacing();
}

area.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  pid = e.pointerId; startX = lastX = e.clientX; startY = lastY = e.clientY; moved = false; dragging = true; vx = vy = 0;
});
area.addEventListener("pointermove", e => {
  if (!dragging || e.pointerId !== pid) return;
  if (!moved && Math.hypot(e.clientX - startX, e.clientY - startY) < 6) return;
  if (!moved) { moved = true; try { area.setPointerCapture(pid); } catch { /* ignore */ } area.classList.add("dragging"); }
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  ry += dx * DRAG_GAIN; rx = clampX(rx - dy * DRAG_GAIN);
  vy = dx * DRAG_GAIN; vx = -dy * DRAG_GAIN;
  lastX = e.clientX; lastY = e.clientY;
  renderCube();
});
function endDrag(e){
  if (e.pointerId !== pid) return;
  dragging = false; pid = null; area.classList.remove("dragging");
  try { area.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
}
area.addEventListener("pointerup", endDrag);
area.addEventListener("pointercancel", e => { vx = vy = 0; endDrag(e); });
// A drag that began on a tile must not also "click" it.
area.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

area.addEventListener("keydown", e => {
  if (e.target !== area) return;
  const step = 18;
  const map = { ArrowLeft: () => { ry -= step; }, ArrowRight: () => { ry += step; }, ArrowUp: () => { rx = clampX(rx + step); }, ArrowDown: () => { rx = clampX(rx - step); } };
  if (map[e.key]) { e.preventDefault(); map[e.key](); renderCube(); }
});

new IntersectionObserver(([en]) => { cubeVisible = en.isIntersecting; }, { threshold: 0 }).observe(area);

function animateCube(now){
  const dt = Math.min(40, now - lastFrame) / 16.67; lastFrame = now;
  if (cubeVisible && !document.hidden && !dragging) {
    if (Math.abs(vx) + Math.abs(vy) > .025) {
      ry += vy * dt; rx = clampX(rx + vx * dt);
      const k = Math.pow(.94, dt); vx *= k; vy *= k;
    } else {
      vx = vy = 0;
      if (!reduceMotion) { ry += AUTO_SPEED * dt; rx += Math.sin(now / 5200) * .018 * dt; }
    }
    renderCube();
  }
  requestAnimationFrame(animateCube);
}
renderCube();
requestAnimationFrame(animateCube);

/* ---------- 8) Project dialog ---------- */
const dlg = $("#projectPop");
let currentProject = 0;
function renderProject(index){
  const p = (CONFIG.projects || [])[index] || {};
  const isAr = lang === "ar";
  $("#popNum").textContent = `${pad2(index + 1)} / ${TOTAL}`;
  $("#popTitle").textContent = (isAr ? p.titleAr : p.titleEn) || t("projectDefaultTitle");
  $("#popDesc").textContent  = (isAr ? p.descAr  : p.descEn)  || t("projectDefaultDesc");
  const img = $("#popImage");
  img.textContent = p.image ? "" : pad2(index + 1);
  img.style.backgroundImage = p.image ? `url("${p.image}")` : "";
  const link = $("#popLink");
  if (p.url && /^https?:\/\//i.test(p.url)) { link.href = p.url; link.textContent = t("visitProject"); link.hidden = false; }
  else { link.hidden = true; link.removeAttribute("href"); }
  $("#popNote").hidden = !!(p.titleAr || p.titleEn);
}
function openProject(index){
  currentProject = index;
  renderProject(index);
  if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  html.style.overflow = "hidden";
}
function closeProject(){
  if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
  html.style.overflow = "";
}
$("#closePop").addEventListener("click", closeProject);
dlg.addEventListener("click", e => { if (e.target === dlg) closeProject(); });
dlg.addEventListener("close", () => { html.style.overflow = ""; });
dlg.addEventListener("cancel", () => { html.style.overflow = ""; });
// give the note an id so renderProject can toggle it
dlg.querySelector("small").id = "popNote";

/* ---------- 9) Contact links (only what is filled in config.js) ---------- */
function renderContactLinks(){
  const box = $("#contactLinks"); if (!box) return;
  const c = CONFIG.contact || {};
  const icons = {
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    whatsapp: '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="waNeon" x1="4%" y1="96%" x2="96%" y2="4%"><stop offset="0" stop-color="#7CFFB2"/><stop offset=".48" stop-color="#25D366"/><stop offset="1" stop-color="#00F5A0"/></linearGradient></defs><path d="M16 3.7A12.2 12.2 0 0 0 5.5 22.1L4.1 27.8l5.9-1.5A12.2 12.2 0 1 0 16 3.7Z" fill="none" stroke="url(#waNeon)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 10.2c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.2 1.2-1.2 3s1.3 3.5 1.5 3.8c.2.3 2.6 4 6.2 5.5.9.4 1.6.6 2.2.7.9.2 1.7.2 2.4.1.8-.1 2.2-.9 2.5-1.7.3-.8.3-1.5.2-1.7-.1-.2-.4-.3-.8-.5l-2.5-1.2c-.3-.1-.6-.2-.8.2-.3.4-.9 1.1-1.1 1.3-.2.3-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7L12 10.2Z" fill="none" stroke="url(#waNeon)" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    instagram: '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="igBrand" x1="5%" y1="95%" x2="95%" y2="5%"><stop offset="0" stop-color="#FFB347"/><stop offset=".38" stop-color="#F56040"/><stop offset=".68" stop-color="#C13584"/><stop offset="1" stop-color="#833AB4"/></linearGradient></defs><rect x="3" y="3" width="26" height="26" rx="8" fill="none" stroke="url(#igBrand)" stroke-width="2.8"/><circle cx="16" cy="16" r="6.1" fill="none" stroke="url(#igBrand)" stroke-width="2.8"/><circle cx="23.4" cy="8.8" r="1.8" fill="#F56040"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 10v9"/></svg>',
    behance: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h7a3 3 0 0 1 0 6H3zm0 6h8a3.5 3.5 0 0 1 0 7H3zM15 7h6M14 14h7a3.5 3.5 0 1 0-7 0Zm0 0a3.5 3.5 0 0 0 7 2"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.2-4-2-5-2m10 4v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 17.5 7a4.3 4.3 0 0 0-.1-3S16.4 3.7 14 5a11 11 0 0 0-6 0C5.6 3.7 4.6 4 4.6 4A4.3 4.3 0 0 0 4.5 7 4.7 4.7 0 0 0 3.3 10.8c0 4.7 2.8 5.7 5.5 6A2.7 2.7 0 0 0 8 19v2"/></svg>'
  };
  const defs = [
    ["whatsapp", "772989194", v => /^https?:\/\//i.test(v) ? v : null],
    ["instagram", "Instagram", v => /^https?:\/\//i.test(v) ? v : null],
    ["email", t("mail"), v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "mailto:" + v : null],
    ["linkedin", "LinkedIn", v => /^https?:\/\//i.test(v) ? v : null],
    ["behance", "Behance", v => /^https?:\/\//i.test(v) ? v : null],
    ["github", "GitHub", v => /^https?:\/\//i.test(v) ? v : null]
  ];
  box.replaceChildren();
  defs.forEach(([key, label, check]) => {
    const href = c[key] ? check(String(c[key]).trim()) : null;
    if (!href) return;
    const a = document.createElement("a");
    a.className = "contact-link contact-link-" + key;
    a.href = href;
    a.innerHTML = (icons[key] || "") + '<span>' + label + '</span>';
    if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    box.append(a);
  });
  box.hidden = box.childElementCount === 0;
}

/* ---------- init ---------- */
$("#year").textContent = new Date().getFullYear();
setLang(lang, false);
})();
