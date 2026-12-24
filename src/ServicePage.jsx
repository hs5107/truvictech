import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { SERVICES } from "./servicesData";

const ICONS = {
  desk: "M4 14v-2a8 8 0 0116 0v2M4 14h3v5H4zM17 14h3v5h-3zM17 19c0 1.5-2 2-5 2",
  pulse: "M3 12h4l3-8 4 16 3-8h4",
  patch: "M12 3v12m0 0l-4-4m4 4l4-4M5 21h14",
  backup: "M12 3a9 9 0 109 9M12 7v5l3 2M21 3v5h-5",
  cloud: "M7 18a4 4 0 01-.5-7.97A6 6 0 0118 9.5 4.5 4.5 0 0117.5 18H7z",
  cost: "M12 3v18M16 7.5C16 6 14.2 5 12 5S8 6 8 7.5 9.8 10 12 10.5s4 1 4 2.5-1.8 2.5-4 2.5-4-1-4-2.5",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  net: "M12 4v4M5 20v-4h14v4M12 8v8M3 4h6v4H3zM15 4h6v4h-6z",
  plan: "M5 4h14v16H5zM9 9h6M9 13h6M9 17h3",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3M12 15v2",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5",
  alert: "M12 3l10 18H2L12 3zM12 10v5M12 18h.01",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  bug: "M9 9h6v8a3 3 0 01-6 0V9zM12 5v4M5 11h4M15 11h4M5 17h4M15 17h4M9 6l-2-2M15 6l2-2",
  branch: "M6 3v12M18 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM18 9c0 6-12 3-12 6",
  box: "M12 2l9 5v10l-9 5-9-5V7l9-5zM3 7l9 5 9-5M12 12v10",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  rocket: "M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c4 0 6 2 6 6-3 3-5 5-9 7l-4-4c2-4 4-6 7-9zM15 9h.01",
  sliders: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4",
  flask: "M9 3h6M10 3v6L4 19a2 2 0 002 2h12a2 2 0 002-2l-6-10V3M7 15h10",
  layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  logs: "M4 6h16M4 12h16M4 18h10",
  bell: "M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 004 0",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  target: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8zM12 11a1 1 0 100 2 1 1 0 000-2",
};
const Ic = ({ k }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[k] || ICONS.cloud} /></svg>
);

const STATUS = { passed: "resolved", running: "inprogress", queued: "new", healthy: "resolved", firing: "new", ok: "resolved", watching: "inprogress", warning: "new", info: "inprogress" };
const mono = (n) => {
  const w = n.split(" ");
  return w.length > 1 ? (w[0][0] + w[1][0]).toUpperCase() : n.length <= 3 ? n.toUpperCase() : n.slice(0, 2).toUpperCase();
};


const DEFAULT_STEPS = [
  ["Assess", "We review your current setup and agree what you need."],
  ["Deploy", "We install, configure and connect it to your environment."],
  ["Manage", "We run it day to day, review it monthly and report back."],
];


/* Logo badges: use the product logo if the file exists, otherwise fall back to initials */
function Orb({ p }) {
  const [bad, setBad] = useState(false);
  const ok = p.logo && !bad;
  return (
    <div className={"px-orb" + (ok ? " has-logo" : "")}>
      {ok ? <img src={p.logo} alt="" onError={() => setBad(true)} /> : <span>{mono(p.name)}</span>}
    </div>
  );
}
function TabMark({ p }) {
  const [bad, setBad] = useState(false);
  const ok = p.logo && !bad;
  return (
    <i className={ok ? "has-logo" : undefined}>
      {ok ? <img src={p.logo} alt="" onError={() => setBad(true)} /> : mono(p.name)}
    </i>
  );
}

