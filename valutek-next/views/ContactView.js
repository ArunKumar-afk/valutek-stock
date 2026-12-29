"use client";
import PageScripts from '../components/PageScripts';
import { openDemoPrevent } from '../components/demo';
import { Nav, Footer, DemoModal } from '../components/Chrome';

const SCRIPTS = ["/js/send.js", "/js/site.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js", "/js/smooth.js"];

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

const plane = (
  <svg viewBox="0 0 24 24" {...stroke}><path d="M22 2 11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" /></svg>
);

function Field({ k, id, label, type = "text", auto, optional, required }) {
  return (
    <div className="field" data-field={k}>
      <input suppressHydrationWarning id={id} name={k} type={type} className="field-input" placeholder=" " autoComplete={auto} required={required} />
      <label htmlFor={id}>{label}{optional ? <> <em>(optional)</em></> : " *"}</label>
      <span className="field-state" aria-hidden="true"></span>
      <p className="field-msg" role="alert"></p>
    </div>
  );
}

export default function ContactView() {
  return (
    <>
      <Nav active="/contact" solid />
      <section className="contact-main">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Contact</span>
            <h1 className="section-title ct-title">Let&apos;s look at your workflow</h1>
            <p className="section-subtitle">Tell us where your files slow down and we will show you how ValuCore360 fits.</p>
          </div>
          <div className="ct-grid">
            <div className="ct-form-card">
              <h3>Send us a message</h3>
              <p className="ct-form-sub">A few quick questions so we can point you to the right person.</p>
              <form className="demo-form" noValidate>
                <Field k="name" id="cf-name" label="Full name" auto="name" required />
                <Field k="email" id="cf-email" label="Email" type="email" auto="email" required />
                <Field k="phone" id="cf-phone" label="Contact number" type="tel" auto="tel" optional />
                <Field k="org" id="cf-org" label="Organization" auto="organization" optional />
                <button type="submit" className="send-pill">
                  <span className="send-label">Submit Request</span>
                  <span className="send-fly">{plane}</span>
                  <span className="send-btn">
                    <i className="ic-plane">{plane}</i>
                    <i className="ic-tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></i>
                  </span>
                </button>
                <p className="form-note">We reply within one business day. No spam, ever.</p>
              </form>
            </div>
            <aside className="ct-info">
              <h3>Other ways to explore</h3>
              <p className="ct-form-sub">Prefer a different route? Pick whichever suits you.</p>
              <div className="ct-cards">
                <a className="ct-card" href="#" onClick={openDemoPrevent}>
                  <span className="ct-ic"><svg viewBox="0 0 24 24" {...stroke}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg></span>
                  <span className="ct-tx"><b>Request a demo</b><small>See ValuCore360 on your own workflow</small></span>
                  <i className="ct-go">→</i>
                </a>
                <a className="ct-card" href="/product">
                  <span className="ct-ic"><svg viewBox="0 0 24 24" {...stroke}><path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg></span>
                  <span className="ct-tx"><b>ValuCore360</b><small>Workflows, AI agents and what is coming next</small></span>
                  <i className="ct-go">→</i>
                </a>
                <a className="ct-card" href="/security">
                  <span className="ct-ic"><svg viewBox="0 0 24 24" {...stroke}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></span>
                  <span className="ct-tx"><b>Security &amp; Compliance</b><small>How your data and APIs stay protected</small></span>
                  <i className="ct-go">→</i>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
