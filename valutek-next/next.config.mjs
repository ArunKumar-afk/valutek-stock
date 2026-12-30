const isExport = process.env.NEXT_EXPORT === '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // the page scripts attach DOM listeners once; keep a single mount
  // `npm run build:static` writes a plain static site to ./out (for drag-and-drop hosting)
  ...(isExport ? { output: 'export' } : {}),
  // Old static URLs (about.html ...) are real files in the static export, so rewrites are only needed for the server build.
  ...(isExport ? {} : {
    async redirects() {
      return [{ source: '/about', destination: '/#about', permanent: true }, { source: '/about.html', destination: '/#about', permanent: true }];
    },
    async rewrites() {
      return [
        { source: '/index.html', destination: '/' },
        { source: '/:page(product|contact|who-we-serve|security|blog|blog-post).html', destination: '/:page' },
      ];
    },
  }),
};

export default nextConfig;
