"use client";
import { openDemo, closeDemo } from './demo';

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/product', label: 'Product', children: [{ href: '/product', label: 'ValuCore360' }] },
  { href: '/who-we-serve', label: 'Who We Serve' },
  { href: '/security', label: 'Security & Compliance' },
  { href: '/contact', label: 'Contact' },
];

export function Nav({ active, solid }) {
  return (
    <>
      <div className="scroll-progress" id="progress-bar"></div>
      <header className={'navbar' + (solid ? ' scrolled' : '')} role="banner">
        <div className="container nav-content">
          <a href="/" className="logo" style={{ textDecoration: 'none' }}>
            <img src="/logo new.png" alt="Valutek" />
            <img src="/logo-text-nav.png" alt="Valutek" className="logo-wordmark" />
          </a>
          <nav className="nav-links" id="main-nav" aria-label="Main navigation">
            {NAV.map((n) => n.children ? (
              <div className="nav-dd" key={n.href}>
                <a href={n.href} className={active === n.href ? "active" : undefined}>{n.label} <svg className="nav-caret" viewBox="0 0 10 6" width="9" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
                <div className="nav-sub">
                  {n.children.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}
                </div>
              </div>
            ) : <a key={n.href} href={n.href} className={active === n.href ? "active" : undefined}>{n.label}</a>)}
          </nav>
          <div className="nav-actions">
            <button onClick={openDemo} className="btn btn-primary">Request a Demo</button>
          </div>
          <button className="mobile-menu-toggle" id="menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="main-nav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="/" className="logo" style={{ textDecoration: 'none' }}>
            <img src="/logo new.png" alt="Valutek" />
            <img src="/logo-text-footer.png" alt="Valutek" className="logo-wordmark" />
          </a>
          <p className="footer-tagline"><b>Valutek</b>: Workflow and intelligence for lending operations.</p>
        </div>
        <div className="footer-nav">
          <h4>Company</h4>
          <a href="/about">About</a>
          <a href="/product">Product: ValuCore360</a>
          <a href="/who-we-serve">Who We Serve</a>
          <a href="/security">Security</a>
          <a href="/contact">Contact</a>
        </div>
        <div className="footer-social">
          <h4>Legal</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom"><p>© 2027 Valutek. All rights reserved.</p></div>
      </div>
    </footer>
  );
}

export function CtaBand({ title = 'See your valuation and legal files in one flow', text }) {
  return (
    <section id="demo" className="cta-section">
      <div className="container">
        <div className="cta-box">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <div className="form-wrapper">
            <button onClick={openDemo} className="btn btn-primary btn-large">Request a Demo</button>
          </div>
        </div>
      </div>
    </section>
  );
}

const sendIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2 11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

function Field({ k, id, label, type = 'text', auto, optional, required }) {
  return (
    <div className="field" data-field={k}>
      <input suppressHydrationWarning id={id} name={k} type={type} className="field-input" placeholder=" " autoComplete={auto} required={required} />
      <label htmlFor={id}>{label}{optional ? <> <em>(optional)</em></> : null}{required ? ' *' : null}</label>
      <span className="field-state" aria-hidden="true"></span>
      <p className="field-msg" role="alert"></p>
    </div>
  );
}

export function DemoModal() {
  return (
    <div id="demoModal" className="modal-overlay">
      <div className="modal-content">
        <span className="modal-close" onClick={closeDemo}>×</span>
        <div className="modal-header">
          <h3>Request a Demo</h3>
          <p>Tell us where your files slow down and we will show you how ValuCore360 fits.</p>
        </div>
        <form className="demo-form" noValidate>
          <Field k="name" id="df-name" label="Full name" auto="name" required />
          <Field k="email" id="df-email" label="Work email" type="email" auto="email" required />
          <Field k="phone" id="df-phone" label="Phone" type="tel" auto="tel" optional />
          <Field k="org" id="df-org" label="Institution" auto="organization" optional />
          <button type="submit" className="send-pill">
            <span className="send-label">Request a Demo</span>
            <span className="send-fly">{sendIcon}</span>
            <span className="send-btn">
              <i className="ic-plane">{sendIcon}</i>
              <i className="ic-tick">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </i>
            </span>
          </button>
          <p className="form-note">We reply within one business day.</p>
        </form>
      </div>
    </div>
  );
}

const ICONS = {
  flow: <><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8 16.5l8-9M18 8.5v7" /></>,
  spark: <><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></>,
  plug: <><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v4" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  list: <><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  lock: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></>,
  bank: <><path d="M3 22V9m18 13V9M12 2 2 9h20L12 2z" /><path d="M6 9v13M18 9v13M9 9v13M15 9v13" /><path d="M2 22h20" /></>,
  scale: <><path d="M12 3v18M5 21h14M4 7h16" /><path d="M4 7l-2 7a3 3 0 0 0 6 0L6 7M20 7l-2 7a3 3 0 0 0 6 0l-2-7" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></>,
};
export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export function Card({ icon, title, children }) {
  return (
    <div className="about-card reveal">
      {icon && <div className="about-ic"><Icon name={icon} /></div>}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export function PageHero({ badge, title, children }) {
  return (
    <section className="about-hero">
      <div className="container">
        {badge && <span className="badge">{badge}</span>}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function FlowSteps({ steps, dark, small }) {
  return (
    <ol className={'fs-steps' + (dark ? ' dark' : '') + (small ? ' small' : '')} style={{ '--n': steps.length }}>
      {steps.map((s, i) => (
        <li key={s.t} className="fs-step reveal">
          <span className="fs-node">{i + 1}</span>
          <h3>{s.t}</h3>
          {s.d && <p>{s.d}</p>}
        </li>
      ))}
    </ol>
  );
}
