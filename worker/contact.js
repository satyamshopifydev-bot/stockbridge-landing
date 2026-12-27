// The contact form: POST /api/contact. Every other address is a file of the site.
// The message goes to our support mailbox through Resend. Nothing is stored here.
// RESEND_API_KEY is a secret of the Worker in Cloudflare. It never stands in this repository.
const TO = "support@stockbridgeapp.com";
const FROM = "StockBridge website <website@stockbridgeapp.com>"; // not TO: Gmail files mail from itself under Sent
const LIMITS = { name: 100, email: 254, store: 200, message: 5000 };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/contact") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response("Use POST", { status: 405, headers: { Allow: "POST" } });

    const status = await send(request, env, url);
    if (request.headers.get("Accept")?.includes("application/json")) return Response.json({ sent: status === 200 }, { status });
    // A browser without JavaScript.
    if (status === 200) return Response.redirect(`${url.origin}/?contact=sent#contact`, 303);
    return new Response(`Your message wasn't sent. Please write to ${TO}.`, { status });
  },
};

// The HTTP status: 200 sent, everything else not sent.
async function send(request, env, url) {
  if (request.headers.get("Origin") !== url.origin) return 403; // only our own form
  if (Number(request.headers.get("Content-Length")) > 40_000) return 413;
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (env.CONTACT_LIMIT && !(await env.CONTACT_LIMIT.limit({ key: ip })).success) return 429;

  const form = await request.formData().catch(() => null);
  if (!form) return 400;
  const read = (key) => String(form.get(key) ?? "").trim();
  if (read("_honey")) return 200; // the field that people don't see: a robot, it needn't know
  const mail = Object.fromEntries(Object.keys(LIMITS).map((key) => [key, read(key)]));
  if (!mail.name || !mail.message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(mail.email)) return 400;
  if (Object.entries(LIMITS).some(([key, most]) => mail[key].length > most * 1.1)) return 400; // a line break counts double here
  if (!env.RESEND_API_KEY) return 503;

  const answer = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM, to: [TO], reply_to: mail.email,
      subject: `Website message from ${mail.name.replace(/\s+/g, " ")}`,
      text: `Name: ${mail.name}\nEmail: ${mail.email}\nStore: ${mail.store || "not given"}\n\n${mail.message}\n\nReply to this email to answer.`,
    }),
  }).catch(() => null);
  if (!answer?.ok) console.error("Resend refused the contact message:", answer?.status ?? "no answer");
  return answer?.ok ? 200 : 502;
}
