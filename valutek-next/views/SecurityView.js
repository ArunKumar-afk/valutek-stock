"use client";
import PageScripts from '../components/PageScripts';
import { openDemo } from '../components/demo';
import { Nav, Footer, CtaBand, DemoModal } from '../components/Chrome';

const SCRIPTS = ["/js/site.js", "/js/send.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js", "/js/smooth.js"];

const SAFE = [
  ["AI on your infrastructure", "AI processing stays on your infrastructure."],
  ["Your own language model", "You choose and control the model."],
  ["Masked personal data", "Personal data is masked before AI processing."],
  ["Role-based access", "Access by role, including state and branch visibility."],
  ["Approved data sources", "Only data sources approved by your institution."],
  ["Human sign-off", "People sign off on valuation and legal opinions."],
  ["Protected APIs", "The APIs that connect ValuCore360 to your LOS and other systems are protected too, so integration does not open a new way in."],
];

export default function SecurityView() {
  return (
    <>
      <Nav active="/security" />
      <section className="sc-hero">
        <div className="container sc-hero-grid">
          <div className="fade-in-up">
            <span className="badge">Security &amp; Compliance</span>
            <h1>Your data stays under your control</h1>
            <p>AI runs on your infrastructure, with your model and your approved data sources. People make every decision.</p>
            <button onClick={openDemo} className="btn btn-primary btn-large">Request a Demo</button>
          </div>
          <div className="sc-diagram reveal" aria-label="How data flows inside your infrastructure">
            <div className="sc-out"><span>Your LOS and core systems</span></div>
            <div className="sc-link"><i></i><b>Protected APIs</b><i></i></div>
            <div className="sc-box">
              <span className="sc-box-tag">Your infrastructure</span>
              <ol>
                <li><em>1</em><div><b>Approved data sources</b><small>Only what your institution allows</small></div></li>
                <li><em>2</em><div><b>Personal data masked</b><small>Before any AI processing</small></div></li>
                <li><em>3</em><div><b>Your language model</b><small>AI agents run on your side</small></div></li>
              </ol>
              <div className="sc-access">Role-based access, including state and branch visibility</div>
            </div>
            <div className="sc-link"><i></i><b>Reference points only</b><i></i></div>
            <div className="sc-out sc-ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg><span>Human sign-off on every opinion</span></div>
          </div>
        </div>
      </section>

      <section className="ed-dark">
        <div className="container">
          <div className="ed-head reveal"><span className="ed-eyebrow light">The principle</span><h2>Three things stay with you</h2></div>
          <div className="ed-cols three">
            <div className="ed-col reveal"><h3>The infrastructure</h3><p>AI processing runs where you run everything else.</p></div>
            <div className="ed-col reveal"><h3>The model</h3><p>Use your own language model, large or small.</p></div>
            <div className="ed-col reveal"><h3>The decision</h3><p>AI gives references. Your people sign off.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">In detail</span>
            <h2>Seven safeguards, built into the design</h2>
            <p>Security is part of how ValuCore360 is built, not an add-on.</p>
          </div>
          <ol className="ed-rows">
            {SAFE.map(([t, d], i) => (
              <li key={t} className="ed-row reveal">
                <span className="ed-num">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-section ed-band">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Regulation</span>
            <h2 className="section-title">Designed with regulation in view</h2>
          </div>
          <div className="vt-table-wrap">
            <table className="vt-table">
              <thead><tr><th>Area</th><th>Approach</th></tr></thead>
              <tbody>
                <tr><td>DPDP Act, 2023 and Rules, 2025</td><td>Data masking, access control, logging</td></tr>
                <tr><td>RBI FREE-AI framework</td><td>Human oversight and client-controlled models</td></tr>
                <tr><td>CERSAI and SARFAESI</td><td>Considered in legal checks and process design</td></tr>
                <tr><td>IBBI-registered valuers</td><td>Valuer roles and reports captured in the workflow</td></tr>
              </tbody>
            </table>
          </div>
          <p className="vt-note">This page is a general summary and not legal advice.</p>
        </div>
      </section>

      <CtaBand />
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
