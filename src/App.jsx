import { useState, useEffect, useRef } from "react";
import HowWeWork from "./HowWeWork.jsx";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Careers from "./Careers.jsx";
import WhyChoose from "./WhyChoose.jsx";
import Certifications from "./Certifications.jsx";
import Intro from "./Intro.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import BookMeeting from "./BookMeeting.jsx";
import ServicePage from "./ServicePage";
import { SERVICES as PAGES } from "./servicesData";
import { PRODUCT_LIST } from "./productsData";
import ProductPage from "./ProductPage";
import Captcha from "./Captcha.jsx";

const ICONS = {
  msp: <><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/></>,
  mssp: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z M9 12l2 2 4-4"/>,
  devops: <><path d="M17 3l4 4-4 4"/><path d="M3 11V9a2 2 0 012-2h16"/><path d="M7 21l-4-4 4-4"/><path d="M21 13v2a2 2 0 01-2 2H3"/></>,
  obs: <><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/><path d="M8 12l2-2 2 2 2-3"/></>,
  sre: <><path d="M3 12h4l3-8 4 16 3-8h4"/></>,
  soc: <><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><circle cx="12" cy="10" r="2"/></>,
};

const SERVICES = [
  { id: "observability", icon: "obs", name: "Observability", sub: "See inside your systems", c: "#d97706", t: "#fff3dc",
    d: "One clear view of how applications and infrastructure behave, so problems are found early.",
    b: ["Unified logs, metrics and traces", "Dashboards and smart alerting", "Faster root-cause analysis"] },
  { id: "sre", icon: "sre", name: "Site Reliability (SRE)", sub: "Reliability by design", c: "#059669", t: "#dcf8ec",
    d: "Engineering practices that keep services fast and available as your traffic and team grow.",
    b: ["SLOs and error budgets", "Capacity and scale planning", "Incident reviews and resilience testing"] },
  { id: "msp", icon: "msp", name: "Managed Services (MSP)", sub: "Everyday IT, handled", c: "#2563eb", t: "#eaf1ff",
    d: "We take over the routine work of running your cloud and IT estate so your team can focus on the business.",
    b: ["24/7 helpdesk and monitoring", "Patching, backup and cost control", "Multi-cloud administration"] },
  { id: "soc", icon: "soc", name: "Security Operations (SOC)", sub: "Detect. Respond. Recover.", c: "#7c3aed", t: "#f0e8ff",
    d: "Round-the-clock analysts who triage alerts, investigate threats and coordinate the response.",
    b: ["Threat monitoring and triage", "Investigation and forensics", "Playbook-driven response"] },
    { id: "mssp", icon: "mssp", name: "Managed Security (MSSP)", sub: "Protection that never sleeps", c: "#e11d48", t: "#ffe9ee",
    d: "A dedicated security team that hardens your environment and stays on watch around the clock.",
    b: ["Vulnerability and risk management", "Endpoint and identity protection", "Compliance-ready reporting"] },
  { id: "devops", icon: "devops", name: "DevOps", sub: "Ship faster, safer", c: "#0891b2", t: "#e0f6fb",
    d: "Automation and tooling that turn slow, manual releases into a smooth, repeatable delivery flow.",
    b: ["CI/CD pipeline design", "Infrastructure as code", "Kubernetes and container platforms"] },
  
];

const Icon = ({ k }) => <svg viewBox="0 0 24 24">{ICONS[k]}</svg>;
function TrustBar() {
  return (
    <div className="trust"><div className="wrap">
      <span>Independently certified &amp; audited</span>
      <img src="/iso-27001.png" alt="ISO 27001 certified" />
      <img src="/aicpa-soc.png" alt="AICPA SOC" />
    </div></div>
  );
}

/* Replaces your current function Nav() in App.jsx.
   Needs in App.jsx:  import { useState, useEffect, useRef } from "react";
                      import { PRODUCT_LIST } from "./productsData";
   SERVICES and Icon are the ones already in your App.jsx. */
