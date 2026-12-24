# ValuTek AI – Next.js

The ValuTek AI site (same UI as the static version), on Next.js App Router.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- `app/` – routes: `/`, `/about`, `/product`, `/contact`, `/blog`, `/blog-post?id=…` (old `*.html` URLs are rewritten to these)
- `views/` – each page's markup
- `components/PageScripts.js` – loads each page's scripts (GSAP, Lenis, hero/workflow animations, form validation) in the original order
- `app/globals.css` – the site stylesheet, unchanged
- `public/` – images, favicon, `robots.txt`, `sitemap.xml`, and the page scripts in `public/js/`
