"use client";
import PageScripts from '../components/PageScripts';
import { Nav, Footer, CtaBand, DemoModal, Card, PageHero } from '../components/Chrome';

const SCRIPTS = [
  "/js/site.js",
  "/js/send.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js",
  "/js/smooth.js"
];

export default function AboutView() {
  return (
    <>
      <Nav active="/about" />
      <PageHero badge="About Valutek" title="Who we are">
        <p>Valutek is a technology company that builds workflow and AI systems for regulated, high-stakes industries. We began with lending, building for banks, NBFCs and Housing Finance Companies, starting with the collateral decisions behind every home loan.</p>
      </PageHero>

      <section className="about-section">
        <div className="container">
          <div className="about-grid g2">
            <Card icon="eye" title="Our vision">To be the trusted system of action for high-stakes operations, where every file has an owner, a clear status and a decision that can be explained.</Card>
            <Card icon="target" title="Our mission">To help organizations complete verification, legal scrutiny and related work faster and more consistently, by combining configurable workflows with responsible AI around the systems they already use.</Card>
          </div>
        </div>
      </section>

      <section className="about-section about-band">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Principles</span>
            <h2 className="section-title">What we believe</h2>
          </div>
          <div className="vt-table-wrap">
            <table className="vt-table">
              <thead><tr><th>Principle</th><th>What it means</th></tr></thead>
              <tbody>
                <tr><td>Work alongside, never replace</td><td>The system of record remains the source of truth.</td></tr>
                <tr><td>Data stays with the institution</td><td>AI runs where the lender controls it.</td></tr>
                <tr><td>People stay accountable</td><td>Valuers, advocates and decision-makers stay in charge.</td></tr>
                <tr><td>Focus before breadth</td><td>We go deep in one domain, home lending, before widening.</td></tr>
                <tr><td>Every action is traceable</td><td>Decisions should stand up to review.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container text-center">
          <span className="badge">Our focus</span>
          <h2 className="section-title">What sits behind every secured home loan</h2>
          <div className="fo-focus">
            <div className="fo-q reveal"><span>Question one</span><h3>Is the title clear?</h3></div>
            <div className="fo-q reveal"><span>Question two</span><h3>Is the value fair?</h3></div>
          </div>
          <div className="vt-narrow" style={{ marginTop: "2rem" }}>
            <p>Both depend on people outside the lender&apos;s own systems. That is where we start.</p>
          </div>
        </div>
      </section>

      <CtaBand />
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
