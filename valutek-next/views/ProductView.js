"use client";
import PageScripts from '../components/PageScripts';
import { openDemo } from '../components/demo';
import HeroStack from '../components/HeroStack';
import { Nav, Footer, CtaBand, DemoModal, FlowSteps } from '../components/Chrome';

const SCRIPTS = [
  "https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js",
  "/js/site.js",
  "/js/hero-chips.js",
  "/js/laptop-tilt.js",
  "/js/send.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js",
  "/js/workflow-anim.js",
  "/js/smooth.js"
];

const PROBLEMS = [
  ["Slow turnaround", "Allocating and chasing valuers and advocates takes repeated follow-ups."],
  ["Uneven standards", "Two advocates can apply two different checklists to the same kind of case."],
  ["Limited visibility", "Stalled files and rework are noticed late."],
  ["Repeated data entry", "The same property details are typed in at several stages."],
];
const DOES = [
  ["Orchestrate", "Assign, track and approve cases in one configurable workflow."],
  ["Assist", "Give reviewers AI-generated reference points, with people making every decision."],
  ["Integrate", "Connect to your Loan Origination System (LOS) through APIs."],
  ["Protect", "Keep AI processing on your own infrastructure, with protected APIs."],
];
const WHY = [
  ["No rip-and-replace.", "Your CBS, LOS and CRM stay as they are."],
  ["Built for Indian lending.", "Designed with RBI, DPDP, CERSAI and SARFAESI requirements in view."],
  ["Your data, your control.", "You choose the data sources and the AI model."],
  ["Humans decide.", "AI supports the reviewer. It never approves a case."],
];

const List = ({ items }) => <ul className="vt-list">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

const SOON = [
  ["Smarter valuation", ['Indicative value range ready before the site visit', "Automatic check of the valuer's report against that range", 'Fast-track route for in-range reports, senior review for outliers']],
  ["Legal AI Agent", ['Retrieves land and registration records from configured sources', 'Drafts the chain of title and flags gaps', 'Checks it against your checklist', 'The advocate reviews, edits and signs']],
  ["Exceptions under control", ['Title defect recorded, query raised, owner and due date assigned', 'Service-level clocks and automatic escalation', 'No approval while a query is open', 'Exception dashboard and a tamper-evident audit trail']],
  ["More ways to work", ['Rule-based assignment of valuers and advocates', 'Mobile site-visit capture', 'Self-service workflow configuration with maker-checker approval', 'Valuer and advocate scorecards']],
];

const FAQ = [
  ['Do we need to replace our LOS or core banking system?', 'No. ValuCore360 works alongside them.'],
  ['Does the AI approve loans or valuations?', 'No. It provides references and support. Your people decide.'],
  ['Where does our data go?', 'The AI runs on your infrastructure with your model. With SaaS, the workflow engine is hosted by Valutek under an agreed contract.'],
  ['Our LOS has limited APIs. Can we still integrate?', 'Integration today is through APIs. File exchange is part of the design for partial-API systems; ask us about timing.'],
  ['Does ValuCore360 handle EMI, interest or accounting?', 'No. Those remain with your core systems.'],
];

export default function ProductView() {
  return (
    <>
      <Nav active="/product" />
      <section className="product-hero hero" style={{ padding: '10rem 0 4rem 0', position: 'relative' }}>
        <div className="container hero-content" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '4rem' }}>
          <div className="hero-text fade-in-up">
            <span className="badge" style={{ marginBottom: '1rem' }}>Products</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', marginBottom: '1rem', lineHeight: 1.05, color: '#0f172a', letterSpacing: '-0.03em', fontWeight: 800 }}>Our Products</h1>
            <p style={{ color: '#1E3A8A', fontSize: '1.4rem', fontWeight: 700, marginBottom: '.75rem' }}>Workflow and AI for high-stakes operations.</p>
            <p style={{ color: '#475569', fontSize: '1.2rem', lineHeight: 1.6, maxWidth: 550, marginBottom: '2rem' }}>We begin with the collateral decisions behind every home loan. ValuCore360 is our first product.</p>
            <div className="hero-cta">
              <button onClick={openDemo} className="btn btn-primary btn-large">Request a Demo</button>
            </div>
          </div>
          <div className="hero-visual fade-in">
            <HeroStack />
          </div>
        </div>
      </section>