function Nav() {
  const [open, setOpen] = useState(false);   // mobile menu
  const [mega, setMega] = useState(null);    // desktop panel: "svc" | "prod" | null
  const [mob, setMob] = useState(null);      // mobile accordion: "svc" | "prod" | null
  const [stuck, setStuck] = useState(false);
  const { pathname } = useLocation();
  const timer = useRef(null);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setMega(null); setMob(null); }, [pathname]);
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") { setMega(null); setOpen(false); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const show = (k) => { clearTimeout(timer.current); setMega(k); };
  const hide = () => { timer.current = setTimeout(() => setMega(null), 140); };
  const toggle = (k) =>
    window.innerWidth <= 960 ? setMob((v) => (v === k ? null : k)) : setMega((v) => (v === k ? null : k));
  const cls = (on) => "nv-link" + (on ? " on" : "");
  const chev = (k) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={"nv-chev" + (mega === k || mob === k ? " up" : "")}><path d="M6 9l6 6 6-6" /></svg>
  );
  const panel = (k, extra = "") => "nv-mega" + extra + (mega === k ? " show" : "") + (mob === k ? " mshow" : "");

  return (
    <header className={"nv" + (stuck ? " stuck" : "")}>
      <div className="nv-bar" role="navigation" aria-label="Main">
        <Link to="/" className="nv-logo" aria-label="TruvicTech home">
          <img src="/logo.svg" alt="TruvicTech" />
        </Link>

        <div
          className={"nv-links" + (open ? " open" : "")}
          onClick={(e) => { if (e.target.closest("a")) { setOpen(false); setMob(null); setMega(null); } }}
        >
          <Link to="/" className={cls(pathname === "/")}>Home</Link>

          {/* Services */}
          <div className="nv-dd" onMouseEnter={() => show("svc")} onMouseLeave={hide}>
            <button type="button" className={cls(pathname.startsWith("/services")) + (mega === "svc" ? " hot" : "")}
              aria-expanded={mega === "svc" || mob === "svc"} onClick={() => toggle("svc")}>
              Services {chev("svc")}
            </button>
            <div className={panel("svc")}>
              <div className="nv-grid">
                {SERVICES.map((s) => (
                  <Link key={s.id} to={"/services/" + s.id} className="nv-item" style={{ "--c": s.c, "--t": s.t }}>
                    <i><Icon k={s.icon} /></i>
                    <span><b>{s.name}</b><small>{s.sub}</small></span>
                  </Link>
                ))}
              </div>
              <div className="nv-mfoot">
                <a href="/#services">View all services →</a>
                <span>Not sure which one you need? <Link to="/book">Book a free consultation</Link></span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="nv-dd" onMouseEnter={() => show("prod")} onMouseLeave={hide}>
            <button type="button" className={cls(pathname.startsWith("/products")) + (mega === "prod" ? " hot" : "")}
              aria-expanded={mega === "prod" || mob === "prod"} onClick={() => toggle("prod")}>
              Products <em className="nv-new">New</em> {chev("prod")}
            </button>
            <div className={panel("prod", " prod")}>
              <div className="nv-grid">
                {PRODUCT_LIST.map((p) => (
                  <Link key={p.slug} to={"/products/" + p.slug} className="nv-item" style={{ "--c": p.color, "--t": p.tint }}>
                    <i><svg viewBox="0 0 24 24" aria-hidden="true">{p.icon.map((d, n) => <path key={n} d={d} />)}</svg></i>
                    <span><b>{p.name}</b><small>{p.sub}</small></span>
                  </Link>
                ))}
              </div>
              <div className="nv-mfoot">
                <span>Software built by TruvicTech engineers</span>
                <Link to="/book">Book a demo →</Link>
              </div>
            </div>
          </div>

          <a href="/#approach" className="nv-link">Approach</a>
          <a href="/#why" className="nv-link">Why us</a>
          <Link to="/careers" className={cls(pathname === "/careers")}>Careers</Link>
          <Link to="/certifications" className={cls(pathname === "/certifications")}>Certifications</Link>
          <a href="/#contact" className="nv-link">Contact</a>
          <Link to="/book" className="nv-cta nv-cta-m">Book a meeting</Link>
        </div>

        <Link to="/book" className="nv-cta">
          Book a meeting
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Link>
        <button type="button" className={"nv-burger" + (open ? " x" : "")} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    setTimeout(() => {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
      else window.scrollTo(0, 0);
    }, 0);
  }, [pathname, hash]);
  return null;
}

function Home() {
  return <><Hero /><Tech /><Services /><HowWeWork /><WhyChoose /><Contact /></>;
}

