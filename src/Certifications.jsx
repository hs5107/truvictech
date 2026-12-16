import { useState } from "react";

/* ===== COMPANY CERTIFICATIONS (shown as large cards) =====
   Logo files must be inside the /public folder. */
const COMPANY = [
  {
    name: "ISO/IEC 27001",
    img: "/iso-27001.png",
    label: "Information Security",
    text: "The international standard for managing information security. It shows that TruvicTech protects client data through a structured, independently audited management system.",
    points: ["Risk-based security management", "Documented policies and controls", "Regular independent audits"],
  },
  {
    name: "AICPA SOC",
    img: "/aicpa-soc.png",
    label: "Service Organization Controls",
    text: "SOC reports from the AICPA give clients independent assurance that our controls for running services are designed and operating effectively.",
    points: ["Independent audit of service controls", "Security and operational assurance", "Trusted by enterprise customers"],
  },
];

/* ===== PRACTICES (three small cards) ===== */
const PRACTICES = [
  ["Independently audited", "External auditors review our controls, so our claims are verified, not just stated."],
  ["Policy driven", "Clear, documented procedures guide how we handle access, data and incidents."],
  ["Always improving", "Findings from audits and incidents feed straight back into how we work."],
];

/* ===== TEAM CERTIFICATIONS =====
   SAMPLE LIST: keep only the certifications your team really holds,
   and add your own. Format: [short badge text, full name, issuer, category, colorA, colorB] */
const TEAM = [
  ["AWS", "AWS Certified Solutions Architect", "Amazon Web Services", "Cloud", "#f59e0b", "#ea580c"],
  ["AZ", "Microsoft Azure Administrator", "Microsoft", "Cloud", "#2563eb", "#0ea5e9"],
  ["GCP", "Professional Cloud Architect", "Google Cloud", "Cloud", "#ef4444", "#f59e0b"],
  ["CKA", "Certified Kubernetes Administrator", "CNCF", "DevOps & SRE", "#2563eb", "#6366f1"],
  ["TF", "Terraform Associate", "HashiCorp", "DevOps & SRE", "#7c3aed", "#a855f7"],
  ["CISSP", "Certified Information Systems Security Professional", "ISC2", "Security", "#0f766e", "#14b8a6"],
  ["CEH", "Certified Ethical Hacker", "EC-Council", "Security", "#db2777", "#f43f5e"],
  ["S+", "CompTIA Security+", "CompTIA", "Security", "#dc2626", "#f97316"],
];
const CATS = ["All", "Cloud", "Security", "DevOps & SRE"];

export default function Certifications() {
  const [cat, setCat] = useState("All");
  const list = TEAM.filter(t => cat === "All" || t[3] === cat);

  return (
    <>
      <header className="pg-hero"><div className="wrap">
        <span className="eyebrow"><b />Trust &amp; compliance</span>
        <h1>Certified to protect <em>what matters to you</em></h1>
        <p className="lead">Our certifications are independent proof that TruvicTech runs secure, well-governed and reliable services for its clients.</p>
        <div className="cta" style={{ justifyContent: "center" }}>
          <a href="#company" className="btn p">View certifications →</a>
          <a href="/#contact" className="btn o">Request documents</a>
        </div>
      </div></header>

      <section id="company"><div className="wrap">
        <div className="head c"><span className="tag">Company certifications</span><h2>Independently verified standards</h2><p>Recognised frameworks that show how seriously we take security and service quality.</p></div>
        <div className="cf-grid">
          {COMPANY.map(c => (
            <article className="cf" key={c.name}>
              <div className="cf-img"><img src={c.img} alt={c.name + " certification"} /></div>
              <span className="jt">{c.label}</span>
              <h3>{c.name}</h3>
              <p>{c.text}</p>
              <ul>{c.points.map(p => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </div></section>

      <section className="alt"><div className="wrap">
        <div className="head c"><span className="tag">How we maintain them</span><h2>Certification is a habit, not a badge</h2></div>
        <div className="ct-pts">
          {PRACTICES.map(([t, d], i) => <div className="ct-pt" key={t}><b>0{i + 1}</b><h4>{t}</h4><p>{d}</p></div>)}
        </div>
      </div></section>

      <section><div className="wrap">
        <div className="head c"><span className="tag">Team expertise</span><h2>Professional certifications across our team</h2><p>Our engineers and analysts hold respected industry credentials in cloud, security and reliability.</p></div>
        <div className="filters">
          {CATS.map(c => <button key={c} className={"fbtn" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="cc-grid">
          {list.map(([b, n, issuer, c, a, bb]) => (
            <div className="cc" key={n} style={{ "--a": a, "--b": bb }}>
              <div className="cc-badge">{b}</div>
              <h4>{n}</h4>
              <small>{issuer}</small>
              <span className="jt">{c}</span>
            </div>
          ))}
        </div>
      </div></section>

      <section style={{ paddingTop: 0 }}><div className="wrap">
        <div className="ct-band">
          <div>
            <h3>Need our certificates for a security review?</h3>
            <p>Share your request and we will provide the relevant documents and answer your compliance questions.</p>
          </div>
          <a href="/#contact" className="btn">Contact our team →</a>
        </div>
      </div></section>
    </>
  );
}