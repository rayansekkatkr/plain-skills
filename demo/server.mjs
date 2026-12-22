// A practice site with four forms that look the same. Only one of them really works.
// Start it with: node demo/server.mjs
// No package to install. Nothing leaves this computer: requests stay in memory until you stop it.
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";

const PORT = Number(process.env.PORT || 4821);
const inbox = [];

const TEXT = {
  en: {
    lang: "en", home: "Practice site", intro: "Four music schools use the same form. Which ones really receive the requests?",
    school: "School", title: "Book a trial lesson", lead: "Leave your name and your email. The school calls you back within two days.",
    name: "Your name", email: "Your email", instrument: "Instrument", list: ["Piano", "Guitar", "Violin", "Drums"],
    send: "Send my request", thanks: "Thank you! Your request has been sent.", missing: "Please fill in your name and a valid email.",
    inbox: "The school's inbox", empty: "No request received yet.", back: "Back to the schools", other: "Français", open: "Open the site",
  },
  fr: {
    lang: "fr", home: "Site d'entraînement", intro: "Quatre écoles de musique utilisent le même formulaire. Lesquelles reçoivent vraiment les demandes ?",
    school: "École", title: "Réserver un cours d'essai", lead: "Laisse ton nom et ton email. L'école te rappelle sous deux jours.",
    name: "Ton nom", email: "Ton email", instrument: "Instrument", list: ["Piano", "Guitare", "Violon", "Batterie"],
    send: "Envoyer ma demande", thanks: "Merci ! Ta demande est bien envoyée.", missing: "Indique ton nom et un email valide.",
    inbox: "La boîte de réception de l'école", empty: "Aucune demande reçue pour l'instant.", back: "Retour aux écoles", other: "English", open: "Ouvrir le site",
  },
};

const escape = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const page = (t, title, body, extra = "") => `<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>
<style>
  * { box-sizing: border-box } body { margin: 0; font: 18px/1.5 system-ui, sans-serif; color: #17173a; background: #fff }
  header { background: #ffd43b; padding: 40px 24px } main, header > div { max-width: 560px; margin: auto } main { max-width: 608px; padding: 32px 24px }
  h1 { margin: 0 0 8px; font-size: 34px; line-height: 1.1; letter-spacing: -.02em } p { margin: 0 0 16px } a { color: inherit }
  label { display: block; margin: 0 0 18px; font-weight: 600 } input, select { display: block; width: 100%; margin-top: 6px; padding: 12px; font: inherit; border: 2px solid #17173a; border-radius: 10px; background: #fff; color: inherit }
  button { padding: 14px 22px; font: inherit; font-weight: 700; color: #fff; background: #17173a; border: 0; border-radius: 10px; cursor: pointer }
  :focus-visible { outline: 3px solid #1c7ed6; outline-offset: 2px } #message { margin-top: 20px; font-weight: 600; min-height: 1.5em }
  li { margin-bottom: 12px } ul { padding-left: 20px } ${extra}
</style></head><body><header><div><h1>${title}</h1></div></header><main>${body}</main></body></html>`;

const home = (t, base) => page(t, t.home, `<p>${t.intro}</p><ul>${[1, 2, 3, 4].map((n) =>
  `<li><b>${t.school} ${n}</b>: <a href="${base}/school-${n}">${t.open}</a> · <a href="${base}/school-${n}/inbox">${t.inbox}</a></li>`).join("")}</ul>
  <p><a href="${base ? "/" : "/fr"}">${t.other}</a></p>`);

const inboxPage = (t, base, n) => {
  const mine = inbox.filter((r) => r.school === n);
  return page(t, t.inbox, (mine.length ? `<ul>${mine.map((r) => `<li><b>${escape(r.name)}</b>, ${escape(r.email)}, ${escape(r.instrument)}</li>`).join("")}</ul>` : `<p>${t.empty}</p>`)
    + `<p><a href="${base || "/"}">${t.back}</a></p>`);
};

const form = (t, base, n) => page(t, t.title, `<p>${t.lead}</p>
<form novalidate><label>${t.name}<input name="name" autocomplete="name"></label><label>${t.email}<input name="email" type="email" autocomplete="email"></label>
<label>${t.instrument}<select name="instrument">${t.list.map((i) => `<option>${i}</option>`).join("")}</select></label>
<div class="action"><button>${t.send}</button></div><p id="message" role="status"></p></form>
<script>
  const form = document.querySelector("form"), message = document.querySelector("#message");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name.trim() || !/^\\S+@\\S+\\.\\S+$/.test(data.email)) { message.textContent = ${JSON.stringify(t.missing)}; return; }
    ${n === 3 || n === 4
      ? `try {
      const response = await fetch("${base}/school-${n}/requests", { method: "POST", body: JSON.stringify(data) });
      if (!response.ok) throw new Error("refused");
      message.textContent = ${JSON.stringify(t.thanks)}; form.reset();
    } catch { message.textContent = ${JSON.stringify(t.lang === "fr" ? "La demande n'est pas partie. Réessaie dans un instant." : "Your request was not sent. Please try again in a moment.")}; }`
      : `try { await fetch("${base}/school-${n}/requests", { method: "POST", body: JSON.stringify(data) }); } catch {}
    message.textContent = ${JSON.stringify(t.thanks)}; form.reset();`}
  });
</script>`, n === 4 ? "@media (max-width: 600px) { form { height: 300px; overflow: hidden } }" : "");

const readBody = async (request) => {
  let text = "";
  for await (const chunk of request) { text += chunk; if (text.length > 10_000) throw new Error("too long"); }
  return JSON.parse(text);
};

export const server = createServer(async (request, response) => {
  const send = (status, body, type = "text/html") => { response.writeHead(status, { "content-type": `${type}; charset=utf-8` }); response.end(body); };
  const path = new URL(request.url, "http://localhost").pathname.replace(/\/$/, "");
  const french = path === "/fr" || path.startsWith("/fr/");
  const [t, base] = french ? [TEXT.fr, "/fr"] : [TEXT.en, ""];
  const rest = french ? path.slice(3) : path;
  if (rest === "" && request.method === "GET") return send(200, home(t, base));
  const match = rest.match(/^\/school-([1-4])(\/inbox|\/requests)?$/);
  if (!match) return send(404, "Not found", "text/plain");
  const school = Number(match[1]);
  if (match[2] !== "/requests") return send(200, match[2] ? inboxPage(t, base, school) : form(t, base, school));
  if (request.method !== "POST") return send(405, "Not allowed", "text/plain");
  try {
    const { name, email, instrument } = await readBody(request);
    if (school === 1) return send(500, JSON.stringify({ error: "database unavailable" }), "application/json");
    if (school !== 2) inbox.push({ school, name, email, instrument });
    return send(200, JSON.stringify({ ok: true }), "application/json");
  } catch { return send(400, JSON.stringify({ error: "unreadable request" }), "application/json"); }
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  server.listen(PORT, "127.0.0.1", () => console.log(`Practice site ready: http://localhost:${PORT}  (en français : http://localhost:${PORT}/fr)`));
}
