"use strict";
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];

// The menu on small screens.
const menu = $(".menu"), nav = $("#nav");
const showMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); };
menu?.addEventListener("click", () => showMenu(!nav.classList.contains("open")));
nav?.addEventListener("click", (e) => e.target.closest("a") && showMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && nav && showMenu(false));

// The example in the hero. It runs in the browser only and never talks to a store.
const scene = $("[data-scene]");
if (scene) {
  const KEEP = 5, tag = $("[data-tag]", scene), still = matchMedia("(prefers-reduced-motion: reduce)");
  let stock = 42, keep = 0, run = 0;
  const wholesale = () => Math.max(0, stock - keep);
  const show = (id, value) => {
    const out = $(`[data-qty=${id}]`, scene), shop = $(`[data-shop=${id}]`, scene);
    if (out.value === String(value)) return;
    out.value = value; shop.classList.remove("hit"); void shop.offsetWidth; shop.classList.add("hit");
  };
  const say = (text) => { $("[data-say]", scene).textContent = text; };
  const draw = () => { show("a", stock); show("b", wholesale()); $("[data-sell=a]", scene).disabled = stock === 0; $("[data-sell=b]", scene).disabled = wholesale() === 0; };
  // The number crosses the bridge from one shop to the other.
  const cross = (text, toRight, done) => {
    const mine = ++run;
    if (still.matches) return done();
    $("[data-tag-text]", scene).textContent = text;
    let start;
    const step = (now) => {
      if (mine !== run) return;
      start ??= now;
      const t = Math.min(1, (now - start) / 750), x = 30 + 460 * (toRight ? t : 1 - t);
      tag.setAttribute("transform", `translate(${x} 128)`); tag.setAttribute("opacity", t < 1 ? 1 : 0);
      if (t < 1) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
  };
  const counts = () => (keep ? `Retail has ${stock}, wholesale shows ${wholesale()}.` : `Both stores show ${stock}.`);
  $$("[data-sell]", scene).forEach((button) => button.addEventListener("click", () => {
    const retail = button.dataset.sell === "a";
    stock -= 1; show(retail ? "a" : "b", retail ? stock : wholesale());
    say(`${retail ? "Retail" : "Wholesale"} sold one.`);
    cross("−1", retail, () => { draw(); say(`${retail ? "Retail" : "Wholesale"} sold one. ${counts()}`); });
  }));
  $("[data-receive]", scene).addEventListener("click", () => {
    stock += 10; show("a", stock); say("Retail received 10.");
    cross("+10", true, () => { draw(); say(`Retail received 10. ${counts()} In the app, a higher number waits 2 minutes.`); });
  });
  $("[data-buffer]", scene).addEventListener("change", (e) => { run += 1; tag.setAttribute("opacity", 0); keep = e.target.checked ? KEEP : 0; draw(); say(counts()); });
}

// Setup steps: each button shows its screen.
const walk = $("[data-walk]");
if (walk) {
  const img = $("[data-img]", walk), folder = img.getAttribute("src").replace(/[^/]+$/, "");
  $$("button", walk).forEach((button) => button.addEventListener("click", () => {
    $$("button", walk).forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    img.removeAttribute("height"); img.src = `${folder}${button.dataset.pic}.webp`; img.alt = `The setup screen: ${$("b", button).textContent}`;
  }));
}

// Monthly or yearly prices.
$$("[name=period]").forEach((input) => input.addEventListener("change", () => $$("[data-plans] [data-m]").forEach((el) => { el.textContent = el.dataset[input.value]; })));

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
