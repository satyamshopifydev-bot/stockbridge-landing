"use strict";
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];

// The menu on small screens.
const menu = $(".menu"), nav = $("#nav");
const showMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); };
menu?.addEventListener("click", () => { showMenu(!nav.classList.contains("open")); if (nav.classList.contains("open")) $("a", nav).focus(); }); // the links stand before the button in the page
nav?.addEventListener("click", (e) => e.target.closest("a") && showMenu(false));
document.addEventListener("keydown", (e) => { if (e.key !== "Escape" || !nav?.classList.contains("open")) return; showMenu(false); menu.focus(); });

// The site is dark. Who chooses light gets light on the next visit too (the script in the head sets it).
const root = document.documentElement, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const showMode = () => {
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === root.dataset.theme)));
  $("meta[name=theme-color]").content = root.dataset.theme === "light" ? "#fdfdfb" : "#121614";
};
$$("[data-mode]").forEach((button) => button.addEventListener("click", () => {
  const change = () => { root.dataset.theme = button.dataset.mode; showMode(); };
  if (document.startViewTransition && !still) document.startViewTransition(change); else change();
  try { localStorage.setItem("sb-theme", button.dataset.mode); } catch { /* private window: the choice lasts for this page */ }
}));
showMode();

// The hero. One shop sells, StockBridge passes it on, the other shops follow.
// One calm movement: a dot along a line, then the new number fades in. It never talks to a store.
const scene = $("[data-scene]");
if (scene) {
  const NAMES = ["Retail", "Wholesale", "UK", "Canada"], GLIDE = "cubic-bezier(.4,0,.2,1)";
  const shops = $$("[data-store]", scene), hub = $("[data-hub]", scene), say = $("[data-say]", scene), svg = $(".beams", scene), play = $("[data-play]");
  const wait = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));
  let stock = 42, busy = false, auto = !still, seen = false, turn = 0, lines = [];
  const el = (tag, at) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  // One line from the logo to each shop.
  const draw = () => {
    const box = scene.getBoundingClientRect(), mid = $("img", hub).getBoundingClientRect(), hx = mid.left - box.left + mid.width / 2, hy = mid.top - box.top + mid.height / 2;
    lines = shops.map((shop) => { const r = shop.getBoundingClientRect(), x = r.left - box.left + r.width / 2, y = (r.top < mid.top ? r.bottom : r.top) - box.top; return `M${x} ${y}Q${x} ${hy} ${hx} ${hy}`; });
    svg.replaceChildren(...lines.map((d) => el("path", { d })));
  };
  new ResizeObserver(draw).observe(scene);
  const tell = async (text) => { say.style.opacity = 0; await wait(220); say.textContent = text; say.style.opacity = 1; };
  const change = (shop) => {
    const old = $("[data-num]", shop); if (still) { old.textContent = stock; return; }
    const next = old.cloneNode(); next.textContent = stock; old.removeAttribute("data-num"); old.after(next);
    old.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(6px)" }], { duration: 450, easing: GLIDE, fill: "forwards" }).onfinish = () => old.remove();
    next.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: GLIDE });
  };
  const send = (i, toHub) => new Promise((done) => {
    if (still) return done();
    const path = el("path", { d: lines[i], class: "run" }), dot = el("circle", { r: 4.5 }), time = { duration: 1000, easing: GLIDE, fill: "forwards" }; svg.append(path, dot);
    const long = path.getTotalLength(); path.style.strokeDasharray = `${long} ${long}`;
    path.animate([{ strokeDashoffset: toHub ? long : -long }, { strokeDashoffset: 0 }], time);
    dot.animate(Array.from({ length: 31 }, (_, n) => { const t = n / 30, p = path.getPointAtLength(long * (toHub ? t : 1 - t)); return { transform: `translate(${p.x}px,${p.y}px)`, opacity: Math.min(1, t * 8, (1 - t) * 8) }; }), time).onfinish = () => {
      dot.remove(); done(); path.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: GLIDE, fill: "forwards" }).onfinish = () => path.remove();
    };
  });
  const mark = (shop, name, text) => { $("[data-note]", shop).textContent = text; shop.classList.add(name); };
  const clear = () => shops.forEach((s) => s.classList.remove("sold", "got"));
  const sell = async (i) => {
    if (busy) return; busy = true; clear();
    const shop = shops[i], others = shops.filter((s) => s !== shop);
    stock = stock <= 1 ? 42 : stock - 1;
    mark(shop, "sold", "1 sold"); change(shop); tell(`${NAMES[i]} sold one`);
    await wait(650); await send(i, true); tell("Updating the others");
    await wait(120); await Promise.all(others.map(async (s) => { await send(shops.indexOf(s), false); change(s); mark(s, "got", "Updated"); }));
    tell(`All 4 stores show ${stock}`); await wait(2200); clear(); busy = false;
  };
  const setAuto = (on) => { auto = on; play.textContent = on ? "Pause" : "Play"; };
  shops.forEach((shop, i) => $("[data-buy]", shop).addEventListener("click", () => { setAuto(false); sell(i); }));
  play.addEventListener("click", () => setAuto(!auto)); setAuto(auto);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.35 }).observe(scene);
  (async () => { for (; !still;) { await wait(1800); if (auto && seen && !document.hidden && !busy) await sell([2, 0, 3, 1][turn++ % 4]); } })();
}

