import { useState } from "react";

const STEPS = [
  ["Discovery & Assessment", "We begin by learning how your business runs, from applications and infrastructure to teams and workflows. A thorough assessment shows where the risks, gaps and quick wins are."],
  ["Tailored Strategy", "Every company is different. We turn what we learn into a clear roadmap with priorities, timelines and owners, built around your goals and budget."],
  ["Secure Architecture", "We design cloud environments with security built in from day one, covering access control, network protection, encryption and resilient infrastructure."],
  ["Smooth Onboarding", "Our engineers connect to your existing tools and processes with minimal disruption, so your teams keep working while we get everything in place."],
  ["24/7 Monitoring & Response", "Our MSSP and SOC analysts watch your environment around the clock, investigate alerts and contain threats before they become business problems."],
  ["Continuous Optimization", "Through DevOps and SRE practices we keep improving performance, cost and reliability as your applications and traffic grow."],
  ["Transparent Reporting", "You get clear dashboards and regular reviews that show what we found, what we fixed and the impact on your business."],
  ["Long-Term Partnership", "We work as an extension of your team, planning ahead with you and adapting as your technology and your threats change."],
];

export default function HowWeWork() {
  const [open, setOpen] = useState(0);
  const cur = Math.max(open, 0);

  return (
    <section id="approach" className="alt how">
      <div className="wrap how-grid">
        <div>
          <span className="tag">Precision in process, confidence in cloud</span>
          <h2 className="how-h">How We Work at TruvicTech</h2>
          <div className="bar" />
          <p className="how-p">
            At TruvicTech, our approach to cloud and security is strategic yet simple. We make
            operations seamless, transparent and effective. Here is how we look after your business, step by step.
          </p>

          <div className="acc">
            {STEPS.map(([title, text], i) => {
              const isOpen = open === i;
              return (
                <div key={title} className={"acc-item" + (isOpen ? " open" : "")}>
                  <button className="acc-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="dot" />
                    <span className="acc-t">{title}</span>
                    <svg className="chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                  </button>
                  <div className="acc-body"><div><p>{text}</p></div></div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="how-vis">
          <div className="vis-top">
            <small>Step {String(cur + 1).padStart(2, "0")} of {String(STEPS.length).padStart(2, "0")}</small>
            <b>{STEPS[cur][0]}</b>
          </div>
          <svg viewBox="0 0 300 300" className="vis-svg" aria-hidden="true">
            <defs>
              <linearGradient id="sh" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#22d3ee" /><stop offset=".5" stopColor="#3b82f6" /><stop offset="1" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle cx="150" cy="150" r="140" fill="none" stroke="rgba(255,255,255,.10)" />
            <circle cx="150" cy="150" r="112" fill="none" stroke="rgba(255,255,255,.14)" strokeDasharray="4 6" />
            <circle cx="150" cy="150" r="86" fill="rgba(255,255,255,.05)" />
            <path d="M150 70L220 96V150C220 196 190 226 150 242C110 226 80 196 80 150V96Z" fill="url(#sh)" />
            <path d="M120 152l22 22 40-46" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="150" cy="10" r="6" fill="#22d3ee" /><circle cx="272" cy="106" r="6" fill="#f472b6" />
            <circle cx="40" cy="214" r="6" fill="#a78bfa" /><circle cx="248" cy="240" r="5" fill="#fbbf24" />
          </svg>
          <div className="chip c1"><i style={{ background: "#10b981" }} />Threat blocked</div>
          <div className="chip c2"><i style={{ background: "#38bdf8" }} />Backups verified</div>
          <div className="chip c3"><i style={{ background: "#f472b6" }} />Deploy successful</div>
        </aside>
      </div>
    </section>
  );
}