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
<section className="bl-hero"><div className="container"><h1>Blogs</h1><p>Navigating the world of lending, valuation and AI</p></div></section>
      <section id="blog" className="bl-top"><div className="container"><div className="bl-top-grid"><div><h2 className="bl-h">Featured</h2><div id="bl-featured" className="bl-skel bl-skel-feat"></div></div><div><h2 className="bl-h">What&apos;s New</h2><div id="bl-new"><div className="bl-skel bl-skel-row"></div><div className="bl-skel bl-skel-row"></div><div className="bl-skel bl-skel-row"></div></div></div></div></div></section>
      <section className="bl-more"><div className="container"><div className="bl-more-head"><h2 className="bl-h">Explore More</h2><select id="bl-filter" aria-label="Filter posts"><option value="">All Blogs</option></select></div><div id="blog-posts-container" className="bl-grid"></div><div className="text-center" style={{marginTop: "3rem"}} id="pagination-controls"></div></div></section>
      <CtaBand title="Let's talk about your operations" />
      <Footer />
      <DemoModal />
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
