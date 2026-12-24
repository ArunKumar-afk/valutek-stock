import HomeView from '../views/HomeView';

export const metadata = {
  "title": "Valutek AI | Autonomous AI for Enterprise Scale",
  "description": "Valutek AI researches, engineers, and deploys proprietary agentic intelligence systems for property valuation and legal compliance at enterprise scale.",
  "keywords": "Valutek AI, agentic AI, property valuation software, legal compliance AI, ValuCore, enterprise AI platform, real estate technology",
  "robots": "index, follow",
  "authors": [
    {
      "name": "Valutek AI"
    }
  ],
  "alternates": {
    "canonical": "https://valutekai.com/index.html"
  },
  "openGraph": {
    "type": "website",
    "title": "Valutek AI | Autonomous AI for Enterprise Scale",
    "description": "Valutek AI builds proprietary agentic intelligence systems for property valuation and legal compliance. Trusted by enterprise banks and financial institutions.",
    "images": [
      "https://valutekai.com/logo new.png"
    ],
    "url": "https://valutekai.com/",
    "siteName": "Valutek AI"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Valutek AI | Autonomous AI for Enterprise Scale",
    "description": "Valutek AI builds proprietary agentic intelligence systems for property valuation and legal compliance.",
    "images": [
      "https://valutekai.com/logo new.png"
    ]
  }
};

export default function Page() {
  return <HomeView />;
}
