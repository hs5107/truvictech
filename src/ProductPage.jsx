import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { PRODUCTS, PRODUCT_LIST } from "./productsData";

const IC = {
  bolt: ["M13 2L4 14h7l-1 8 9-12h-7l1-8z"],
  filter: ["M3 5h18l-7 8v6l-4 2v-8L3 5z"],
  layers: ["M12 3l9 5-9 5-9-5 9-5z", "M3 13l9 5 9-5"],
  route: ["M12 4v6", "M12 10L5 18", "M12 10l7 8", "M5 18v2", "M19 18v2"],
  bell: ["M18 16v-5a6 6 0 10-12 0v5l-2 2h16l-2-2z", "M10 21h4"],
  shield: ["M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z", "M9 12l2 2 4-4"],
  search: ["M11 4a7 7 0 100 14 7 7 0 000-14z", "M20 20l-4-4"],
  code: ["M8 8l-5 4 5 4", "M16 8l5 4-5 4", "M14 5l-4 14"],
  plug: ["M9 3v5", "M15 3v5", "M6 8h12v3a6 6 0 01-12 0V8z", "M12 17v4"],
  check: ["M5 12l5 5 9-10"],
  clock: ["M12 4a8 8 0 100 16 8 8 0 000-16z", "M12 8v4l3 2"],
  chart: ["M4 20V10", "M10 20V4", "M16 20v-7", "M22 20H2"],
  file: ["M7 3h7l5 5v13H7z", "M14 3v5h5"],
  lock: ["M6 11h12v9H6z", "M8 11V8a4 4 0 018 0v3"],
  gauge: ["M4 17a8 8 0 1116 0", "M12 17l4-5"],
  swap: ["M7 7h13M16 3l4 4-4 4", "M17 17H4M8 13l-4 4 4 4"],
};
const Ic = ({ k, paths }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {(paths || IC[k] || IC.check).map((d, i) => <path key={i} d={d} />)}
  </svg>
);

/* tiny highlighter: colours the first word after each pipe */
function Code({ text }) {
  const parts = text.split(" | ");
  return (
    <pre className="pd-code">
      {parts.map((p, i) => {
        const [w, ...r] = p.split(" ");
        return (
          <div key={i}>
            {i > 0 && <span className="p">| </span>}
            <span className="k">{w}</span>
            {r.length ? " " + r.join(" ") : ""}
          </div>
        );
      })}
    </pre>
  );
}