/* Product stage: tabs auto-advance; each product shows a before/after comparison */
function Products({ items }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const reduce = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), 9000);
    return () => clearTimeout(t);
  }, [i, paused, tick, reduce, items.length]);

  const pick = (n) => { setI(n); setTick((t) => t + 1); };
  const hold = () => setPaused(true);
  const free = () => { setPaused(false); setTick((t) => t + 1); };

  const p = items[i];
  const steps = p.steps || DEFAULT_STEPS;
  const bef = p.before || [];

  return (
    <div className="px" onMouseEnter={hold} onMouseLeave={free} onFocus={hold} onBlur={free}>
      <div className="px-tabs" role="tablist">
        {items.map((x, n) => (
          <button key={x.name} role="tab" aria-selected={n === i} className={"px-tab" + (n === i ? " on" : "")} onClick={() => pick(n)}>
            <TabMark p={x} />{x.name}
            {n === i && !reduce && <u key={tick + "-" + i} className="px-bar" style={{ animationPlayState: paused ? "paused" : "running" }} />}
          </button>
        ))}
      </div>

      <div className="px-panel" key={p.name} role="tabpanel">
        <div className="px-top">
          <Orb p={p} />
          <div className="px-id">
            <div className="px-pills">
              <span>{p.cat}</span>
              {p.own && <span className="own">TruvicTech product</span>}
            </div>
            <h3>{p.name}</h3>
            <p>{p.what}</p>
          </div>
          <Link to="/book" className="px-ask">Ask about {p.name} →</Link>
        </div>

        <div className="px-cmp">
          <div className="px-cmph"><span>Without it</span><span /><span>With {p.name}</span></div>
          {p.benefits.map((b, n) => (
            <div className="px-row" key={b}>
              <div className="px-bad"><em>✕</em>{bef[n] || "Handled ad hoc"}</div>
              <div className="px-arrow">→</div>
              <div className="px-good"><em>✓</em>{b}</div>
            </div>
          ))}
        </div>

        <div className="px-bottom">
          <div className="px-why"><b>Why we provide it</b><p>{p.why}</p></div>
          <div className="px-use"><b>Used for</b><div>{p.usedFor.map((u) => <span key={u}>{u}</span>)}</div></div>
        </div>

        <div className="px-how">
          <b>How you get it</b>
          <ol>
            {steps.map(([t, d], n) => (
              <li key={t}><span>{n + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* tiny decorative visuals shown inside the bento tiles */
function Viz({ k, items }) {
  if (k === "tickets") {
    const rows = items || [["Password reset", "Resolved"], ["New laptop setup", "In progress"], ["VPN access request", "New"]];
    return (
      <div className="sp-viz sp-v-tickets">
        {rows.map(([a, b]) => <i key={a}><b />{a}<em>{b}</em></i>)}
      </div>
    );
  }
  if (k === "spark")
    return (
      <svg className="sp-viz sp-v-spark" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
        <path d="M0 40 L20 34 L40 38 L60 22 L80 28 L100 14 L120 26 L140 18 L160 30 L180 12 L200 20 L200 60 L0 60Z" fill="url(#sg)" />
        <path d="M0 40 L20 34 L40 38 L60 22 L80 28 L100 14 L120 26 L140 18 L160 30 L180 12 L200 20" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  if (k === "bars")
    return (
      <div className="sp-viz sp-v-bars" aria-hidden="true">
        {[70, 82, 64, 90, 56, 40, 34].map((h, i) => <span key={i} style={{ height: h + "%" }} />)}
      </div>
    );
  if (k === "flow")
    return (
      <div className="sp-viz sp-v-flow" aria-hidden="true">
        {(items || []).map((x, n) => <span key={x}>{x}{n < items.length - 1 && <em> →</em>}</span>)}
      </div>
    );
  if (k === "snap")
    return (
      <div className="sp-viz sp-v-snap" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => <span key={n} />)}
      </div>
    );
  if (k === "chips")
    return (
      <div className="sp-viz sp-v-chips" aria-hidden="true">
        {(items || ["AWS", "Azure", "GCP"]).map((x) => <span key={x}>{x}</span>)}
      </div>
    );
  return null;
}

/* logos for the moving tools strip: name in small letters -> file in public/logos */
const TOOL_LOGOS = {
  "aws": "aws", "microsoft azure": "azure", "google cloud": "google-cloud", "microsoft 365": "microsoft-365",
  "google workspace": "google-workspace", "vmware": "vmware", "veeam": "veeam", "cisco": "cisco", "fortinet": "fortinet",
  "intune": "microsoft-intune", "microsoft defender": "microsoft-defender", "crowdstrike": "crowdstrike",
  "sentinelone": "sentinelone", "splunk": "splunk", "microsoft sentinel": "microsoft-sentinel", "palo alto": "palo-alto",
  "okta": "okta", "wiz": "wiz", "tenable": "tenable", "github": "github", "gitlab": "gitlab", "jenkins": "jenkins",
  "docker": "docker", "kubernetes": "kubernetes", "terraform": "terraform", "ansible": "ansible", "helm": "helm",
  "grafana": "grafana", "prometheus": "prometheus", "datadog": "datadog", "dynatrace": "dynatrace", "new relic": "new-relic",
  "elastic": "elastic", "opentelemetry": "opentelemetry", "loki": "loki", "jaeger": "jaeger", "pagerduty": "pagerduty",
  "aws cloudwatch": "aws-cloudwatch", "gremlin": "gremlin", "k6": "k6", "statuspage": "statuspage", "slack": "slack",
  "palo alto cortex": "cortex-xsoar", "wazuh": "wazuh", "recorded future": "recorded-future", "elastic security": "elastic",
  "mitre att&ck": "mitre-attack", "aws guardduty": "aws-guardduty",
};
function ToolLogo({ name }) {
  const [bad, setBad] = useState(false);
  const file = TOOL_LOGOS[name.toLowerCase()];
  if (!file || bad) return <i>{mono(name)}</i>;
  return <i className="lg"><img src={"/logos/" + file + ".svg"} alt="" onError={() => setBad(true)} /></i>;
}

export default function ServicePage() {
  const { slug } = useParams();
  const s = SERVICES[slug];
  if (!s) return <Navigate to="/" replace />;
  const c = s.console;

  return (
    <main className="sp" style={{ "--sp": s.color }}>
      {/* ---------- HERO ---------- */}
      <header className="pg-hero sp-hero">
        <div className="wrap sp-herogrid">
          <div>
            <Link to="/#services" className="sp-back">← All services</Link>
            <span className="tag">{s.tag}</span>
            <h1>{s.title}</h1>
            <p className="sp-lead">{s.lead}</p>
            <div className="sp-cta">
              <Link to="/book" className="btn p">Book a meeting</Link>
              <a href="/#contact" className="btn o">Talk to us</a>
            </div>
          </div>
          {c && (
            <div className="sp-console" aria-hidden="true">
              <div className="sp-con-top"><i /><i /><i /><span>{c.title}</span><em><b />Live</em></div>
              {c.rows.map(([a, b]) => (
                <div className="sp-con-row" key={a}><span>{a}</span><em className={"st-" + (STATUS[b.replace(/\s/g, "").toLowerCase()] || b.replace(/\s/g, "").toLowerCase())}>{b}</em></div>
              ))}
              {c.chips.map((x, i) => <div className={"sp-float f" + (i + 1)} key={x}><b>✓</b>{x}</div>)}
            </div>
          )}
        </div>
      </header>

      {/* ---------- BENTO SCOPE ---------- */}
      <section className="sp-sec">
        <div className="wrap">
          <div className="head">
            <span className="tag">What is included</span>
            <h2>{s.scopeTitle}</h2>
          </div>
          <div className="sp-bento">
            {s.scope.map((x, i) => (
              <article className={"sp-tile " + x.size} style={{ "--a": s.palette[i % 5][0], "--b": s.palette[i % 5][1] }} key={x.t}>
                <span className="sp-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="sp-glass"><Ic k={x.icon} /></div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
                <Viz k={x.viz} items={x.items} />
              </article>
            ))}
          </div>
          {s.extras && (
            <div className="sp-extra">
              <b>Also included</b>
              {s.extras.map((e) => <span key={e}>{e}</span>)}
            </div>
          )}
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      {s.products && (
        <section className="sp-stage">
          <div className="wrap">
            <div className="head">
              <span className="tag">Products we deliver</span>
              <h2>{s.productsTitle || "The tools behind the service"}</h2>
              <p>Pick a product to see what it does, why we use it and what changes for you.</p>
            </div>
            <Products items={s.products} />
          </div>
        </section>
      )}

      {/* ---------- TIMELINE ---------- */}
      <section className="alt sp-sec">
        <div className="wrap">
          <div className="head">
            <span className="tag">How we deliver</span>
            <h2>{s.stepsTitle}</h2>
          </div>
          <ol className="sp-time">
            {s.steps.map((x, i) => (
              <li key={x.t}>
                <span className="sp-dot">{i + 1}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- OUTCOMES (dark) ---------- */}
      <section className="sp-dark">
        <div className="wrap">
          <div className="head">
            <span className="tag">Outcomes</span>
            <h2>What you can expect</h2>
          </div>
          <div className="sp-out4">
            {s.outcomes.map((x, i) => (
              <div className="sp-o" key={x.t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHO IT IS FOR ---------- */}
      <section className="sp-sec">
        <div className="wrap">
          <div className="head">
            <span className="tag">Who it is for</span>
            <h2>Built for teams like yours</h2>
          </div>
          <ul className="sp-for3">
            {s.forWho.map((w, i) => (
              <li key={w}><span>{String(i + 1).padStart(2, "0")}</span>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- PLATFORMS MARQUEE ---------- */}
      <section className="sp-marq">
        <div className="wrap">
          <div className="head">
            <span className="tag">Platforms</span>
            <h2>Cloud-agnostic by design</h2>
            <p>We adapt to the stack you already run.</p>
          </div>
        </div>
        <div className="sp-rows">
          {[0, 1].map((r) => (
            <div className={"sp-row" + (r ? " rev" : "")} key={r}>
              <div className="sp-track">
                {[0, 1].map((d) =>
                  (r ? [...s.tools].reverse() : s.tools).map((t, i) => (
                    <div className={"sp-tool k" + ((i + r * 2) % 5)} key={d + t} aria-hidden={d ? "true" : undefined}>
                      <ToolLogo name={t} />
                      <span>{t}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="alt sp-sec">
        <div className="wrap sp-faqw">
          <div className="head">
            <span className="tag">Questions</span>
            <h2>Common questions</h2>
          </div>
          {s.faq.map((f) => (
            <details className="sp-faq" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="sp-band">
        <div className="wrap">
          <h2>{s.ctaTitle}</h2>
          <p>{s.ctaText}</p>
          <Link to="/book" className="btn p">Book a meeting</Link>
        </div>
      </section>
    </main>
  );
}