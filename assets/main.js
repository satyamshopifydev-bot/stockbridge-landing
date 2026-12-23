"use strict";
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];

// The menu on small screens.
const menu = $(".menu"), nav = $("#nav");
const showMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); };
menu?.addEventListener("click", () => showMenu(!nav.classList.contains("open")));
nav?.addEventListener("click", (e) => e.target.closest("a") && showMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && nav && showMenu(false));

// Light or dark. Without a choice the site follows the device.
const root = document.documentElement, wantsDark = matchMedia("(prefers-color-scheme: dark)"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mode = () => root.dataset.theme || (wantsDark.matches ? "dark" : "light");
const showMode = () => $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode())));
$$("[data-mode]").forEach((button) => button.addEventListener("click", () => {
  const change = () => { root.dataset.theme = button.dataset.mode; showMode(); };
  if (document.startViewTransition && !still) document.startViewTransition(change); else change();
  try { localStorage.setItem("sb-theme", button.dataset.mode); } catch { /* private window: the choice lasts for this page */ }
}));
wantsDark.addEventListener("change", showMode); showMode();

// A number that rolls to its next value.
const roll = (el, value) => {
  const old = el.textContent; if (old === String(value)) return;
  el.textContent = value; if (still) return;
  const next = document.createElement("span"); next.textContent = value; el.replaceChildren(next);
  next.animate([{ transform: "translateY(-95%)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.9,.25,1.150)" });
};

// The hero. One shop sells, StockBridge passes it on, the other shops follow.
// It runs in the browser only and never talks to a store.
const scene = $("[data-scene]");
if (scene) {
  const NAMES = ["Retail", "Wholesale", "UK", "Canada"], shops = $$("[data-store]", scene), hub = $("[data-hub]", scene), hand = $("[data-hand]", scene), say = $("[data-say]", scene), svg = $(".beams", scene), play = $("[data-play]");
  const wait = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));
  let stock = 42, busy = false, auto = !still, seen = false, turn = 0, order = 1042, lines = [];
  const el = (tag, at) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  // From the inner edge of each shop to the logo.
  const draw = () => {
    const box = scene.getBoundingClientRect(), mid = $("img", hub).getBoundingClientRect(), hx = mid.left - box.left + mid.width / 2, hy = mid.top - box.top + mid.height / 2, narrow = box.width < 600;
    lines = shops.map((shop) => {
      const r = shop.getBoundingClientRect(), left = r.left + r.width / 2 < mid.left + mid.width / 2, top = r.top < mid.top;
      const x = narrow ? r.left - box.left + r.width / 2 : (left ? r.right : r.left) - box.left, y = narrow ? (top ? r.bottom : r.top) - box.top : r.top - box.top + r.height / 2;
      return narrow ? `M${x} ${y}Q${x} ${hy} ${hx} ${hy}` : `M${x} ${y}C${(x + hx) / 2} ${y} ${(x + hx) / 2} ${hy} ${hx} ${hy}`;
    });
    svg.replaceChildren(...lines.map((d) => el("path", { d })));
  };
  new ResizeObserver(draw).observe(scene);
  // A box of stock with a glowing trail.
  const send = (i, toHub, ms) => new Promise((done) => {
    if (still) return done();
    const path = el("path", { d: lines[i], class: "run" }), box = el("rect", { x: -8, y: -8, width: 16, height: 16, rx: 3.500 }); svg.append(path, box);
    const long = path.getTotalLength(), tail = Math.min(70, long * 0.5), ease = "cubic-bezier(.5,0,.3,1)";
    path.style.strokeDasharray = `${tail} ${long + tail}`;
    path.animate(toHub ? [{ strokeDashoffset: tail }, { strokeDashoffset: tail - long }] : [{ strokeDashoffset: -long }, { strokeDashoffset: 0 }], { duration: ms, easing: ease, fill: "forwards" });
    box.animate(Array.from({ length: 21 }, (_, n) => { const p = path.getPointAtLength(long * (toHub ? n / 20 : 1 - n / 20)); return { transform: `translate(${p.x}px,${p.y}px)` }; }), { duration: ms, easing: ease, fill: "forwards" }).onfinish = () => { path.remove(); box.remove(); done(); };
  });
  const toast = (shop, text, done) => { const t = $(".toast", shop); $("span", t).textContent = text; t.classList.toggle("done", done); t.classList.add("on"); };
  const sell = async (i) => {
    if (busy) return; busy = true;
    const shop = shops[i], others = shops.filter((s) => s !== shop);
    stock = stock <= 1 ? 42 : stock - 1; order += 1;
    shop.classList.add("sold"); toast(shop, `Order #${order}`, false); roll($("[data-num]", shop), stock);
    say.textContent = `${NAMES[i]} sold 1`;
    await wait(520); await send(i, true, 620);
    hub.classList.remove("beat"); void hub.offsetWidth; hub.classList.add("beat"); say.textContent = "Updating 3 stores";
    await wait(160);
    await Promise.all(others.map(async (s, n) => { await wait(n * 90); await send(shops.indexOf(s), false, 620); roll($("[data-num]", s), stock); s.classList.add("got"); toast(s, "Updated", true); }));
    say.textContent = `All 4 stores show ${stock}`; busy = false;
    await wait(1500);
    if (!busy) shops.forEach((s) => { s.classList.remove("sold", "got"); $(".toast", s).classList.remove("on"); });
  };
  const setAuto = (on) => { auto = on; play.textContent = on ? "Pause" : "Play"; if (!on) hand.style.opacity = 0; };
  shops.forEach((shop, i) => $("[data-buy]", shop).addEventListener("click", () => { setAuto(false); shops.forEach((s) => { s.classList.remove("sold", "got"); $(".toast", s).classList.remove("on"); }); sell(i); }));
  play.addEventListener("click", () => setAuto(!auto)); setAuto(auto);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.35 }).observe(scene);
  // By itself: the pointer goes to a Buy button, presses it, and leaves.
  (async () => {
    for (; !still;) {
      await wait(500); if (!auto || !seen || document.hidden || busy) continue;
      const i = [2, 0, 3, 1][turn++ % 4], button = $("[data-buy]", shops[i]), b = button.getBoundingClientRect(), box = scene.getBoundingClientRect();
      hand.style.opacity = 1; hand.style.transform = `translate(${b.left - box.left + b.width * 0.55}px,${b.top - box.top + b.height * 0.5}px)`;
      await wait(850); if (!auto) continue;
      button.classList.add("press"); await wait(150); button.classList.remove("press");
      const run = sell(i); await wait(500); hand.style.opacity = 0; await run; await wait(700);
    }
  })();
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
  $$(".net path").forEach((p) => p.style.setProperty("--len", Math.ceil(p.getTotalLength())));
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
    $("[data-products]").value = text; $("#p-products").setAttribute("aria-valuetext", text);
    $$("[data-plans] [data-m]").forEach((el) => { el.textContent = el.dataset[period]; });
    const plans = $$("[data-plan]"), big = (p) => Number(p.dataset.max) >= products && Number(p.dataset.stores) >= stores, fit = plans.find(big);
    plans.forEach((p) => { p.classList.toggle("fits", p === fit); p.classList.toggle("small", !big(p)); });
    const say = $("[data-fit]");
    if (fit) say.textContent = `${$("h3", fit).textContent} fits: up to ${num(Number(fit.dataset.max))} products, your store and ${fit.dataset.stores - 1} free.`;
    else { const a = document.createElement("a"); a.href = "#contact"; a.textContent = "Tell us about your stores"; say.replaceChildren("This needs a plan made for you. ", a, "."); }
  };
  picker.addEventListener("input", update); picker.addEventListener("submit", (e) => e.preventDefault()); update();
}

// Docs search: every word has to occur; a match in the title comes first.
const find = $("[data-find]"), hits = $("[data-hits]");
if (find) {
  const list = JSON.parse($("#docs-list").textContent);
  find.addEventListener("input", () => {
    const words = find.value.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
    const has = (text) => words.every((w) => text.toLowerCase().includes(w));
    const found = words.length ? list.filter((d) => has(`${d.title} ${d.text}`)).sort((a, b) => has(b.title) - has(a.title)).slice(0, 6) : [];
    hits.hidden = !words.length;
    hits.replaceChildren(...(found.length ? found.map((d) => {
      const li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("b");
      a.href = d.href; b.textContent = d.title; a.append(b, d.about); li.append(a); return li;
    }) : [Object.assign(document.createElement("li"), { innerHTML: "<p>Nothing found. Try another word, or write to support@stockbridgeapp.com.</p>" })]));
  });
}

// Back from the contact form.
if (new URLSearchParams(location.search).get("contact") === "sent") { const note = $("#contact-result"); if (note) { note.hidden = false; note.focus(); } }
