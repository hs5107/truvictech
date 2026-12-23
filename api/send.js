// api/send.js  (Vercel serverless function)
// Receives the Contact and Careers forms and emails them through Brevo.
// The Brevo API key lives only here, on the server (never in React code).

const BREVO = "https://api.brevo.com/v3";
const MAX_RESUME_B64 = 4_200_000; // about 3 MB file once base64-encoded (Vercel's request limit is 4.5 MB)

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const one = (s, n = 300) => String(s ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, n);   // single-line field
const many = (s, n = 4000) => String(s ?? "").trim().slice(0, n);                          // message field
const isEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const list = s => String(s ?? "").split(",").map(x => x.trim()).filter(isEmail);
async function human(token) {
  if (!token) return false;
  try {
    const r = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: process.env.RECAPTCHA_SECRET, response: String(token) }),
    });
    const j = await r.json();
    if (!j.success) console.error("Captcha failed:", j["error-codes"]);
    return j.success === true;
  } catch (e) {
    console.error("Captcha check error:", e.message);
    return false;
  }
}
async function brevo(path, body) {
  const r = await fetch(BREVO + path, {
    method: "POST",
    headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Brevo ${r.status}: ${await r.text().catch(() => "")}`);
  return r.json().catch(() => ({}));
}

const rows = list =>
  `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;color:#0b1230">` +
  list.filter(([, v]) => v).map(([k, v]) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#51607a;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v).replace(/\n/g, "<br>")}</td></tr>`
  ).join("") + `</table>`;

const wrap = (title, inner) => {
  const preview = (esc(title) + (title.endsWith("!") ? " " : ". ") + inner).replace(/<\/?b>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 150).replace(/&[^;\s]*$/, "");
  return `<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:#ffffff;opacity:0">${preview}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>` +
    `<div style="font-family:Arial,sans-serif;max-width:560px"><h2 style="margin:0 0 14px;color:#0b1230">${esc(title)}</h2>${inner}</div>`;
};

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { BREVO_API_KEY, MAIL_FROM, CONTACT_TO = "info@truvictech.com", CAREERS_TO = "careers@truvictech.com", SEND_CONFIRMATION = "on", BREVO_LIST_ID } = process.env;
  const contactTo = list(CONTACT_TO), careersTo = list(CAREERS_TO);
    if (!BREVO_API_KEY || !MAIL_FROM || !contactTo.length || !careersTo.length || !process.env.RECAPTCHA_SECRET) return res.status(500).json({ error: "Email service is not configured yet." });

  let b;
  try { b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {}); }
  catch { return res.status(400).json({ error: "Invalid request." }); }

  

  const type = b.type === "careers" ? "careers" : b.type === "contact" ? "contact" : null;
  if (!type) return res.status(400).json({ error: "Invalid request." });
  if (!(await human(b.captcha))) return res.status(400).json({ error: "Captcha check failed. Please tick the box again." });

  const name = one(b.name, 120), email = one(b.email, 200).toLowerCase();
  if (!name) return res.status(400).json({ error: "Please enter your name." });
  if (!isEmail(email)) return res.status(400).json({ error: "Please enter a valid email address." });

  const sender = { name: "TruvicTech Website", email: MAIL_FROM };
  const replyTo = { email, name };
  let msg, confirm;

  if (type === "contact") {
    const company = one(b.company, 160), service = one(b.service, 120), message = many(b.message);
    msg = {
      sender, replyTo, to: contactTo.map(e => ({ email: e })),
      subject: `New enquiry${service ? ": " + service : ""} - ${name}`,
      htmlContent: wrap("New website enquiry", rows([["Name", name], ["Email", email], ["Company", company], ["Interested in", service], ["Message", message]])),
      tags: ["website", "contact"],
    };
    confirm = {
      sender: { name: "TruvicTech", email: MAIL_FROM }, replyTo: { email: 'info@truvictech.com', name: "TruvicTech" },
      to: [{ email, name }], subject: "We received your message - TruvicTech",
      htmlContent: wrap(`Thank you, ${name}!`, `<p style="font-size:14px;line-height:1.6;color:#334155">We have received your message and our team will contact you within 24 hours.<br><br>TruvicTech Cloud Solutions<br>info@truvictech.com | +91 74039 35555</p>`),
      tags: ["website", "confirmation"],
    };
  } else {
    const phone = one(b.phone, 40), experience = one(b.experience, 60), role = one(b.role, 120), link = one(b.link, 300), why = many(b.why);
    const r = b.resume && typeof b.resume === "object" ? b.resume : null;
    let attachment;
    if (r) {
      const fname = one(r.name, 120).replace(/[^\w.\- ]/g, "_");
      if (!/\.(pdf|docx?)$/i.test(fname)) return res.status(400).json({ error: "Resume must be a PDF, DOC or DOCX file." });
      if (typeof r.data !== "string" || !r.data || r.data.length > MAX_RESUME_B64) return res.status(400).json({ error: "Resume is too large. Please keep it under 3 MB or share a link instead." });
      attachment = [{ name: fname, content: r.data }];
    }
    msg = {
      sender, replyTo, to: careersTo.map(e => ({ email: e })),
      subject: `Job application: ${role || "General"} - ${name}`,
      htmlContent: wrap("New job application", rows([["Name", name], ["Email", email], ["Phone", phone], ["Experience", experience], ["Position", role], ["LinkedIn / portfolio", link], ["Why TruvicTech", why], ["Resume", attachment ? "Attached to this email" : "Not attached"]])),
      tags: ["website", "careers"],
      ...(attachment && { attachment }),
    };
    confirm = {
      sender: { name: "TruvicTech Careers", email: MAIL_FROM }, replyTo: { email: 'careers@truvictech.com', name: "TruvicTech Careers" },
      to: [{ email, name }], subject: "We received your application - TruvicTech",
      htmlContent: wrap(`Thank you, ${name}!`, `<p style="font-size:14px;line-height:1.6;color:#334155">We have received your application${role ? " for <b>" + esc(role) + "</b>" : ""}. Our team reads every application and we will be in touch soon.<br><br>TruvicTech Cloud Solutions<br>careers@truvictech.com</p>`),
      tags: ["website", "confirmation"],
    };
  }

  try {
    await brevo("/smtp/email", msg); // this one must succeed
  } catch (e) {
    console.error("Brevo send failed:", e.message);
    return res.status(502).json({ error: "We could not send your message right now. Please email us directly at info@truvictech.com." });
  }

  // Nice-to-haves: never block the visitor if these fail
  if (SEND_CONFIRMATION !== "off") await brevo("/smtp/email", confirm).catch(e => console.error("Confirmation failed:", e.message));
  if (BREVO_LIST_ID && type === "contact") await brevo("/contacts", { email, attributes: { FIRSTNAME: name }, listIds: [Number(BREVO_LIST_ID)], updateEnabled: true }).catch(e => console.error("Contact save failed:", e.message));

  return res.status(200).json({ ok: true });
}