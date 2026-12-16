import { useEffect, useRef, useState } from "react";

const NODES = [
  [60, 80], [170, 40], [290, 95], [380, 45], [90, 190], [210, 160],
  [330, 200], [430, 150], [40, 300], [150, 280], [270, 320], [400, 290],
];
const LINKS = [[0,1],[1,2],[2,3],[0,4],[1,5],[2,5],[3,7],[4,5],[5,6],[6,7],[4,8],[5,9],[6,10],[7,11],[8,9],[9,10],[10,11]];

export default function Intro() {
  const [show, setShow] = useState(() => {
    try {
      const seen = sessionStorage.getItem("tv-intro") === "1";
      const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      return !seen && !reduce;
    } catch { return true; }
  });
  const [leave, setLeave] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setLeave(true);
    try { sessionStorage.setItem("tv-intro", "1"); } catch {}
    setTimeout(() => { setShow(false); document.body.style.overflow = ""; }, 1100);
  };

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(finish, 2800);
    return () => { clearTimeout(t); document.body.style.overflow = ""; };
  }, []); // eslint-disable-line

  if (!show) return null;

  return (
    <div className={"ix" + (leave ? " leave" : "")} role="status" aria-label="Loading TruvicTech">
      <div className="ix-panel top" />
      <div className="ix-panel bot" />

      <svg className="ix-net" viewBox="0 0 470 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {LINKS.map(([a, b], i) => (
          <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]}
            pathLength="1" style={{ animationDelay: `${0.15 + i * 0.07}s` }} />
        ))}
        {NODES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.6" style={{ animationDelay: `${0.1 + i * 0.09}s` }} />
        ))}
      </svg>

      <div className="ix-body">
        <img src="/logo.svg" alt="TruvicTech" className="ix-logo" />
        <div className="ix-line"><span /></div>
        <p className="ix-tag">Cloud · Security · Reliability</p>
      </div>

      <button className="ix-skip" onClick={finish}>Skip</button>
    </div>
  );
}