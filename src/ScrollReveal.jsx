import { useEffect, useRef } from "react";

/* [selector, animation, delay step in seconds, max stagger steps]
   Animations: up, down, left, right, zoom, pop, flip, blur, grow */
const RULES = [
  // Home: hero
  [".hero .wrap > div:first-child > *", "up", 0.12, 6],
  [".hero .wrap > :last-child", "right", 0, 1],
  [".tech .wrap > *", "blur", 0.07, 8],
  // Section headings
  [".head", "up", 0, 1],
  // Services
  [".card", "flip", 0.1, 3],
  // How we work
  [".how-h", "up", 0, 1],
  [".bar", "grow", 0, 1],
  [".how-p", "up", 0, 1],
  [".acc-item", "left", 0.08, 8],
  [".how-vis", "right", 0, 1],
  // Why choose us
  [".wy", "pop", 0.12, 4],
  [".wy-cta", "up", 0, 1],
  // Contact
  [".contact > div:first-child", "left", 0, 1],
  [".ci", "left", 0.1, 3],
  [".contact > form", "right", 0, 1],
  // Careers
  [".pg-hero .wrap > *", "up", 0.1, 6],
  [".perk", "zoom", 0.08, 3],
  [".job", "left", 0.07, 4],
  [".fs", "down", 0.1, 4],
  [".filters", "blur", 0, 1],
  // Certifications
  [".cf", "zoom", 0.14, 2],
  [".ct-pt", "up", 0.1, 3],
  [".cc", "pop", 0.07, 4],
  [".ct-band", "zoom", 0, 1],
  // Footer
  [".fg > div", "up", 0.1, 4],
];

export default function ScrollReveal() {
  const bar = useRef(null);

  useEffect(() => {
    // scroll progress bar (works even with reduced motion)
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io, mo, timer;

    const cleanup = el => {
      el.classList.remove("rv", "in", "rv-up", "rv-down", "rv-left", "rv-right", "rv-zoom", "rv-pop", "rv-flip", "rv-blur", "rv-grow");
      el.style.removeProperty("--d");
    };

    const prepare = root => {
      RULES.forEach(([sel, type, step, max]) => {
        const list = Array.from(root.querySelectorAll(sel)).filter(el => !el.hasAttribute("data-rv"));
        const count = {};
        list.forEach(el => {
          el.setAttribute("data-rv", "1");
          const p = el.parentElement;
          count[sel] = count[sel] || new Map();
          const idx = count[sel].get(p) || 0;
          count[sel].set(p, idx + 1);
          el.classList.add("rv", "rv-" + type);
          el.style.setProperty("--d", (step * (idx % max)).toFixed(2) + "s");
          el.addEventListener("animationend", function done(e) {
            if (e.target !== el) return;
            el.removeEventListener("animationend", done);
            cleanup(el);
          });
          io.observe(el);
        });
      });
    };

    const start = () => {
      io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

      const root = document.getElementById("root") || document.body;
      prepare(root);
      mo = new MutationObserver(() => prepare(root));
      mo.observe(root, { childList: true, subtree: true });
    };

    if (!reduce) {
      // wait for the intro curtain to finish before revealing the page
      let waited = 0;
      const check = () => {
        if (document.querySelector(".ix") && waited < 8000) { waited += 150; timer = setTimeout(check, 150); }
        else start();
      };
      check();
    }

    return () => {
      clearTimeout(timer);
      io && io.disconnect();
      mo && mo.disconnect();
      // reset everything so a re-run (React StrictMode) starts clean
      document.querySelectorAll("[data-rv]").forEach(el => { cleanup(el); el.removeAttribute("data-rv"); });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}