<section className="ed-section" style={{ paddingBottom: '2rem' }}>
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Product 01</span>
            <h2>ValuCore360</h2>
            <p>Collateral decisions, faster and in your control.</p>
          </div>
          <div className="ed-prose reveal">
            <p>An AI layer built on a configurable workflow engine, for property valuation and legal scrutiny.</p>
            <p>Core systems record the loan. ValuCore360 runs the work around it: assigning, tracking and approving valuation and legal cases, with AI giving reviewers a second point of view.</p>
          </div>
        </div>
      </section>

      <section id="workflow" className="workflow-section">{" "}<div className="container">{" "}<div className="section-header text-center">{" "}<span className="badge hw-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>{" How It Works"}</span>{" "}<h2 className="section-title hw-title">{"From request to report "}<span className="hw-hl">in minutes<svg viewBox="0 0 300 14" preserveAspectRatio="none"><path d="M2 10 C 90 2, 200 2, 298 8" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" /></svg></span></h2>{" "}<p className="section-subtitle hw-sub">A connected workspace that guides valuation data securely to its destination.</p>{" "}</div>{" "}<div className="hw-steps">{" "}<div className="hw-loop" aria-hidden="true"><span className="hw-chev"><svg viewBox="0 0 36 14" fill="none" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m3 2 5 5-5 5M15 2l5 5-5 5M27 2l5 5-5 5" /></svg></span></div>{" "}<article className="hw-card">{" "}<span className="hw-num">01</span>{" "}<div className="hw-iso"><i className="hw-tile"></i><span className="hw-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2" /></svg></span></div>{" "}<h4>Request Intake</h4>{" "}<p>Orders are automatically ingested and assigned to field personnel based on location and workload.</p>{" "}</article>{" "}<article className="hw-card">{" "}<span className="hw-num">02</span>{" "}<div className="hw-iso"><i className="hw-tile"></i><span className="hw-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></svg></span></div>{" "}<h4>Field Inspection</h4>{" "}<p>Appraisers capture property details and sync photos instantly to the backend without paper notes.</p>{" "}</article>{" "}<article className="hw-card">{" "}<span className="hw-num">03</span>{" "}<div className="hw-iso"><i className="hw-tile"></i><span className="hw-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M3 10h18M10 10v11" /></svg></span></div>{" "}<h4>Auto Compilation</h4>{" "}<p>Field data auto-populates required valuation forms and sketches, lowering calculation errors.</p>{" "}</article>{" "}<article className="hw-card hw-active">{" "}<span className="hw-num">04</span>{" "}<div className="hw-iso"><i className="hw-tile"></i><span className="hw-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 5-5.5" /></svg></span></div>{" "}<h4>Report Approval</h4>{" "}<p>Managers review, approve via digital dash, and securely dispatch reports back to the client.</p>{" "}</article>{" "}</div>{" "}<div className="hw-device-wrap">{" "}<div className="hw-blob"></div>{" "}<div className="hw-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>{" End-to-end in one platform"}</div>{" "}<div className="hw-lap" aria-hidden="true">{" "}<div className="hw-side">{" "}<b><i></i>ValuTek.ai</b>{" "}<span className="on">Dashboard</span><span>Requests</span><span>Inspections</span><span>Valuations</span><span>Reports</span>{" "}</div>{" "}<div className="hw-main">{" "}<h5>Valuation Workflow</h5>{" "}<div className="hw-track">{" "}<div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg></i>Request</div>{" "}<div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m8.5 12.5 2.5 2.5 5-5.5" /></svg></i>Inspection</div>{" "}<div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m8.5 12.5 2.5 2.5 5-5.5" /></svg></i>Compilation</div>{" "}<div className="ok"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m8.5 12.5 2.5 2.5 5-5.5" /></svg></i>Approval</div>{" "}</div>{" "}<div className="hw-kpis">{" "}<div><b>24</b><small>Active Requests</small></div>{" "}<div><b>18</b><small>In Inspection</small></div>{" "}<div><b>6</b><small>In Review</small></div>{" "}<div><b>12</b><small>Completed</small></div>{" "}<img src="/hero section.webp" alt="" />{" "}</div>{" "}</div>{" "}</div>{" "}</div>{" "}</div>{" "}</section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">The problem</span>
            <h2>Your core systems record the loan. Who runs the work around it?</h2>
            <p>Valuers, advocates, branches and credit teams often coordinate over phone, messaging apps and spreadsheets.</p>
          </div>
          <ol className="ed-rows">
            {PROBLEMS.map(([t, d], i) => (
              <li key={t} className="ed-row reveal">
                <span className="ed-num">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ed-dark">
        <div className="container">
          <div className="ed-head reveal">
            <span className="ed-eyebrow light">What it does</span>
            <h2>A system of action beside your system of record</h2>
          </div>
          <FlowSteps dark steps={DOES.map(([t, d]) => ({ t, d }))} />
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">How it fits</span>
            <h2 className="section-title">Three layers, one flow</h2>
          </div>
          <div className="vt-table-wrap">
            <table className="vt-table">
              <thead><tr><th>Layer</th><th>What it does</th></tr></thead>
              <tbody>
                <tr><td>Your systems (CBS, LOS, CRM, MIS)</td><td>Remain unchanged and remain your system of record</td></tr>
                <tr><td>Configurable Workflow Engine</td><td>Runs cases, roles, statuses, forms and approvals</td></tr>
                <tr><td>ValuCore360 intelligence</td><td>Runs AI agents on your data and your model</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ed-section ed-band">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Available today</span>
            <h2>What you can use now</h2>
          </div>
          <ol className="ed-rows">
            <li className="ed-row reveal"><span className="ed-num">01</span><div><h3>Configurable roles and forms</h3><p>Set up roles, statuses, report forms, and state and branch access to match how you work.</p></div></li>
            <li className="ed-row reveal"><span className="ed-num">02</span><div><h3>Automated Valuation Agent</h3><p>A reference value for the technical team and Credit Officer at the time of approval. It is a second point of view, not a replacement for the valuer.</p></div></li>
            <li className="ed-row reveal"><span className="ed-num">03</span><div><h3>Your AI, your pipeline</h3><List items={[
              'Connect your own data sources, with optional Kafka, AWS S3 and CSV connectors',
              'Use your own large or small language model',
              'Build AI agents for dashboards, analysis and early alerts',
            ]} /></div></li>
          </ol>
        </div>
      </section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Coming soon</span>
            <h2>What we are building next</h2>
          </div>
          <ol className="ed-rows">
            {SOON.map(([t, items], i) => (
              <li key={t} className="ed-row reveal"><span className="ed-num">{String(i + 1).padStart(2, '0')}</span><div><h3>{t}</h3><List items={items} /></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-section about-band">
        <div className="container text-center">
          <span className="badge">On our roadmap</span>
          <h2 className="section-title">Further ahead</h2>
          <div className="vt-narrow"><p>Documentation and booking, loan closure and lien release, NPA collateral inspection, and approved project finance.</p></div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Deployment</span>
            <h2 className="section-title">Deployment options</h2>
          </div>
          <div className="vt-table-wrap">
            <table className="vt-table">
              <thead><tr><th></th><th>Licence</th><th>SaaS</th></tr></thead>
              <tbody>
                <tr><td>Workflow engine</td><td>Your infrastructure</td><td>Valutek infrastructure</td></tr>
                <tr><td>ValuCore360 AI</td><td>Your infrastructure</td><td>Your infrastructure</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Why ValuCore360</span>
            <h2>Built to sit beside the systems you trust</h2>
          </div>
          <ul className="ed-why">
            {WHY.map(([t, d]) => (
              <li key={t} className="reveal">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                <div><b>{t}</b> {d}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="faq-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">FAQ</span>
            <h2 className="section-title">Frequently asked questions</h2>
          </div>
          <div className="vt-faq">
            {FAQ.map(([q, a]) => (
              <div className="faq-item" key={q}>
                <button className="faq-trigger">{q}</button>
                <div className="faq-panel"><p>{a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section laptop-section">
        <div className="container text-center">
          <span className="badge">See it in action</span>
          <h2 className="section-title">ValuCore360 platform</h2>
          <div className="hero-visual">
            <div className="visual-container">
              <img src="/MOCK NEW.png" alt="ValuCore360 platform" className="hero-image" />
            </div>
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
