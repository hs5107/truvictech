import { useEffect, useRef } from "react";

const SITE_KEY = "6Lcq2E4uAAAAABNQ33E8k8EmZrHuILUccgCXgbCy";

function loadScript() {
  if (window.grecaptcha?.render) return Promise.resolve();
  if (!window.rcPromise) window.rcPromise = new Promise((ok, fail) => {
    window.rcReady = ok;
    const s = document.createElement("script");
    s.src = "https://www.google.com/recaptcha/api.js?onload=rcReady&render=explicit";
    s.async = true;
    s.onerror = () => { window.rcPromise = null; s.remove(); fail(); };
    document.head.appendChild(s);
  });
  return window.rcPromise;
}

export default function Captcha({ onChange }) {
  const box = useRef(null);
  const send = useRef(onChange);
  send.current = onChange;

  useEffect(() => {
    let gone = false;
    const el = document.createElement("div");
    box.current.appendChild(el);
    loadScript().then(() => {
      if (gone) return;
      window.grecaptcha.render(el, {
        sitekey: SITE_KEY,
        size: window.innerWidth < 420 ? "compact" : "normal",
        callback: t => send.current(t),
        "expired-callback": () => send.current(""),
        "error-callback": () => send.current(""),
      });
    }).catch(() => {});
    return () => { gone = true; el.remove(); };
  }, []);

  return <div ref={box} style={{ marginBottom: 14 }} />;
}