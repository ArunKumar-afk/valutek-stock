"use client";
import PageScripts from '../components/PageScripts';
import { Nav, Footer, DemoModal, CtaBand } from '../components/Chrome';

const SCRIPTS = [
  "https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js",
  "/js/site.js",
  "/js/blog-list.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "/js/footer-reveal.js",
  "/js/smooth.js",
  "/js/send.js"
];

export default function BlogView() {
  return (
    <>
      <Nav active="/blog" solid />
<section id="blog" className="blog-section bg-light" style={{ paddingTop: "9rem" }}>{" "}<div className="container">{" "}<div className="section-header text-center">{" "}<span className="badge">Resources</span>{" "}<h2 className="section-title">Latest from our Blog</h2>{" "}<p className="section-subtitle">Insights, updates and news from Valutek.</p>{" "}</div>{" "}<div id="blog-posts-container" className="blog-grid blog-grid-full">{" "}{" "}<div className="blog-card blog-skeleton" aria-hidden="true"><div className="sk sk-img"></div><div className="sk sk-line sk-w40"></div><div className="sk sk-line sk-title"></div><div className="sk sk-line"></div><div className="sk sk-line sk-w70"></div><div className="sk sk-btn"></div></div><div className="blog-card blog-skeleton" aria-hidden="true"><div className="sk sk-img"></div><div className="sk sk-line sk-w40"></div><div className="sk sk-line sk-title"></div><div className="sk sk-line"></div><div className="sk sk-line sk-w70"></div><div className="sk sk-btn"></div></div><div className="blog-card blog-skeleton" aria-hidden="true"><div className="sk sk-img"></div><div className="sk sk-line sk-w40"></div><div className="sk sk-line sk-title"></div><div className="sk sk-line"></div><div className="sk sk-line sk-w70"></div><div className="sk sk-btn"></div></div>{" "}</div>{" "}<div className="text-center" style={{marginTop: "4rem"}} id="pagination-controls">{" "}{" "}</div>{" "}</div>{" "}</section><CtaBand title="Let's talk about your operations" />
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
