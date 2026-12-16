/* ================================================================
   PASTE YOUR BOOKING LINK HERE (from Cal.com or Calendly), e.g.
   https://cal.com/truvictech/30min
   ================================================================ */
const BOOKING_URL = "https://cal.com/truvivtech/free-consultation";

const ready = /^https?:\/\//.test(BOOKING_URL);
const embedUrl = (() => {
  if (!ready) return "";
  const join = BOOKING_URL.includes("?") ? "&" : "?";
  if (BOOKING_URL.includes("calendly.com")) return BOOKING_URL + join + "hide_gdpr_banner=1&primary_color=2563eb";
  return BOOKING_URL + join + "embed=true&layout=month_view";
})();

const STEPS = [
  ["Pick a time", "Choose a date and time that suits you from our live calendar."],
  ["Get your confirmation", "You receive an instant email with the meeting link and a calendar invite."],
  ["Meet our experts", "Join the video call and talk through your cloud and security goals."],
];

const TOPICS = [
  "Managed IT and cloud operations (MSP)",
  "Security monitoring and response (MSSP and SOC)",
  "DevOps automation and CI/CD",
  "Observability and reliability (SRE)",
  "Compliance and certification questions",
];

export default function BookMeeting() {
  return (
    <>
      <header className="pg-hero"><div className="wrap">
        <span className="eyebrow"><b />Free consultation</span>
        <h1>Book a meeting with <em>our experts</em></h1>
        <p className="lead">Choose a time that works for you. You will get an instant confirmation with a video-call link, and a reminder before we meet.</p>
      </div></header>

      <section style={{ paddingTop: 40 }}><div className="wrap">
        <div className="bk-steps">
          {STEPS.map(([t, d], i) => (
            <div className="bk-step" key={t}><b>0{i + 1}</b><div><h4>{t}</h4><p>{d}</p></div></div>
          ))}
        </div>
      </div></section>

      <section className="alt" id="schedule"><div className="wrap bk-grid">
        <aside className="bk-side">
          <span className="tag">What we can cover</span>
          <h2>Let's plan your cloud journey together</h2>
          <p>Share your challenges and goals with our team. We will walk you through the right services and a clear plan to get started.</p>
          <ul>{TOPICS.map(t => <li key={t}>{t}</li>)}</ul>
          <div className="bk-note">
            <b>Video call</b>
            <span>Held on Google Meet or Zoom. The link arrives in your confirmation email.</span>
          </div>
        </aside>

        <div className="bk-cal">
          {ready ? (
            <>
              <iframe title="Book a meeting with TruvicTech" src={embedUrl} loading="lazy" />
              <a className="bk-alt" href={BOOKING_URL} target="_blank" rel="noreferrer">Calendar not loading? Open the booking page in a new tab →</a>
            </>
          ) : (
            <div className="bk-empty">
              <div className="bk-ic"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg></div>
              <h3>Booking calendar goes here</h3>
              <p>Open <code>src/BookMeeting.jsx</code> and replace <code>PASTE_YOUR_BOOKING_LINK_HERE</code> with your Cal.com or Calendly link.</p>
            </div>
          )}
        </div>
      </div></section>
    </>
  );
}