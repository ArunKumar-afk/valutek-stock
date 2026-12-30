"use client";
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export default function HeroStack() {
  return (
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
  );
}
