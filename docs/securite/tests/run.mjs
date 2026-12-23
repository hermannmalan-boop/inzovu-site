// Tests de sécurité du Worker : importe le vrai worker.js, bindings simulés.
import fs from "node:fs";
let src = fs.readFileSync(new URL("../../../worker.js", import.meta.url), "utf8")
  .replace('await import("cloudflare:email")', '({ EmailMessage: class { constructor(f,t,r){ this.raw=r; } } })');
fs.writeFileSync(new URL("./worker.generated.mjs", import.meta.url), src);
const { default: worker } = await import("./worker.generated.mjs");
const sent = [];
const env = {
  ASSETS: { fetch: () => new Response("<html>site</html>", { headers: { "content-type": "text/html" } }) },
  AI: { run: async () => ({ response: "Bonjour, je suis l'assistant." }) },
  CONTACT_EMAIL: { send: async (m) => sent.push(m) }, CONTACT_TO: "x@inzovuafrica.com", CONTACT_FROM: "c@inzovuafrica.com",
};
const O = "https://inzovuafrica.com";
const req = (path, { method = "POST", body, origin = O, ip = "1.2.3.4", json = false } = {}) => new Request(O + path, {
  method, headers: { ...(origin ? { Origin: origin } : {}), "CF-Connecting-IP": ip, ...(json ? { "content-type": "application/json" } : {}) },
  body: body == null ? undefined : json ? JSON.stringify(body) : new URLSearchParams(body),
});
const goodForm = { nom: "Awa Koné", email: "a.kone@ong.org", sujet: "Autre", message: "Bonjour, demande de démo.", consent: "oui", _t: String(Date.now() - 60000) };
const results = []; const T = (name, ok, detail) => results.push({ name, ok, detail });

// T1 en-têtes de sécurité sur une page
let r = await worker.fetch(req("/index.html", { method: "GET", body: null }), env);
T("CSP + HSTS + X-Frame-Options sur les pages", r.headers.get("content-security-policy")?.includes("frame-ancestors 'none'") && r.headers.get("strict-transport-security")?.startsWith("max-age=") && r.headers.get("x-frame-options") === "DENY", [...r.headers.keys()].join(","));
// T2 CSRF / accès direct hors site
r = await worker.fetch(req("/api/contact", { body: goodForm, origin: null }), env);
T("/api/contact refuse un POST sans Origin (anti-CSRF, accès direct)", r.status === 403, r.status);
r = await worker.fetch(req("/api/chat", { body: { messages: [{ role: "user", content: "hi" }] }, json: true, origin: "https://evil.example" }), env);
T("/api/chat refuse une origine tierce", r.status === 403, r.status);
// T3 prospect légitime passe, e-mail bien formé
r = await worker.fetch(req("/api/contact", { body: goodForm }), env);
T("prospect légitime accepté, e-mail envoyé", r.status === 200 && sent.length === 1 && sent[0].raw.includes("Reply-To: <a.kone@ong.org>"), r.status + " sent=" + sent.length);
// T4 injection d'en-têtes e-mail via le champ nom/sujet
r = await worker.fetch(req("/api/contact", { body: { ...goodForm, nom: "X\r\nBcc: victim@example.com" } }), env);
const hdrs = sent[sent.length - 1].raw.split("\r\n\r\n")[0];
T("injection CRLF dans le nom n'ajoute pas d'en-tête e-mail", !/^Bcc:/mi.test(hdrs), hdrs.split("\r\n").length + " en-têtes");
// T5 validation serveur : e-mail invalide, consentement absent
r = await worker.fetch(req("/api/contact", { body: { ...goodForm, email: "pas-un-email" } }), env);
const r2 = await worker.fetch(req("/api/contact", { body: { ...goodForm, consent: "" } }), env);
T("validation serveur : e-mail invalide = 400, sans consentement = 400", r.status === 400 && r2.status === 400, r.status + "/" + r2.status);
// T6 rate limiting contact (5 / 10 min / IP)
const before = sent.length; let codes = [];
for (let i = 0; i < 8; i++) { const x = await worker.fetch(req("/api/contact", { body: goodForm, ip: "9.9.9.9" }), env); codes.push(x.status); }
T("rate limit /api/contact : 5 acceptés puis 429", codes.filter(c => c === 200).length === 5 && codes.filter(c => c === 429).length === 3, codes.join(","));
// T7 rate limiting chat (30 / 10 min / IP)
codes = [];
for (let i = 0; i < 32; i++) { const x = await worker.fetch(req("/api/chat", { body: { messages: [{ role: "user", content: "q" }] }, json: true, ip: "8.8.8.8" }), env); codes.push(x.status); }
T("rate limit /api/chat : 30 acceptés puis 429", codes.filter(c => c === 200).length === 30 && codes.slice(30).every(c => c === 429), codes.slice(28).join(","));
// T8 /api/chat borne l'historique et la taille (abus de quota IA)
let seen; env.AI.run = async (m, o) => { seen = o.messages; return { response: "ok" }; };
r = await worker.fetch(req("/api/chat", { body: { messages: Array.from({ length: 50 }, (_, i) => ({ role: "user", content: "x".repeat(10000) })) }, json: true, ip: "7.7.7.7" }), env);
T("/api/chat tronque à 10 messages de 2000 caractères", seen.length === 11 && seen.every(m => m.content.length <= 2000 || m.role === "system"), seen.length + " msgs");
// T9 messages d'erreur génériques (pas de stack trace)
env.AI.run = async () => { throw new Error("SECRET_INTERNAL_DETAIL"); };
r = await worker.fetch(req("/api/chat", { body: { messages: [{ role: "user", content: "q" }] }, json: true, ip: "6.6.6.6" }), env);
T("erreur interne masquée à l'utilisateur", r.status === 200 && !(await r.text()).includes("SECRET_INTERNAL"), r.status);
// T10 méthode non autorisée
r = await worker.fetch(req("/api/contact", { method: "GET", body: null }), env);
T("GET /api/contact = 405", r.status === 405, r.status);

for (const t of results) console.log((t.ok ? "PASS" : "FAIL") + "  " + t.name + "  [" + t.detail + "]");
console.log(`\n${results.filter(t => t.ok).length}/${results.length} tests réussis`);
if (results.some(t => !t.ok)) process.exit(1);
