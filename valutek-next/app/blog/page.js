import BlogView from '../../views/BlogView';

export const metadata = {
  "title": "Blog | Valutek AI Insights, Updates & Expert Analysis",
  "description": "Read the latest insights, updates, and expert analysis from Valutek AI on property valuation, agentic AI, and enterprise financial technology.",
  "keywords": "Valutek AI blog, property valuation insights, agentic AI articles, fintech blog, enterprise AI news, real estate technology",
  "robots": "index, follow",
  "authors": [
    {
      "name": "Valutek AI"
    }
  ],
  "alternates": {
    "canonical": "https://valutekai.com/blog.html"
  },
  "openGraph": {
    "type": "website",
    "title": "Blog | Valutek AI Insights & Updates",
    "description": "Expert insights on property valuation, agentic AI systems, and enterprise financial technology from the Valutek AI team.",
    "images": [
      "https://valutekai.com/logo new.png"
    ],
    "url": "https://valutekai.com/blog.html",
    "siteName": "Valutek AI"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Blog | Valutek AI Insights & Updates",
    "description": "Expert insights on property valuation, agentic AI, and enterprise fintech from Valutek AI.",
    "images": [
      "https://valutekai.com/logo new.png"
    ]
  }
};

export default function Page() {
  return <BlogView />;
}
