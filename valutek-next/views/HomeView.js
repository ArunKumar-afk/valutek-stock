"use client";
import PageScripts from '../components/PageScripts';
import { openDemo, goProduct } from '../components/demo';
import { Nav, Footer, CtaBand, DemoModal } from '../components/Chrome';

const SCRIPTS = [
  "https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js",
  "/js/site.js",
  "/js/send.js",
  "/js/hero-chips.js",
  "/js/blog-feed-home.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js",
  "/js/smooth.js"
];

const LOGOS = [
  { src: "/Bank of west.png", alt: "Bank of the West", h: "38px" },
  { src: "/GlobalPayments_Wordmark_RGB-removebg-preview.png", alt: "Global Payments", h: "30px" },
  { src: "/mahindra finance.png", alt: "Mahindra Finance", h: "42px" },
  { src: "/usaa.png", alt: "USAA", h: "35px" },
  { src: "/mahindra-home-finance.png", alt: "Mahindra Home Finance", h: "40px" },
];

const ACHIEVE = [
  ["Move files faster", "Assign, track and approve cases in one configurable workflow, with far fewer chasing calls."],
  ["Apply consistent standards", "Give every valuer, advocate and reviewer the same forms, checklists and report formats."],
  ["See every file clearly", "Know where each case stands, who owns it and what is holding it up."],
  ["Protect your data", "Keep AI processing on your own infrastructure, with protected APIs and human sign-off."],
];
const EXPERTISE = [
  ["Workflow orchestration", "Configurable roles, statuses, forms and approvals that run cases from request to decision."],
  ["AI assistance for reviewers", "Reference points that give valuers, advocates and credit teams a second point of view. People make every decision."],
  ["Integration without replacement", "Connects to your existing systems through APIs, such as your LOS, CBS and CRM. Nothing has to be ripped out."],
  ["Property valuation and legal scrutiny", "Where we began: the two checks behind every secured home loan. Is the title clear, and is the value fair."],
  ["Secure, regulation-aware AI", "Designed with RBI, DPDP, CERSAI and SARFAESI requirements in view, with data and models under your control."],
];
const STRENGTHS = [
  ["Depth before breadth", "We go deep in one domain at a time, starting with home lending, its regulations, branches and empanelled partners."],
  ["Work alongside, never replace", "The system of record remains the source of truth. We add the system of action beside it."],
  ["People stay accountable", "AI supports the reviewer. It never approves a case, and every action is traceable."],
];

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export default function HomeView() {
  return (
    <>
      <Nav active="" />
      <section id="home" className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="fade-in-up" style={{ fontSize: 'clamp(2.6rem, 5.4vw, 4rem)', lineHeight: 1.1, marginBottom: '1rem' }}>
              Intelligent systems<br />for decisions<br />that matter.
            </h1>
            <p className="fade-in-up delay-1">Valutek AI researches, engineers, and operates the next generation of intelligent infrastructure. We specialize in building secure, high-stakes AI and workflow systems, agentic and otherwise, for property valuation and legal scrutiny that power modern industry.</p>
            <div className="hero-cta fade-in-up delay-2">
              <button onClick={openDemo} className="btn btn-primary btn-large">Request a Demo</button>
              <button onClick={goProduct} className="btn btn-outline btn-large">Explore Our Products</button>
            </div>
          </div>
          <div className="hero-visual fade-in">
            <div className="visual-container stk">
              <div className="stk-orbit"></div>
              <div className="stk-scene">
                <i className="stk-plate p6"></i>
                <i tabIndex="0" aria-label="Enterprise Infrastructure" className="stk-plate layer k-infra p5"></i>
                <i tabIndex="0" aria-label="Data & Integrations" className="stk-plate layer k-data p4"></i>
                <i tabIndex="0" aria-label="Configurable Workflow" className="stk-plate layer k-flow p3"></i>
                <i tabIndex="0" aria-label="Intelligence Layer" className="stk-plate layer k-agentic p2"></i>
                <i className="stk-plate p1"></i>
              </div>
              <img className="stk-logo" src="/logo new.png" alt="" />
              <div className="stk-label layer k-agentic">
                <svg viewBox="0 0 24 24" {...stroke}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /></svg>
                <span>Intelligence Layer</span>
              </div>
              <div className="stk-label layer k-flow">
                <svg viewBox="0 0 24 24" {...stroke}><path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>
                <span>Configurable Workflow</span>
              </div>
              <div className="stk-label layer k-data">
                <svg viewBox="0 0 24 24" {...stroke}><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v4" /></svg>
                <span>Data &amp; Integrations</span>
              </div>
              <div className="stk-label layer k-infra">
                <svg viewBox="0 0 24 24" {...stroke}><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /></svg>
                <span>Enterprise Infrastructure</span>
              </div>
              <div className="stk-chip c-data">
                <span className="chip-ic"><svg viewBox="0 0 24 24" {...stroke}><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v4" /></svg></span>
                <span className="chip-tx"><b>Data Integration</b><small>Connect any source</small></span>
              </div>
              <div className="stk-chip c-agents">
                <span className="chip-ic"><svg viewBox="0 0 24 24" {...stroke}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /></svg></span>
                <span className="chip-tx"><b>AI &amp; Automation</b><small>Agentic and beyond</small></span>
              </div>
              <div className="stk-chip c-wf">
                <span className="chip-ic"><svg viewBox="0 0 24 24" {...stroke}><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8 16.5l8-9M18 8.5v7" /></svg></span>
                <span className="chip-tx"><b>Workflow Automation</b><small>Rules &amp; approvals</small></span>
              </div>
              <div className="stk-chip c-gov">
                <span className="chip-ic"><svg viewBox="0 0 24 24" {...stroke}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></span>
                <span className="chip-tx"><b>Governance &amp; Control</b><small>Audit-ready by design</small></span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
      </section>

      <section className="trust-section">
        <div className="container">
          <h2 className="section-title">Trusted partners and strict governance</h2>
          <div className="logo-marquee" aria-label="Partner logos">
            <div className="logo-track">
              {[...LOGOS, ...LOGOS].map((l, i) => (
                <div className="trust-logo" key={i} aria-hidden={i >= LOGOS.length ? "true" : undefined}>
                  <img src={l.src} alt={l.alt} style={{ height: l.h }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Industry overview</span>
            <h2>Intelligent systems for high-stakes industries</h2>
          </div>
          <div className="ed-prose reveal">
            <p>Core systems record the business. But the work around them, from verification and legal scrutiny to the follow-ups in between, still runs on phone calls, messaging apps and spreadsheets.</p>
            <p>Valutek AI researches, engineers and operates workflow and AI systems for regulated, high-stakes industries, so every file has an owner, a clear status and a decision that can be explained. We began with property valuation and legal scrutiny for banks, NBFCs and Housing Finance Companies, and we are building outward from there.</p>
          </div>
        </div>
      </section>

      <section className="ed-dark">
        <div className="container">
          <div className="ed-head reveal">
            <span className="ed-eyebrow light">Partner with us to</span>
            <h2>What we help you achieve</h2>
          </div>
          <div className="ed-cols">
            {ACHIEVE.map(([t, d]) => (
              <div key={t} className="ed-col reveal"><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Our expertise</span>
            <h2>Tailored solutions for complex operations</h2>
          </div>
          <ol className="ed-rows">
            {EXPERTISE.map(([t, d], i) => (
              <li key={t} className="ed-row reveal">
                <span className="ed-num">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ed-section ed-band">
        <div className="container">
          <div className="ed-head reveal">
            <span className="ed-eyebrow">Why Valutek</span>
            <h2>Why organizations choose us</h2>
          </div>
          <div className="ed-cols light three">
            {STRENGTHS.map(([t, d]) => (
              <div key={t} className="ed-col reveal"><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="blog-section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Resources</span>
            <h2 className="section-title">Latest from our Blog</h2>
            <p className="section-subtitle">Insights, updates and news from Valutek.</p>
          </div>
          <div id="blog-posts-container" className="blog-grid">
            {[0, 1, 2].map((k) => (
              <div key={k} className="blog-card blog-skeleton" aria-hidden="true">
                <div className="sk sk-img"></div><div className="sk sk-line sk-w40"></div><div className="sk sk-line sk-title"></div>
                <div className="sk sk-line"></div><div className="sk sk-line sk-w70"></div><div className="sk sk-btn"></div>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: "2rem" }}>
            <a href="/blog" className="btn btn-primary btn-all-insights">See all insights</a>
          </div>
        </div>
      </section>

      <CtaBand title="Let's talk about your operations" />
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
