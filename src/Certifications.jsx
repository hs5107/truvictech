import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* =====================================================================
   EDIT HERE.  For every certificate paste its Google Drive share link in
   `link` (Drive > right-click the PDF > Share > "Anyone with the link" >
   Viewer > Copy link). Leave "" if you do not have it yet.
   Badge pictures go in  public/certs/<id>.png  (name must match `id`).
   ===================================================================== */

const FEATURED = [
  {
    id: "iso-27001", img: "/iso-27001", name: "ISO/IEC 27001", sub: "Information Security Management",
    color: "#2563eb", tint: "#eef4ff",
    text: "Our security processes are certified against the international standard for managing information security, from risk assessment and access control to incident response and continuous improvement.",
    points: ["Independent third-party certification", "Defines how we protect client data", "Audited regularly to keep it valid"],
    issuer: "", valid: "", link: "",
  },
  {
    id: "aicpa-soc", img: "/aicpa-soc", name: "AICPA SOC", sub: "Service Organization Control",
    color: "#7c3aed", tint: "#f5efff",
    text: "An independent CPA firm has examined the controls we use to protect client data. The assurance report gives your team evidence to review during vendor due diligence.",
    points: ["Examined by an independent CPA firm", "Evidence for your vendor reviews", "Assurance report available on request"],
    issuer: "", valid: "", link: "",
  },
];

const G = {
  cloud: { label: "Cloud and DevOps", a: "#3b82f6", b: "#4f46e5" },
  splunk: { label: "Splunk", a: "#f97316", b: "#ec4899" },
  crowdstrike: { label: "CrowdStrike", a: "#ef4444", b: "#f97316" },
  cribl: { label: "Cribl", a: "#14b8a6", b: "#0ea5e9" },
};

const CERTS = [
  { id: "aws-sa-associate", g: "cloud", s: "AWS SAA", n: "AWS Certified Solutions Architect, Associate", link: "" },
  { id: "azure-sa-expert", g: "cloud", s: "AZ Expert", n: "Microsoft Certified: Azure Solutions Architect Expert", link: "" },
  { id: "gcp-pca", g: "cloud", s: "GCP PCA", n: "Google Cloud Professional Cloud Architect", link: "" },
  { id: "docker-dca", g: "cloud", s: "Docker DCA", n: "Docker Certified Associate", link: "" },
  { id: "terraform-associate", g: "cloud", s: "Terraform", n: "HashiCorp Certified: Terraform Associate", link: "" },

  { id: "splunk-partnerverse-manage", g: "splunk", s: "Manage", n: "Splunk Partnerverse: Manage, Associate", link: "" },
  { id: "splunk-partnerverse-build", g: "splunk", s: "Build", n: "Splunk Partnerverse: Build, Premier", link: "" },
  { id: "splunk-partnerverse-sell", g: "splunk", s: "Sell", n: "Splunk Partnerverse: Sell, Associate", link: "" },
  { id: "splunk-cloud-migration", g: "splunk", s: "Cloud Migration", n: "Splunk Partnerverse: Cloud Migration Co-Delivery", link: "" },
  { id: "splunk-sales-rep-1", g: "splunk", s: "Sales Rep I", n: "Splunk Accredited Sales Rep I", link: "" },
  { id: "splunk-cloud-developer", g: "splunk", s: "Developer", n: "Splunk Accredited Cloud and Enterprise Developer", link: "" },
  { id: "splunkbase-developer", g: "splunk", s: "Splunkbase", n: "Splunkbase Developer", link: "" },
  { id: "splunk-power-user", g: "splunk", s: "Power User", n: "Splunk Core Certified Advanced Power User", link: "" },
  { id: "splunk-consultant", g: "splunk", s: "Consultant", n: "Splunk Core Certified Consultant", link: "" },
  { id: "splunk-enterprise-admin", g: "splunk", s: "Ent. Admin", n: "Splunk Enterprise Certified Admin", link: "" },
  { id: "splunk-enterprise-architect", g: "splunk", s: "Architect", n: "Splunk Enterprise Certified Architect", link: "" },
  { id: "splunk-es-admin", g: "splunk", s: "ES Admin", n: "Splunk Enterprise Security Certified Admin", link: "" },

  { id: "crowdstrike-ccfa", g: "crowdstrike", s: "CCFA", n: "CrowdStrike Certified Falcon Administrator", link: "" },
  { id: "crowdstrike-cccs", g: "crowdstrike", s: "CCCS", n: "CrowdStrike Certified Cloud Specialist", link: "" },
  { id: "crowdstrike-ccis", g: "crowdstrike", s: "CCIS", n: "CrowdStrike Certified Identity Specialist", link: "" },
  { id: "crowdstrike-ccse", g: "crowdstrike", s: "CCSE", n: "CrowdStrike Certified SIEM Engineer", link: "" },

  { id: "cribl-edge-admin", g: "cribl", s: "Edge Admin", n: "Cribl Certified Edge Admin", link: "" },
  { id: "cribl-services-consultant", g: "cribl", s: "Consultant", n: "Cribl Certified Services Consultant", link: "" },
  { id: "cribl-stream-admin", g: "cribl", s: "Stream Admin", n: "Cribl Certified Stream Admin", link: "" },
];

