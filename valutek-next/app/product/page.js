import ProductView from '../../views/ProductView';

export const metadata = {
  "title": "ValuCore | Intelligent Property Valuation Platform by Valutek AI",
  "description": "ValuCore is a next-generation property valuation platform built on multi-tenant architecture. Streamline appraisals, field inspections, and legal verification for enterprise banks.",
  "keywords": "ValuCore, property valuation software, appraisal management, field inspection app, legal verification, banking compliance, enterprise valuation platform",
  "robots": "index, follow",
  "authors": [
    {
      "name": "Valutek AI"
    }
  ],
  "alternates": {
    "canonical": "https://valutekai.com/product.html"
  },
  "openGraph": {
    "type": "website",
    "title": "ValuCore | Intelligent Property Valuation Infrastructure",
    "description": "ValuCore unifies property valuation workflows, field data collection, report approvals, and legal verification in one AI-powered enterprise platform.",
    "images": [
      "https://valutekai.com/MOCK NEW.png"
    ],
    "url": "https://valutekai.com/product.html",
    "siteName": "Valutek AI"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "ValuCore | Intelligent Property Valuation Infrastructure",
    "description": "ValuCore unifies property valuation workflows, field data, and legal verification in one AI-powered enterprise platform.",
    "images": [
      "https://valutekai.com/MOCK NEW.png"
    ]
  }
};

export default function Page() {
  return <ProductView />;
}
