import { useState } from "react";
import Captcha from "./Captcha.jsx";

const toB64 = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = no; r.readAsDataURL(f); });
async function post(payload) {
  const r = await fetch("/api/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
}

const I = {
  book: <><path d="M2 4h6a4 4 0 014 4v12a3 3 0 00-3-3H2z" /><path d="M22 4h-6a4 4 0 00-4 4v12a3 3 0 013-3h7z" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  home: <><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6" /><circle cx="18" cy="9" r="2.5" /><path d="M17 15c3 0 5 1.5 5 5" /></>,
  trend: <><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  cpu: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
};

const PERKS = [
  ["book", "Learn and certify", "Time and support to earn cloud and security certifications and keep your skills sharp.", "#2563eb", "#eaf1ff"],
  ["target", "Real ownership", "Work directly on live client environments and own the outcomes from day one.", "#e11d48", "#ffe9ee"],
  ["home", "Flexible working", "Hybrid and remote options so you can do your best work where it suits you.", "#0891b2", "#e0f6fb"],
  ["users", "Supportive team", "Collaborate with engineers and analysts who share knowledge and back each other up.", "#d97706", "#fff3dc"],
  ["trend", "Clear growth path", "Regular feedback and defined steps from junior to lead across every service domain.", "#059669", "#dcf8ec"],
  ["cpu", "Modern technology", "Cloud, Kubernetes, automation and security tooling, not outdated systems.", "#7c3aed", "#f0e8ff"],
];

const JOBS = [
  { title: "Cloud Support Engineer", dept: "Cloud Operations", loc: "Hybrid", type: "Full-time", exp: "1–3 yrs", d: "Support client cloud and IT environments, resolve tickets and keep systems healthy (MSP)." },
  { title: "DevOps Engineer", dept: "Engineering", loc: "Hybrid", type: "Full-time", exp: "2–5 yrs", d: "Build CI/CD pipelines and infrastructure-as-code to make client releases fast and repeatable." },
  { title: "Site Reliability Engineer", dept: "Engineering", loc: "Remote", type: "Full-time", exp: "3–6 yrs", d: "Define SLOs, improve resilience and reduce incidents across production platforms." },
  { title: "Observability Engineer", dept: "Engineering", loc: "Hybrid", type: "Full-time", exp: "2–4 yrs", d: "Design logging, metrics and tracing so teams can see and fix problems quickly." },
  { title: "SOC Analyst", dept: "Security", loc: "Hybrid (shifts)", type: "Full-time", exp: "1–3 yrs", d: "Monitor alerts, investigate threats and coordinate response in our security operations centre." },
  { title: "Security Engineer", dept: "Security", loc: "Hybrid", type: "Full-time", exp: "3–6 yrs", d: "Harden client environments and manage vulnerability and posture programs (MSSP)." },
  { title: "Business Development Executive", dept: "Business", loc: "Hybrid", type: "Full-time", exp: "1–4 yrs", d: "Build relationships with growing companies and help them find the right cloud services." },
  { title: "Cloud & Security Trainee", dept: "Cloud Operations", loc: "Hybrid", type: "Internship", exp: "Freshers", d: "Learn on the job with mentors across cloud operations, DevOps and security." },
];

const DEPTS = ["All", "Cloud Operations", "Engineering", "Security", "Business"];

const FLOW = [
  ["Apply", "Send your details and resume through the form below."],
  ["Intro call", "A short conversation about your background and what you want next."],
  ["Skills discussion", "A practical chat or task related to the role, with the team you would join."],
  ["Offer", "We aim to respond quickly and walk you through the offer and onboarding."],
];

export default function Careers() {
  const [dept, setDept] = useState("All");
  const [role, setRole] = useState(JOBS[0].title);
    const [file, setFile] = useState(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);
  const list = JOBS.filter(j => dept === "All" || j.dept === dept);
  
    const submit = async e => {
    e.preventDefault();
    if (busy) return;
    if (!token) { setErr("Please tick the I'm not a robot box."); return; }
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setErr("");
    if (file && file.size > 3 * 1024 * 1024) { setErr("Your resume is over 3 MB. Please upload a smaller file or paste a link instead."); return; }
    setBusy(true);
    try {
      const resume = file ? { name: file.name, data: await toB64(file) } : null;
            await post({ type: "careers", ...f, resume, captcha: token });
      setSent(true);
    } catch (x) { setErr(x.message); setToken(""); setRound(r => r + 1); }
    setBusy(false);
  };
  const apply = title => {
    setRole(title);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="pg-hero"><div className="wrap">
        <span className="eyebrow"><b />We are hiring</span>
        <h1>Build the future of cloud with <em>TruvicTech</em></h1>
        <p className="lead">Join a team of engineers and security specialists who keep businesses secure, fast and always on. Grow your career on real projects with modern technology.</p>
        <div className="cta" style={{ justifyContent: "center" }}>
          <a href="#openings" className="btn p">View open roles →</a>
          <a href="#apply" className="btn o">Send your resume</a>
        </div>
      </div></header>

      <section><div className="wrap">
        <div className="head c"><span className="tag">Why work with us</span><h2>A place to do your best work</h2><p>We invest in our people because great engineering starts with a great team.</p></div>
        <div className="perks">
          {PERKS.map(([ic, t, d, c, bg]) => (
            <div className="perk" key={t} style={{ "--c": c, "--t": bg }}>
              <div className="ic"><svg viewBox="0 0 24 24">{I[ic]}</svg></div>
              <h4>{t}</h4><p>{d}</p>
            </div>
          ))}
        </div>
      </div></section>

      <section id="openings" className="alt"><div className="wrap">
        <div className="head c"><span className="tag">Open positions</span><h2>Find your role</h2><p>Don't see a perfect match? Send your resume anyway and we will keep it on file.</p></div>
        <div className="filters">
          {DEPTS.map(d => <button key={d} className={"fbtn" + (dept === d ? " on" : "")} onClick={() => setDept(d)}>{d}</button>)}
        </div>
        <div className="jobs">
          {list.map(j => (
            <div className="job" key={j.title}>
              <div>
                <h3>{j.title}</h3>
                <div className="jtags"><span className="jt">{j.dept}</span><span className="jt">{j.loc}</span><span className="jt">{j.type}</span><span className="jt">{j.exp}</span></div>
                <p>{j.d}</p>
              </div>
              <button className="btn p sm" onClick={() => apply(j.title)}>Apply now</button>
            </div>
          ))}
        </div>
      </div></section>

      <section><div className="wrap">
        <div className="head c"><span className="tag">Hiring process</span><h2>Simple and transparent</h2></div>
        <div className="flow">
          {FLOW.map(([t, d], i) => <div className="fs" key={t}><b>0{i + 1}</b><h4>{t}</h4><p>{d}</p></div>)}
        </div>
      </div></section>

      <section id="apply" className="alt"><div className="wrap contact">
        <div>
          <span className="tag">Apply</span>
          <div className="head" style={{ marginBottom: 0 }}><h2>Start your TruvicTech journey</h2><p>Tell us a little about yourself. Our team reviews every application.</p></div>
          <ul><li>Every application is read by a person</li><li>We reply to all candidates</li><li>Freshers and experienced applicants welcome</li></ul>
        </div>
        {sent ? (
          <form><div className="ok"><b>Application received!</b><span style={{ color: "var(--mut)" }}>Thank you for your interest in TruvicTech. We will be in touch soon.</span></div></form>
        ) : (
                    <form onSubmit={submit}>
            <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true"><input name="website" tabIndex="-1" autoComplete="off" /></div>
            <div className="two"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" required type="email" placeholder="you@email.com" /></label></div>
            <div className="two"><label>Phone<input name="phone" type="tel" placeholder="Phone number" /></label><label>Years of experience<input name="experience" placeholder="e.g. 2 or Fresher" /></label></div>
            <label>Position
              <select name="role" value={role} onChange={e => setRole(e.target.value)}>
                {JOBS.map(j => <option key={j.title}>{j.title}</option>)}
                <option>Other / General application</option>
              </select>
            </label>
            <label>LinkedIn or portfolio link<input name="link" placeholder="https://" /></label>
            <label>Resume (PDF or Word, up to 3 MB)<input type="file" accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files[0] || null)} />{file && <span style={{ color: "var(--mut)", fontWeight: 500 }}>Selected: {file.name}</span>}</label>
            <label>Why TruvicTech?<textarea name="why" rows="3" placeholder="Tell us what excites you about this role" /></label>
            {err && <div role="alert" style={{ color: "#e11d48", fontWeight: 600, fontSize: 14 }}>{err}</div>}
            <Captcha key={round} onChange={t => { setToken(t); setErr(""); }} />
            <button className="btn p" type="submit" disabled={busy}>{busy ? "Sending…" : "Submit application"}</button>
          </form>
        )}
      </div></section>
    </>
  );
}