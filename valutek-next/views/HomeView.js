"use client";
import PageScripts from '../components/PageScripts';
import { openDemo, goProduct } from '../components/demo';
// hero visual: AI + legal image
import { Nav, Footer, CtaBand, DemoModal } from '../components/Chrome';

const SCRIPTS = [
  "https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js",
  "/js/site.js",
  "/js/send.js",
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
const PRINCIPLES = [
  ["Work alongside, never replace", "The system of record remains the source of truth."],
  ["Data stays with the institution", "AI runs where the organization controls it."],
  ["People stay accountable", "Valuers, advocates and decision-makers stay in charge."],
  ["Focus before breadth", "We go deep in one domain, home lending, before widening."],
  ["Every action is traceable", "Decisions should stand up to review."],
];
const STRENGTHS = [
  ["Depth before breadth", "We go deep in one domain at a time, starting with home lending, its regulations, branches and empanelled partners."],
  ["Work alongside, never replace", "The system of record remains the source of truth. We add the system of action beside it."],
  ["People stay accountable", "AI supports the reviewer. It never approves a case, and every action is traceable."],
];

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
            <div className="hero-photo"><img src="/ai-governance-framework.jpg" alt="AI and legal scrutiny: a circuit-board AI chip beside a wireframe gavel" /><span className="hp-tag t1">Property valuation</span><span className="hp-tag t2">Legal scrutiny</span><span className="hp-tag t3">Agentic and beyond</span></div>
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

      <section id="about" className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">About Valutek</span>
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

      <section className="ed-dark">
        <div className="container">
          <div className="ed-cols two">
            <div className="ed-col reveal"><span className="ed-eyebrow light">Our vision</span><h3>To be the trusted system of action for high-stakes operations.</h3><p>Every file has an owner, a clear status and a decision that can be explained.</p></div>
            <div className="ed-col reveal"><span className="ed-eyebrow light">Our mission</span><h3>Faster, more consistent work, with responsible AI.</h3><p>We help organizations complete verification, legal scrutiny and related work faster and more consistently, by combining configurable workflows with responsible AI around the systems they already use.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-section">
        <div className="container ed-split">
          <div className="ed-lead reveal">
            <span className="ed-eyebrow">Principles</span>
            <h2>What we believe</h2>
          </div>
          <ol className="ed-rows">
            {PRINCIPLES.map(([t, d], i) => (
              <li key={t} className="ed-row reveal">
                <span className="ed-num">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ed-section ed-band">
        <div className="container text-center">
          <span className="ed-eyebrow">Our focus</span>
          <h2 className="section-title">What sits behind every secured home loan</h2>
          <div className="fo-focus">
            <div className="fo-q reveal"><span>Question one</span><h3>Is the title clear?</h3></div>
            <div className="fo-q reveal"><span>Question two</span><h3>Is the value fair?</h3></div>
          </div>
          <p className="vt-note" style={{ fontStyle: "normal", fontSize: "1.05rem", color: "#475569" }}>Both depend on people outside the lender&apos;s own systems. That is where we started.</p>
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