function Dashboard() {
  const alerts = [["#10b981", "Deployment completed – checkout-api", "2m"], ["#f59e0b", "Latency spike detected – eu-west", "9m"], ["#e11d48", "Suspicious login blocked – SOC", "14m"]];
  return (
    <div className="dash">
      <div className="dh"><div className="dots"><span/><span/><span/></div><span>Operations overview</span><span className="live">● All systems operational</span></div>
      <div className="mrow">
        <div className="m"><small>Uptime</small><b>99.98%</b></div>
        <div className="m"><small>Threats blocked</small><b>1,284</b></div>
        <div className="m"><small>Deploys today</small><b>37</b></div>
      </div>
      <div className="chart">
        <small>Response time (ms)</small>
        <svg viewBox="0 0 300 80" width="100%" height="80" preserveAspectRatio="none">
          <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2563eb" stopOpacity=".35"/><stop offset="1" stopColor="#2563eb" stopOpacity="0"/></linearGradient></defs>
          <path d="M0 55 C30 40 50 62 80 44 S130 20 160 38 S220 60 250 28 S285 22 300 30 V80 H0Z" fill="url(#g)"/>
          <path d="M0 55 C30 40 50 62 80 44 S130 20 160 38 S220 60 250 28 S285 22 300 30" fill="none" stroke="#2563eb" strokeWidth="2.5"/>
        </svg>
      </div>
      <div className="alerts">{alerts.map(([c, t, m]) => <div key={t}><i style={{ background: c }} />{t}<em>{m} ago</em></div>)}</div>
    </div>
  );
}

function Hero() {
  return (
    <header className="hero" id="top"><div className="wrap">
      
      <div>
        <span className="eyebrow"><b />Cloud · Security · Reliability</span>
        <h1>One partner for a cloud that is <em>secure, fast and always on.</em></h1>
        <p className="lead">TruvicTech runs, protects and improves your cloud infrastructure, from day-to-day IT operations to security monitoring and reliability engineering.</p>
        <div className="cta">
          <a href="#services" className="btn p">Explore services →</a>
          <a href="#contact" className="btn o">Book a consultation</a>
        </div>
        <div className="checks"><span>24/7 coverage</span><span>Cloud-agnostic</span><span>Security-first</span></div>
      </div>
      <Dashboard />
    </div></header>
  );
}

function Tech() {
  const logos = [["AWS", "aws"], ["Microsoft Azure", "azure"], ["Google Cloud", "google-cloud"], ["Kubernetes", "kubernetes"], ["Terraform", "terraform"], ["Splunk", "splunk"]];
  return (
    <div className="tech"><div className="wrap">
      <small>Platforms we work with</small>
      {logos.map(([name, file]) => <img key={name} src={"/logos/" + file + ".svg"} alt={name} title={name} />)}
    </div></div>
  );
}
function Card({ s }) {
  const hasPage = !!PAGES[s.id];            // true only for services that have a page
  return (
    <article className={"card" + (hasPage ? " has-page" : "")} id={s.id} style={{ "--c": s.c, "--t": s.t }}>
      <div className="ic"><Icon k={s.icon} /></div>
      <h3>{s.name}</h3>
      <div className="sub">{s.sub}</div>
      <p>{s.d}</p>
      <ul>{s.b.map(x => <li key={x}>{x}</li>)}</ul>
      {hasPage
        ? <Link to={"/services/" + s.id} className="more">Learn more <span>→</span></Link>
        : <a href="#contact" className="more">Learn more <span>→</span></a>}
    </article>
  );
}

