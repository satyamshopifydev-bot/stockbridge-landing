"use strict";
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];

// The menu on small screens.
const menu = $(".menu"), nav = $("#nav");
const showMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); };
menu?.addEventListener("click", () => { showMenu(!nav.classList.contains("open")); if (nav.classList.contains("open")) $("a", nav).focus(); }); // the links stand before the button in the page
nav?.addEventListener("click", (e) => e.target.closest("a") && showMenu(false));
document.addEventListener("keydown", (e) => { if (e.key !== "Escape" || !nav?.classList.contains("open")) return; showMenu(false); menu.focus(); });

// The site is light. Who chooses dark gets dark on the next visit too (the script in the head sets it).
const root = document.documentElement, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const showMode = () => {
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === root.dataset.theme)));
  $("meta[name=theme-color]").content = root.dataset.theme === "light" ? "#fdfcfa" : "#161214";
};
$$("[data-mode]").forEach((button) => button.addEventListener("click", () => {
  const change = () => { root.dataset.theme = button.dataset.mode; showMode(); };
  if (document.startViewTransition && !still) document.startViewTransition(change); else change();
  try { localStorage.setItem("sb-theme", button.dataset.mode); } catch { /* private window: the choice lasts for this page */ }
}));
showMode();

const wait = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));
// A number changes: the old one fades down, the new one fades in.
const turn = (box, n) => {
  const old = $$("[data-num]", box).pop(); if (still) { old.textContent = n; return; }
  const next = old.cloneNode(); next.textContent = n; old.removeAttribute("data-num"); old.after(next);
  const time = { duration: 420, easing: "cubic-bezier(.4,0,.2,1)" };
  old.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(6px)" }], { ...time, fill: "forwards" }).onfinish = () => old.remove();
  next.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], time);
};
// The hero. A small label with the change travels along the line, then the number changes.
// It plays three times by itself, then it waits for a click. It never talks to a store.
const scene = $("[data-scene]");
if (scene) {
  const NAMES = ["Retail", "Wholesale", "UK", "Canada"], shops = $$("[data-store]", scene), hub = $("[data-hub]", scene), say = $("[data-say]", scene), svg = $(".beams", scene);
  const play = $("[data-play]"), add = $("[data-add]"), bad = $("[data-bad]");
  let stock = 42, busy = false, auto = !still, seen = false, rounds = 0, paused = false, lines = [];
  const make = (tag, at, text) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const k in at) e.setAttribute(k, at[k]); if (text) e.textContent = text; return e; };
  const draw = () => {
    const box = scene.getBoundingClientRect(), m = $("img", hub).getBoundingClientRect(), hx = m.left - box.left + m.width / 2, hy = m.top - box.top + m.height / 2;
    lines = shops.map((shop, i) => { const r = shop.getBoundingClientRect(), x = r.left - box.left + r.width / 2, y = (i ? r.top : r.bottom) - box.top; return i ? `M${x} ${y}C${x} ${y - 46} ${hx} ${hy + 46} ${hx} ${hy}` : `M${hx} ${y}L${hx} ${hy}`; });
    svg.replaceChildren(...lines.map((d) => make("path", { d })));
  };
  new ResizeObserver(draw).observe(scene);
  const send = (i, toHub, text) => new Promise((done) => {
    if (still) return done();
    const path = make("path", { d: lines[i], class: "run" }), chip = make("g", { class: "chip" }), long0 = text.length > 2 ? 44 : 36;
    chip.append(make("rect", { x: -long0 / 2, y: -12, width: long0, height: 24, rx: 7 }), make("text", {}, text)); svg.append(path, chip);
    const long = path.getTotalLength(), time = { duration: i ? 1000 : 700, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" };
    path.style.strokeDasharray = `${long} ${long}`; path.animate([{ strokeDashoffset: toHub ? long : -long }, { strokeDashoffset: 0 }], time);
    chip.animate(Array.from({ length: 25 }, (_, n) => { const t = n / 24, p = path.getPointAtLength(long * (toHub ? t : 1 - t)); return { transform: `translate(${p.x}px,${p.y}px)`, opacity: Math.min(1, t * 7, (1 - t) * 7) }; }), time).onfinish = () => { chip.remove(); path.remove(); done(); };
  });
  const mark = (shop, name, text) => { $("[data-note]", shop).textContent = text; shop.classList.add(name); };
  const clear = () => shops.forEach((s) => s.classList.remove("sold", "got", "bad"));
  const lock = (on) => { busy = on; };
  const spread = async (from, text) => { await Promise.all(shops.map(async (s, i) => { if (i === from) return; await send(i, false, text); turn(s, stock); mark(s, "got", "Updated"); })); say.textContent = `All 4 stores show ${stock}`; await wait(2000); clear(); lock(false); };
  const sell = async (i) => {
    if (busy || paused) return; lock(true); clear(); stock = stock <= 1 ? 42 : stock - 1;
    mark(shops[i], "sold", "1 sold"); turn(shops[i], stock); say.textContent = `${NAMES[i]} sold one`;
    await wait(550); await send(i, true, "−1"); await spread(i, "−1");
  };
  const more = async () => {
    if (busy || paused) return; lock(true); clear(); stock += 12;
    mark(shops[0], "sold", "12 added"); turn(shops[0], stock); say.textContent = "A higher number waits 2 minutes"; await wait(2200);
    say.textContent = "2 minutes later"; await send(0, true, "+12"); await spread(0, "+12");
  };
  const wrong = async () => {
    if (busy) return; lock(true); clear();
    if (paused) { paused = false; scene.classList.remove("paused"); turn(shops[0], stock); say.textContent = "Stock is back. In sync again."; bad.textContent = "Try a bad import"; }
    else { paused = true; scene.classList.add("paused"); turn(shops[0], 0); mark(shops[0], "bad", "Import set it to 0"); shops.slice(1).forEach((s) => mark(s, "got", "Kept")); say.textContent = "Paused: 12 of 48 products went to 0"; bad.textContent = "Put the stock back"; }
    $$("button", scene).forEach((b) => { b.disabled = paused; }); add.disabled = paused; await wait(400); lock(false);
  };
  const setAuto = (on) => { auto = on; play.textContent = on ? "Pause" : "Play"; };
  shops.forEach((shop, i) => $("[data-buy]", shop).addEventListener("click", () => { setAuto(false); sell(i); }));
  add.addEventListener("click", () => { setAuto(false); more(); }); bad.addEventListener("click", () => { setAuto(false); wrong(); });
  play.addEventListener("click", () => { rounds = 0; setAuto(!auto); }); play.hidden = still;
  setAuto(auto);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.35 }).observe(scene);
  (async () => { for (; !still;) { await wait(1600); if (!auto || !seen || document.hidden || busy || paused) continue; await sell([2, 1, 0][rounds % 3]); if (++rounds >= 3) setAuto(false); } })();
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

