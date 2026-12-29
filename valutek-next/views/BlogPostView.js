"use client";
import PageScripts from '../components/PageScripts';
import { Nav, Footer, DemoModal } from '../components/Chrome';

const SCRIPTS = [
  "https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js",
  "/js/site.js",
  "/js/blog-post.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js",
  "/js/smooth.js",
  "/js/send.js"
];

export default function BlogPostView() {
  return (
    <>
      <Nav active="/blog" solid />
<section className="blog-single-section" style={{padding: "10rem 0 6rem", background: "#FFFFFF", minHeight: "80vh"}}>{" "}<div className="container" style={{maxWidth: "800px"}}>{" "}<a href="/blog" className="back-link" style={{display: "inline-flex", alignItems: "center", gap: "0.5rem", textDecoration: "none", fontWeight: "600", fontSize: "0.95rem", marginBottom: "2rem", color: "var(--primary-light)"}}>{" "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>{" Back to insights "}</a>{" "}<div id="blog-post-header" style={{marginBottom: "3rem"}}>{" "}<span id="post-author" className="blog-card-author" style={{display: "block", fontSize: "0.85rem", color: "#64748B", fontWeight: "600", textTransform: "uppercase"}}>Loading...</span>{" "}<h1 id="post-title" style={{marginTop: "0.5rem", fontSize: "clamp(2.25rem, 4vw, 3rem)", fontWeight: "800", color: "#0F172A", lineHeight: "1.2"}}>Article Title</h1>{" "}<p id="post-date" style={{fontSize: "0.9rem", color: "#94A3B8", marginTop: "0.5rem"}}></p>{" "}<div id="post-image-container" style={{width: "100%", maxHeight: "450px", borderRadius: "1.5rem", overflow: "hidden", marginTop: "2rem", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", display: "none"}}>{" "}{" "}</div>{" "}</div>{" "}<article id="blog-post-content" className="blog-content-body" style={{fontSize: "1.15rem", lineHeight: "1.8", color: "#334155"}}>{" "}<div className="text-center">Loading article content...</div>{" "}</article>{" "}</div>{" "}</section>
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