function Services() {
  return (
    <section id="services"><div className="wrap">
      <div className="head c">
        <span className="tag">Our services</span>
        <h2>Everything your cloud needs, under one roof</h2>
        <p>Pick a single service or combine them. Each one is delivered by specialists who work together.</p>
      </div>
      <div className="grid">{SERVICES.map(s => <Card key={s.id} s={s} />)}</div>
    </div></section>
  );
}
async function post(payload) {
  const r = await fetch("/api/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
}
function Contact() {
  const [sent, setSent] = useState(false);
    const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);
  const submit = async e => {
    e.preventDefault();
    if (busy) return;
    if (!token) { setErr("Please tick the I'm not a robot box."); return; }
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true); setErr("");
    try { await post({ type: "contact", ...f, captcha: token }); setSent(true); }
    catch (x) { setErr(x.message); setToken(""); setRound(r => r + 1); }
    setBusy(false);
  };
  return (
    <section id="contact" className="alt"><div className="wrap contact">
      <div>
        <span className="tag">Get in touch</span>
        <div className="head" style={{ marginTop: 0, marginBottom: 0 }}><h2>Let's talk about your cloud</h2><p>Share a few details and a specialist will reach out to discuss your needs.</p></div>
        <ul><li>Free initial consultation</li><li>Response within one business day</li><li>No obligation</li></ul>
        <div className="cinfo">
  <h4>Get in touch</h4>

  <a href="mailto:info@truvictech.com" className="ci" style={{ "--c": "#2563eb", "--t": "#eaf1ff" }}>
    <i><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></i>
    <div><small>Email us</small><b>info@truvictech.com</b></div>
  </a>

  <a href="mailto:careers@truvictech.com" className="ci" style={{ "--c": "#7c3aed", "--t": "#f0e8ff" }}>
    <i><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2" /><path d="M3 13h18" /></svg></i>
    <div><small>Careers</small><b>careers@truvictech.com</b></div>
  </a>

  <a href="tel:+917403935555" className="ci" style={{ "--c": "#059669", "--t": "#dcf8ec" }}>
    <i><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg></i>
    <div><small>Let's talk</small><b>+91 74039 35555</b></div>
  </a>
</div>
      </div>
      {sent ? (
        <form><div className="ok"><b>Thank you!</b><span style={{ color: "var(--mut)" }}>We have received your message and will be in touch shortly.</span></div></form>
      ) : (
          <form onSubmit={submit}>
          <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true"><input name="website" tabIndex="-1" autoComplete="off" /></div>
          <div className="two"><label>Name<input name="name" required placeholder="Your name" /></label><label>Work email<input name="email" required type="email" placeholder="you@company.com" /></label></div>
          <label>Company<input name="company" placeholder="Company name" /></label>
          <label>I'm interested in<select name="service">{["Observability","Site Reliability (SRE)","Security Operations (SOC)","Managed Security (MSSP)","Managed Services (MSP)", "DevOps"].map(o => <option key={o}>{o}</option>)}</select></label>
          <label>Message<textarea name="message" rows="4" placeholder="Tell us about your project" /></label>
          {err && <div role="alert" style={{ color: "#e11d48", fontWeight: 600, fontSize: 14 }}>{err}</div>}
          <Captcha key={round} onChange={t => { setToken(t); setErr(""); }} />
          <button className="btn p" type="submit" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
        </form>
      )}
    </div></section>
  );
}

/* paste your page links between the quotes */
const SOCIAL = [
  { name: "Instagram", url: "", c: "linear-gradient(135deg,#f59e0b,#e11d48 55%,#9333ea)",
    icon: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></> },
  { name: "YouTube", url: "", c: "linear-gradient(135deg,#ff4b4b,#dc0000)",
    icon: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></> },
  { name: "LinkedIn", url: "", c: "linear-gradient(135deg,#2f8be6,#0a66c2)",
    icon: <><path d="M5 10v9M10 19v-9M10 14.5c0-2.6 1.6-4.3 4.2-4.3S18.5 12 18.5 14.5V19" /><path d="M5 5.5h.01" strokeWidth="3" /></> },
];

function Footer() {
  return (
    <footer className="ft"><div className="wrap">
      <div className="ft-grid">
        <div className="ft-brand">
          <Link to="/" className="ft-logo" aria-label="TruvicTech home"><img src="/logo.svg" alt="TruvicTech" /></Link>
          <p>Managed cloud, security and reliability services for growing businesses.</p>
          <div className="ft-social">
            {SOCIAL.map(s => (
              <a key={s.name} href={s.url || undefined} target="_blank" rel="noopener noreferrer" aria-label={"TruvicTech on " + s.name} title={s.name} style={{ "--s": s.c }}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{s.icon}</svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h5>Services</h5>
          {SERVICES.map(s => <Link key={s.id} to={"/services/" + s.id}>{s.name}</Link>)}
        </div>
        <div>
          <h5>Products</h5>
          {PRODUCT_LIST.map(p => <Link key={p.slug} to={"/products/" + p.slug}>{p.name}</Link>)}
        </div>
        <div>
          <h5>Company</h5>
          <a href="/#approach">Approach</a>
          <a href="/#why">Why us</a>
          <Link to="/careers">Careers</Link>
          <Link to="/certifications">Certifications</Link>
          <Link to="/book">Book a meeting</Link>
        </div>
        <div>
          <h5>Contact</h5>
          <a href="mailto:info@truvictech.com">info@truvictech.com</a>
          <a href="mailto:careers@truvictech.com">careers@truvictech.com</a>
          <a href="tel:+917403935555">+91 74039 35555</a>
          <a href="/#contact" className="ft-btn">Send a message</a>
        </div>
      </div>
      <div className="ft-end"><span>© {new Date().getFullYear()} TruvicTech. All rights reserved.</span><span>Privacy · Terms</span></div>
    </div></footer>
  );
}
export default function App() {
  return (
    <>
      <Intro />
      <ScrollReveal />
      <ScrollManager />
      <TrustBar />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/book" element={<BookMeeting />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}
