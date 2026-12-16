const ICONS = {
  wallet: <><path d="M3 7h15a3 3 0 013 3v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" /><path d="M3 7l12-4v4" /><circle cx="16.5" cy="14" r="1.4" /></>,
  award: <><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /><path d="M9.5 9l2 2 3-3.5" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 17.5l9 5 9-5" /></>,
  chart: <><rect x="4" y="12" width="4" height="8" rx="1" /><rect x="10" y="7" width="4" height="13" rx="1" /><rect x="16" y="3" width="4" height="17" rx="1" /></>,
};

const ITEMS = [
  { icon: "wallet", title: "Predictable Pricing", tag: "Clear costs", a: "#5b21b6", b: "#8b5cf6",
    text: "Straightforward plans built around what you actually need. No surprise bills, so you can budget your cloud and security spend with confidence." },
  { icon: "award", title: "Certified Experts", tag: "Proven skills", a: "#1d4ed8", b: "#38bdf8",
    text: "Cloud, security and reliability engineers with industry certifications and hands-on experience in real production environments." },
  { icon: "layers", title: "Built to Scale", tag: "Grows with you", a: "#0f766e", b: "#2dd4bf",
    text: "From your first workloads to multi-cloud, our platforms and processes grow alongside your business without costly rebuilds." },
  { icon: "chart", title: "Higher Productivity", tag: "Fewer fire drills", a: "#db2777", b: "#f97316",
    text: "Less firefighting and faster releases. We keep systems running smoothly so your team can focus on what moves the business." },
];

export default function WhyChoose() {
  return (
    <section id="why" className="wy-sec">
      <div className="wrap">
        <div className="head c">
          <span className="tag">Why choose us</span>
          <h2>Why businesses choose TruvicTech</h2>
          <p>Four reasons growing companies trust us with their cloud, security and reliability.</p>
        </div>

        <div className="wy-grid">
          {ITEMS.map((it, i) => (
            <article className="wy" key={it.title} style={{ "--a": it.a, "--b": it.b }}>
              <span className="wy-num">0{i + 1}</span>
              <div className="wy-ic"><svg viewBox="0 0 24 24">{ICONS[it.icon]}</svg></div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <span className="wy-tag">{it.tag}</span>
            </article>
          ))}
        </div>

        <div className="wy-cta">
          <div>
            <b>Ready to see the TruvicTech difference?</b>
            <span>Tell us about your environment and we will suggest the right services.</span>
          </div>
          <a href="/#contact" className="btn p">Talk to an expert →</a>
        </div>
      </div>
    </section>
  );
}