"use client";
import PageScripts from '../components/PageScripts';
import { Nav, Footer, CtaBand, DemoModal, PageHero } from '../components/Chrome';

const SCRIPTS = ["/js/site.js", "/js/send.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js", "/js/smooth.js"];

const INSTITUTIONS = [
  ["Banks", "Including regional private sector banks."],
  ["NBFCs", "With secured lending books."],
  ["Housing Finance Companies", "Home lending is where we start."],
];
const TEAMS = [
  ["Technical", "Consistent checks and a reference value at approval."],
  ["Legal", "One place for advocate work and reports."],
  ["Operations", "Case status without phone follow-ups."],
  ["Risk and Compliance", "A clearer record of who did what."],
  ["IT", "Integration without core replacement, through protected APIs."],
];

const Rows = ({ items }) => (
  <ol className="ed-rows">
    {items.map(([t, d], i) => (
      <li key={t} className="ed-row reveal">
        <span className="ed-num">{String(i + 1).padStart(2, '0')}</span>
        <div><h3>{t}</h3><p>{d}</p></div>
      </li>
    ))}
  </ol>
);

export default function WhoView() {
  return (
    <>
      <Nav active="/who-we-serve" />
      <PageHero badge="Who We Serve" title="Built for lenders, and the teams inside them">
        <p>Banks, NBFCs and Housing Finance Companies, and the technical, legal, operations, risk and IT teams that touch every file.</p>
      </PageHero>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Institutions</span>
            <h2>Who we build for</h2>
          </div>
          <Rows items={INSTITUTIONS} />
        </div>
      </section>

      <section className="ed-dark">
        <div className="container">
          <p className="ed-quote reveal">Particularly suited to lenders that rely on <em>empanelled valuers and advocates</em> across many branches.</p>
        </div>
      </section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Teams</span>
            <h2>What each team gets</h2>
          </div>
          <Rows items={TEAMS} />
        </div>
      </section>

      <CtaBand />
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