/* Drive links become an in-page preview. Other links just open in a new tab. */
function embed(link) {
  if (!link) return null;
  const m = link.match(/\/file\/d\/([\w-]+)/) || link.match(/[?&]id=([\w-]+)/);
  return m ? "https://drive.google.com/file/d/" + m[1] + "/preview" : null;
}

/* Badge picture: tries png, webp, jpg, svg, then falls back to a styled tile */
const EXT = [".png", ".webp", ".jpg", ".svg"];
function Badge({ id, base, label, g }) {
  const [n, setN] = useState(0);
  const c = G[g] || { a: "#3b82f6", b: "#4f46e5" };
  if (n >= EXT.length)
    return <span className="ct-fb" style={{ "--a": c.a, "--b": c.b }}><b>{label}</b></span>;
  return <img src={(base || "/certs/" + id) + EXT[n]} alt="" loading="lazy" onError={() => setN(n + 1)} />;
}

const reduced = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* count-up number that starts when it scrolls into view */
function Count({ to, suffix = "" }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || !("IntersectionObserver" in window)) { setV(to); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1300);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v}{suffix}</b>;
}

/* elements with data-rv fade up when they scroll into view */
function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll(".ct [data-rv]:not(.in)");
    if (reduced() || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [dep]);
}

/* mouse-follow tilt and spotlight for the featured cards */
const tiltMove = (e) => {
  if (reduced() || window.matchMedia("(hover: none)").matches) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", x * 100 + "%");
  el.style.setProperty("--my", y * 100 + "%");
  el.style.setProperty("--ry", (x - 0.5) * 10 + "deg");
  el.style.setProperty("--rx", (0.5 - y) * 8 + "deg");
};
const tiltOut = (e) => {
  const el = e.currentTarget;
  ["--mx", "--my", "--rx", "--ry"].forEach((p) => el.style.removeProperty(p));
};

const ORBIT = ["AWS", "Azure", "Google Cloud", "Splunk", "CrowdStrike", "Cribl", "Docker", "Terraform"];