function Visual({ v, p }) {
  const [n, setN] = useState(0);
  if (v.type === "flow")
    return (
      <div className="pd-vis pd-flow">
        <div className="pd-vbar"><i /><i /><i /><span>ingestion-pipeline · live</span></div>
        <div className="pd-fcols">
          <div className="pd-fcol"><em>Sources</em>{v.sources.map((s, i) => <span key={s} className="pd-chip" style={{ "--i": i }}>{s}</span>)}</div>
          <div className="pd-fmid" aria-hidden="true"><i /><i /><i /></div>
          <div className="pd-fcore">{v.stages.map((s, i) => <b key={s} style={{ "--i": i }}><u>{i + 1}</u>{s}</b>)}</div>
          <div className="pd-fmid" aria-hidden="true"><i /><i /><i /></div>
          <div className="pd-fcol"><em>Destinations</em>{v.dests.map((s, i) => <span key={s} className="pd-chip out" style={{ "--i": i }}>{s}</span>)}</div>
        </div>
      </div>
    );
  if (v.type === "hub")
    return (
      <div className="pd-vis pd-hub">
        <div className="pd-vbar"><i /><i /><i /><span>connector-status · {v.sources.length} sources</span></div>
        <div className="pd-tiles">
          {v.sources.map((s, i) => (
            <div key={s.n} className={"pd-tile" + (s.s === "Syncing" ? " sync" : "")} style={{ "--i": i }}>
              <span className="dot" /><b>{s.n}</b><small>{s.s}</small>
            </div>
          ))}
        </div>
        <div className="pd-merge" aria-hidden="true"><i /><i /><i /></div>
        <div className="pd-target"><Ic paths={p.icon} />{v.hub}</div>
      </div>
    );
  if (v.type === "convert") {
    const s = v.samples[n];
    return (
      <div className="pd-vis pd-conv">
        <div className="pd-vbar"><i /><i /><i /><span>query-converter</span></div>
        <div className="pd-tabs" role="tablist">
          {v.samples.map((x, i) => (
            <button key={x.title} type="button" role="tab" aria-selected={i === n} className={i === n ? "on" : ""} onClick={() => setN(i)}>{x.title}</button>
          ))}
        </div>
        <div className="pd-pane"><em>Splunk SPL</em><Code text={s.spl} /></div>
        <div className="pd-arrow" aria-hidden="true"><Ic k="swap" /></div>
        <div className="pd-pane out"><em>CrowdStrike CQL</em><Code text={s.cql} /></div>
        <small className="pd-note">{v.note}</small>
      </div>
    );
  }
  return (
    <div className="pd-vis pd-apps">
      <div className="pd-vbar"><i /><i /><i /><span>apps · installed</span></div>
      <div className="pd-appgrid">
        {v.apps.map((a, i) => (
          <div key={a.n} className="pd-app" style={{ "--i": i }}>
            <b>{a.n}</b><small>{a.d}</small>
            <div className="pd-bars">{a.bars.map((h, j) => <i key={j} style={{ height: h + "%", "--j": j }} />)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { slug } = useParams();
  const p = PRODUCTS[slug];
  const [open, setOpen] = useState(0);
  useEffect(() => { window.scrollTo(0, 0); setOpen(0); }, [slug]);
  if (!p) return <Navigate to="/" replace />;

  const others = PRODUCT_LIST.filter((x) => x.slug !== p.slug);
  const style = { "--pc": p.color, "--pt": p.tint, "--pa": p.palette[0], "--pb": p.palette[1] };

  return (
    <main className="pd" style={style}>
      <section className="pd-hero">
        <div className="pd-w pd-hgrid">
          <div className="pd-htext">
            <div className="pd-crumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link><span>/</span><span>Products</span><span>/</span><b>{p.name}</b>
            </div>
            <span className="pd-tag"><i />TruvicTech product · {p.tag}</span>
            <h1>{p.name}</h1>
            <p className="pd-lead">{p.lead}</p>
            <ul className="pd-pts">
                {p.outcomes.slice(0, 3).map((o) => <li key={o.k}><i><Ic k="check" /></i>{o.k}</li>)}
            </ul>
            <div className="pd-btns">
                <Link to="/book" className="pd-btn main">Book a demo<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                <a href="/#contact" className="pd-btn ghost">Talk to our team</a>
            </div>
            <dl className="pd-facts">
                {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            </div>
          <Visual v={p.visual} p={p} />
        </div>
      </section>

      <section className="pd-sec">
        <div className="pd-w pd-two">
          <div className="pd-card pd-prob">
            <span className="pd-eyebrow">The challenge</span>
            <h2>{p.problemTitle}</h2>
            <ul>{p.problem.map((x) => <li key={x}><i>!</i>{x}</li>)}</ul>
          </div>
          <div className="pd-card pd-sol">
            <span className="pd-eyebrow">What we built</span>
            <h2>{p.solutionTitle}</h2>
            <p>{p.solution}</p>
            <ul>{p.outcomes.slice(0, 2).map((o) => <li key={o.k}><i><Ic k="check" /></i><span><b>{o.k}.</b> {o.d}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="pd-sec alt">
        <div className="pd-w">
          <div className="pd-head"><span className="pd-eyebrow">Capabilities</span><h2>Everything it does</h2></div>
          <div className="pd-feats">
            {p.features.map((f, i) => (
              <article key={f.t} className="pd-feat" style={{ "--i": i }}>
                <i><Ic k={f.i} /></i>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pd-sec">
        <div className="pd-w">
          <div className="pd-head"><span className="pd-eyebrow">Delivery</span><h2>{p.stepsTitle}</h2></div>
          <ol className="pd-steps">
            {p.steps.map((s, i) => (
              <li key={s.t}><u>{i + 1}</u><h3>{s.t}</h3><p>{s.d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pd-w pd-bandw">
        <div className="pd-band">
          <div className="pd-head light"><span className="pd-eyebrow">Outcomes</span><h2>What you get</h2></div>
          <div className="pd-outs">
            {p.outcomes.map((o) => <div key={o.k}><b>{o.k}</b><p>{o.d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="pd-sec">
        <div className="pd-w">
          <div className="pd-head"><span className="pd-eyebrow">Who it is for</span><h2>Built for these teams</h2></div>
          <div className="pd-uses">
            {p.useCases.map((u) => <article key={u.t}><h3>{u.t}</h3><p>{u.d}</p></article>)}
          </div>
          <div className="pd-works">
            <span>Works with</span>
            {p.worksWith.map((w) => <em key={w}>{w}</em>)}
          </div>
        </div>
      </section>

      <section className="pd-sec alt">
        <div className="pd-w pd-faqw">
          <div className="pd-head"><span className="pd-eyebrow">FAQ</span><h2>Common questions</h2></div>
          <div className="pd-faq">
            {p.faq.map((f, i) => (
              <div key={f.q} className={"pd-q" + (open === i ? " open" : "")}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  {f.q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="a"><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pd-sec">
        <div className="pd-w">
          <div className="pd-head"><span className="pd-eyebrow">More from TruvicTech</span><h2>Explore our other products</h2></div>
          <div className="pd-more">
            {others.map((o) => (
              <Link key={o.slug} to={"/products/" + o.slug} className="pd-mc" style={{ "--pa": o.palette[0], "--pb": o.palette[1], "--pt": o.tint }}>
                <i><Ic paths={o.icon} /></i>
                <b>{o.name}</b>
                <small>{o.sub}</small>
                <span>Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pd-w pd-ctaw">
        <div className="pd-cta">
          <h2>See {p.name} in action</h2>
          <p>Book a short walkthrough and we will show it working with your own kind of data.</p>
          <div className="pd-btns">
            <Link to="/book" className="pd-btn light">Book a demo</Link>
            <a href="/#contact" className="pd-btn line">Contact us</a>
          </div>
        </div>
      </section>
    </main>
  );
}