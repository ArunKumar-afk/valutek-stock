"use client";
import PageScripts from '../components/PageScripts';
import { Nav, Footer, CtaBand, DemoModal, Card, PageHero, Icon } from '../components/Chrome';

const SCRIPTS = ["/js/site.js", "/js/send.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js", "/js/smooth.js"];

export default function SecurityView() {
  return (
    <>
      <Nav active="/security" />
      <PageHero badge="Security & Compliance" title="Your data stays under your control" />

      <section className="about-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">How we protect it</h2>
          </div>
          <div className="about-grid g3">
            <Card icon="lock" title="AI on your infrastructure">AI processing on your infrastructure.</Card>
            <Card icon="spark" title="Your own language model">Your own language model.</Card>
            <Card icon="eye" title="Masked personal data">Personal data masked before AI processing.</Card>
            <Card icon="user" title="Role-based access">Role-based access, including state and branch visibility.</Card>
            <Card icon="plug" title="Approved data sources">Data sources approved by your institution.</Card>
            <Card icon="shield" title="Human sign-off">Human sign-off on valuation and legal opinions.</Card>
            <div className="about-card reveal sec-wide"><div className="about-ic"><Icon name="lock" /></div><div><h3>Protected APIs</h3><p>The APIs that connect ValuCore360 to your LOS and other systems are protected too, so integration does not open a new way in.</p></div></div>
          </div>
        </div>
      </section>

      <section className="about-section about-band">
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