function Modal({ item, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current && closeRef.current.focus();
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [onClose]);
  const src = embed(item.link);
  return (
    <div className="ct-ov" onClick={onClose}>
      <div className="ct-md" role="dialog" aria-modal="true" aria-label={item.name || item.n} onClick={(e) => e.stopPropagation()}>
        <div className="ct-mh">
          <div><small>Credential</small><h3>{item.name || item.n}</h3></div>
          <button ref={closeRef} type="button" className="ct-x" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        {item.link ? (
          <>
            {src && <iframe className="ct-frame" src={src} title={item.name || item.n} allow="autoplay" />}
            {!src && <p className="ct-mp">This certificate opens in a new tab.</p>}
            <div className="ct-mf">
              <a className="ct-b main" href={item.link} target="_blank" rel="noopener noreferrer">Open in Google Drive ↗</a>
              <button type="button" className="ct-b" onClick={onClose}>Close</button>
            </div>
          </>
        ) : (
          <>
            <p className="ct-mp">The certificate document for this credential is available on request. Tell us what your team needs and we will share it.</p>
            <div className="ct-mf">
              <a className="ct-b main" href="/#contact" onClick={onClose}>Request the document</a>
              <button type="button" className="ct-b" onClick={onClose}>Close</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function Certifications() {
  const [f, setF] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const list = CERTS.filter((c) => (f === "all" || c.g === f) && c.n.toLowerCase().includes(q.trim().toLowerCase()));
  useReveal(f + "|" + q);
  const strip = [...CERTS, ...CERTS];

  return (
    <main className="ct">
      <section className="ct-hero">
        <div className="ct-w ct-hgrid">
          <div className="ct-htx">
            <span className="ct-eyebrow">Trust and compliance</span>
            <h1>Certified, audited and <em>verifiable</em></h1>
            <p>We back our promises with independent audits and vendor credentials. Click any certificate to see the real document.</p>
            <div className="ct-stats">
              <div><Count to={FEATURED.length} /><span>Compliance attestations</span></div>
              <div><Count to={CERTS.length} /><span>Technical credentials</span></div>
              <div><Count to={Object.keys(G).length} /><span>Vendor ecosystems</span></div>
            </div>
          </div>
          <div className="ct-orb" aria-hidden="true">
            <i className="r1" /><i className="r2" /><i className="r3" />
            <div className="ct-orbit">
              {ORBIT.map((n, k) => (
                <span key={n} className="ct-oc" style={{ "--a": k * 45 + "deg" }}><em>{n}</em></span>
              ))}
            </div>
            <div className="ct-core">
              <svg viewBox="0 0 24 24"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
              <small>Verified</small>
            </div>
          </div>
        </div>
        <div className="ct-strip" aria-label="Credentials">
          <div className="ct-track">
            {strip.map((c, i) => (
              <button key={c.id + i} type="button" className="ct-si" tabIndex={i < CERTS.length ? 0 : -1} aria-hidden={i >= CERTS.length ? "true" : undefined} onClick={() => setSel(c)}>
                <Badge id={c.id} label={c.s} g={c.g} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="ct-w ct-feat">
        {FEATURED.map((c) => (
          <article key={c.id} className="ct-fc" data-rv style={{ "--c": c.color, "--t": c.tint }} onMouseMove={tiltMove} onMouseLeave={tiltOut}>
            <div className="ct-fimg">
              <span className="ct-ring" aria-hidden="true" />
              <Badge id={c.id} base={c.img} label={c.name} g="cloud" />
            </div>
            <div className="ct-ftx">
              <span className="ct-pill"><i />Verified</span>
              <h2>{c.name}</h2>
              <h4>{c.sub}</h4>
              <p>{c.text}</p>
              <ul>{c.points.map((p) => <li key={p}><i><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></i>{p}</li>)}</ul>
              {(c.issuer || c.valid) && (
                <dl>
                  {c.issuer && <div><dt>Issued by</dt><dd>{c.issuer}</dd></div>}
                  {c.valid && <div><dt>Valid until</dt><dd>{c.valid}</dd></div>}
                </dl>
              )}
              <button type="button" className="ct-b main" onClick={() => setSel(c)}>View certificate <span>↗</span></button>
            </div>
          </article>
        ))}
      </section>

      <section className="ct-w ct-wallw">
        <div className="ct-wall">
          <div className="ct-wh">
            <span className="ct-eyebrow light">Technical credentials</span>
            <h2>Earned by our engineers</h2>
            <p>The vendor certifications behind the platforms we run for you. Select a badge to open its certificate.</p>
          </div>
          <div className="ct-tools">
            <div className="ct-chips" role="tablist">
              <button type="button" className={f === "all" ? "on" : ""} onClick={() => setF("all")}>All <small>{CERTS.length}</small></button>
              {Object.entries(G).map(([k, v]) => (
                <button key={k} type="button" className={f === k ? "on" : ""} onClick={() => setF(k)}>
                  {v.label} <small>{CERTS.filter((c) => c.g === k).length}</small>
                </button>
              ))}
            </div>
            <label className="ct-search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search credentials" aria-label="Search credentials" />
            </label>
          </div>
          <div className="ct-grid">
            {list.map((c, i) => (
              <button key={c.id} type="button" className="ct-tile" data-rv style={{ "--i": i % 10 }} onClick={() => setSel(c)} aria-label={"View " + c.n}>
                <span className="ct-ti"><Badge id={c.id} label={c.s} g={c.g} /></span>
                <em>{c.n}</em>
                <i>{c.link ? "View certificate ↗" : "On request"}</i>
              </button>
            ))}
          </div>
          {list.length === 0 && <p className="ct-none">No credentials match your search.</p>}
        </div>
      </section>

      <section className="ct-w ct-how">
        <div className="ct-hd"><span className="ct-eyebrow">Verification</span><h2>How you can check us</h2></div>
        <ol>
          <li data-rv style={{ "--i": 0 }}><u>1</u><h3>Open the certificate</h3><p>Click any badge to see the original document, hosted in our secure Drive.</p></li>
          <li data-rv style={{ "--i": 1 }}><u>2</u><h3>Confirm with the issuer</h3><p>Match the credential details with the issuing body or vendor.</p></li>
          <li data-rv style={{ "--i": 2 }}><u>3</u><h3>Ask for more</h3><p>Need audit reports for a vendor review? We will share them on request.</p></li>
        </ol>
        <div className="ct-cta" data-rv>
          <div><h3>Running a vendor security review?</h3><p>We can supply our compliance documents and answer your questionnaire.</p></div>
          <Link to="/book" className="ct-b light">Talk to us</Link>
        </div>
      </section>

      {sel && <Modal item={sel} onClose={() => setSel(null)} />}
    </main>
  );
}
export default Certifications;