// The bill: one store pays, the others are at $0. Prices are the monthly ones of the plans below.
const bill = $("[data-bill]");
if (bill) {
  const PLANS = [["Starter", 9.99, 2], ["Growth", 39.99, 4], ["Business", 99.99, 10]], NAMES = ["harbor-wholesale", "harbor-uk", "harbor-outlet", "harbor-canada"];
  const less = $("[data-less]"), more = $("[data-more]"), money = (n) => `$${n.toFixed(2)}`;
  let stores = 4, shown = 0;
  const line = (name, note, price, free, isNew) => {
    const li = document.createElement("li"), left = document.createElement("span"), small = document.createElement("small"), b = document.createElement("b");
    small.textContent = note; left.append(name, small); b.textContent = price; if (free) b.className = "free"; if (isNew) li.className = "new";
    li.append(left, b); return li;
  };
  const draw = () => {
    const [plan, price] = PLANS.find(([, , max]) => stores <= max), joined = stores - 1, some = joined > 4 ? 3 : joined;
    const lines = [line("harbor-retail", `Main store, ${plan} plan`, money(price))];
    for (let i = 0; i < some; i++) lines.push(line(NAMES[i], "Connected store", "Free", true, i >= shown));
    if (joined > some) lines.push(line(`${joined - some} more stores`, "Connected stores", "Free", true));
    $("[data-lines]").replaceChildren(...lines); shown = some;
    $("[data-total]").textContent = money(price); $("[data-count]").value = `${stores} stores`;
    $("[data-same]").textContent = `The same plan in each of ${stores} stores would be ${money(price * stores)}.`;
    less.disabled = stores === 2; more.disabled = stores === 10;
  };
  less.addEventListener("click", () => { stores -= 1; draw(); }); more.addEventListener("click", () => { stores += 1; draw(); });
  shown = 4; draw();
}

// Pictures that play once when they are seen, and cards that come up. Without motion they are just there.
if (!still) {
  const seen = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { seen.unobserve(e.target); e.target.classList.replace("wait", "play"); e.target.classList.add("in"); } }), { threshold: 0.3 });
  $$("[data-once]").forEach((ui) => { ui.classList.add("wait"); seen.observe(ui); });
  $$(".bento article, .three article, .plans article, .bill, .facts div, .quotes blockquote").forEach((card) => { if (card.getBoundingClientRect().top < innerHeight) return; card.style.setProperty("--d", [...card.parentElement.children].indexOf(card) % 4); card.classList.add("rise-in"); seen.observe(card); });
}