// Pictures that play once when they are seen, and again on request. Without motion they are just there.
const replay = (ui) => { const c = $("[data-live]", ui); if (c) { ui.classList.remove("live"); c.hidden = false; $("[data-check-say]", ui).textContent = "Nothing has changed in your stores yet."; $$(".pill.ok", ui).forEach((p) => { p.textContent = "Will update"; }); } if (still) return; ui.classList.remove("wait", "play"); void ui.offsetWidth; ui.classList.add("play"); };
if (!still) {
  const seen = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { seen.unobserve(e.target); e.target.classList.replace("wait", "play"); } }), { threshold: 0.35 });
  $$("[data-once]").forEach((ui) => { ui.classList.add("wait"); seen.observe(ui); });
}
$$("[data-again]").forEach((b) => { b.hidden = still; b.addEventListener("click", () => replay($("[data-once]", b.closest("article")))); });
$$("[data-hand]").forEach((b) => b.addEventListener("click", () => { const pill = document.createElement("span"); pill.className = "pill"; pill.textContent = "By hand"; b.closest("li").classList.remove("open"); b.replaceWith(pill); }));
$$("[data-check]").forEach((ui) => $("[data-live]", ui).addEventListener("click", (e) => { e.target.hidden = true; ui.classList.add("live"); $$(".pill.ok", ui).forEach((p) => { p.textContent = "Updated"; }); $("[data-check-say]", ui).textContent = "2 products updated. Oak Tray waits for you."; }));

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

// The contact form sends in place (worker/contact.js). Without JavaScript the page comes back with ?contact=sent.
const contact = $("[data-contact]");
if (contact) {
  const note = $("#contact-result"), button = $("button", contact), say = (text) => { note.textContent = text; };
  const thanks = "Thank you. Your message was sent. We answer by email.";
  contact.addEventListener("submit", async (e) => {
    e.preventDefault();
    button.disabled = true; say("Sending…");
    const answer = await fetch(contact.action, { method: "POST", body: new FormData(contact), headers: { Accept: "application/json" } }).catch(() => null);
    button.disabled = false;
    if (answer?.ok) { contact.reset(); say(thanks); } // what was typed stays when it wasn't sent
    else say(answer?.status === 429 ? "Too many messages at once. Wait a minute and try again." : "Your message wasn't sent. Try again, or write to support@stockbridgeapp.com.");
  });
  if (new URLSearchParams(location.search).get("contact") === "sent") { say(thanks); note.focus(); }
}
