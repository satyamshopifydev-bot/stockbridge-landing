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
$("[data-theme-btn]")?.addEventListener("click", () => {
  const root = document.documentElement, dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const change = () => { root.dataset.theme = dark ? "light" : "dark"; };
  if (document.startViewTransition) document.startViewTransition(change); else change();
  try { localStorage.setItem("sb-theme", dark ? "light" : "dark"); } catch { /* private window: the choice lasts for this page */ }
});

// The example in the hero. It runs in the browser only and never talks to a store.
const demo = $("[data-demo]");
if (demo) {
  const NAMES = ["harbor-retail", "harbor-wholesale", "harbor-uk"], still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = $(".arcs svg", demo), feed = $("[data-feed]", demo), play = $("[data-play]", demo), rows = $$("[data-row]", demo);
  let auto = !still, seen = false, turn = 0, spots = [];
  const el = (tag, at) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  // All arches keep the same shape; on low screens they get flatter together.
  const arc = (a, b) => { const h = svg.clientHeight - 6, scale = Math.min(1.02, (h - 4) / (spots[2] - spots[0])), up = h - Math.abs(spots[a] - spots[b]) * scale * 1.32; return `M${spots[a]} ${h}C${spots[a]} ${up} ${spots[b]} ${up} ${spots[b]} ${h}`; };
  // One arch between every two stores, above their columns.
  const draw = () => {
    const left = svg.getBoundingClientRect().left;
    spots = $$("[data-store]", demo).map((th) => { const r = th.getBoundingClientRect(); return Math.round(r.left - left + r.width / 2); });
    svg.replaceChildren(...[[0, 1], [1, 2], [0, 2]].map(([a, b]) => el("path", { d: arc(a, b), "data-arc": `${a}${b}` })), ...spots.map((x) => el("circle", { cx: x, cy: svg.clientHeight - 6, r: 5 })));
  };
  new ResizeObserver(draw).observe(svg);
  const flash = (node, name, ms) => { node.classList.add(name); setTimeout(() => node.classList.remove(name), ms); };
  const sell = (row, store) => {
    const cells = $$("[data-cell]", row), pill = $(".pill", row), left = Number(cells[store].textContent) - 1;
    if (left < 0) return;
    cells[store].textContent = left; flash(cells[store], "sold", 900); flash($$("circle", svg)[store], "on", 1000);
    pill.textContent = "Syncing"; pill.className = "pill"; row.dataset.busy = Number(row.dataset.busy ?? 0) + 1;
    const others = [0, 1, 2].filter((i) => i !== store);
    // A box of stock goes over the bridge, as in the logo.
    if (!still) others.forEach((i) => {
      const path = $(`[data-arc="${Math.min(store, i)}${Math.max(store, i)}"]`, svg), box = el("rect", { x: -7, y: -7, width: 14, height: 14, rx: 2.5 }), long = path.getTotalLength();
      const at = (t) => { const p = path.getPointAtLength(long * (store < i ? t : 1 - t)); return { transform: `translate(${p.x}px,${p.y}px)` }; };
      svg.append(box); path.classList.add("lit");
      box.animate(Array.from({ length: 25 }, (_, n) => at(n / 24)), { duration: 700, easing: "cubic-bezier(.45,0,.25,1)" }).onfinish = () => { box.remove(); path.classList.remove("lit"); };
    });
    setTimeout(() => {
      others.forEach((i) => { cells[i].textContent = Number(cells[i].textContent) - 1; flash(cells[i], "got", 1100); flash($$("circle", svg)[i], "on", 900); });
      row.dataset.busy -= 1;
      if (row.dataset.busy === "0") { pill.textContent = "In sync"; pill.className = "pill ok"; }
      const li = document.createElement("li"), b = document.createElement("b"), small = document.createElement("small");
      b.textContent = NAMES[store]; small.textContent = "Copied to 2 stores"; li.className = "new";
      li.append(b, ` sold 1 ${$("b", row).textContent}`, small); feed.prepend(li);
      while (feed.children.length > 5) feed.lastChild.remove();
    }, still ? 0 : 720);
  };
  const setAuto = (on) => { auto = on; play.textContent = on ? "Pause example" : "Play example"; play.setAttribute("aria-pressed", String(on)); };
  demo.addEventListener("click", (e) => { const cell = e.target.closest("[data-cell]"); if (cell) { setAuto(false); sell(cell.closest("[data-row]"), Number(cell.dataset.cell)); } });
  play.addEventListener("click", () => setAuto(!auto)); setAuto(auto);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.3 }).observe(demo);
  const ORDER = [[0, 0], [2, 1], [1, 2], [3, 0], [0, 1], [2, 2]];
  setInterval(() => { if (!auto || !seen || document.hidden) return; const [r, s] = ORDER[turn++ % ORDER.length]; if (Number($("[data-cell]", rows[r]).textContent) > 3) sell(rows[r], s); }, 2600);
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

// Pictures that play once when they are seen. Without motion they show their end state.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { seen.unobserve(e.target); e.target.classList.replace("wait", "play"); } }), { threshold: 0.6 });
  $$("[data-once]").forEach((ui) => { ui.classList.add("wait"); seen.observe(ui); });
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