// "It asks": choose one of the two numbers.
$$("[data-pick]").forEach((button) => button.addEventListener("click", () => {
  $$("[data-pick]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  $("[data-ask-say]").textContent = `Both stores will show ${button.dataset.pick}.`;
}));

// Setup steps: each button shows its screen.
const walk = $("[data-walk]");
if (walk) {
  const img = $("[data-img]", walk), folder = img.getAttribute("src").replace(/[^/]+$/, "");
  $$("button", walk).forEach((button) => button.addEventListener("click", () => {
    $$("button", walk).forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    img.removeAttribute("height"); img.src = `${folder}${button.dataset.pic}.webp`; img.alt = `The setup screen: ${$("b", button).textContent}`;
  }));
}

// Pricing: the slider and the store count mark the first plan that is large enough.
const picker = $("[data-picker]");
if (picker) {
  const STEPS = [50, 250, 500, 1000, 2500, 5000, 10000, 25000, Infinity], num = (n) => n.toLocaleString("en-US");
  const update = () => {
    const products = STEPS[Number($("#p-products").value)], stores = Number($("[name=stores]:checked", picker).value), period = $("[name=period]:checked", picker).value;
    const text = products === Infinity ? "More than 25,000" : num(products);
    $("[data-products]").value = text; $("#p-products").style.setProperty("--fill", `${$("#p-products").value / 8 * 100}%`); $("#p-products").setAttribute("aria-valuetext", text);
    $$("[data-plans] [data-m]").forEach((el) => { el.textContent = el.dataset[period]; });
    const plans = $$("[data-plan]"), big = (p) => Number(p.dataset.max) >= products && Number(p.dataset.stores) >= stores, fit = plans.find(big);
    plans.forEach((p) => { p.classList.toggle("fits", p === fit); p.classList.toggle("small", !big(p)); });
    const say = $("[data-fit]");
    if (fit) say.textContent = `${$("h3", fit).textContent} fits: up to ${num(Number(fit.dataset.max))} products, your store and ${fit.dataset.stores - 1} free.`;
    else { const a = document.createElement("a"); a.href = "#contact"; a.textContent = "Tell us about your stores"; say.replaceChildren("This needs a plan made for you. ", a, "."); }
  };
  picker.addEventListener("input", update); picker.addEventListener("submit", (e) => e.preventDefault()); update();
}

// The list of articles is longer than the window: start at the open one.
const side = $(".side"), here = $(".side [aria-current]");
if (here) side.scrollTop = here.getBoundingClientRect().top - side.getBoundingClientRect().top - 120;

// Docs search: every word has to occur; a match in the title comes first.
const find = $("[data-find]"), hits = $("[data-hits]");
if (find) {
  const list = JSON.parse($("#docs-list").textContent);
  find.addEventListener("input", () => {
    const words = find.value.toLowerCase().split(/[\s-]+/).filter((w) => w.length > 1);
    const has = (text) => words.every((w) => text.toLowerCase().includes(w));
    const found = words.length ? list.filter((d) => has(`${d.title} ${d.text}`)).sort((a, b) => has(b.title) - has(a.title)).slice(0, 6) : [];
    hits.hidden = !words.length;
    hits.replaceChildren(...(found.length ? found.map((d) => {
      const li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("b");
      a.href = d.href; b.textContent = d.title; a.append(b, d.about); li.append(a); return li;
    }) : [Object.assign(document.createElement("li"), { innerHTML: "<p>Nothing found. Try another word, or write to support@stockbridgeapp.com.</p>" })]));
  });
}

// A message of spaces only isn't a message.
$$("#contact [required]").forEach((field) => field.addEventListener("change", () => { field.value = field.value.trim(); }));

// Back from the contact form.
if (new URLSearchParams(location.search).get("contact") === "sent") { const note = $("#contact-result"); if (note) { note.hidden = false; note.focus(); } }
