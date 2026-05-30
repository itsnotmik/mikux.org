export interface PortfolioItem {
  slug: string;
  title: string;
  org: string;
  type: string;
  description: string;
  url?: string;
  image?: string; // path in /public, e.g. "/portfolio/clutch.png"
  stack: string[];
  highlights: string[];
}

export const portfolio: PortfolioItem[] = [
  {
    slug: "ai-horizon",
    title: "The AI Horizon",
    org: "The AI Horizon",
    type: "Freelance",
    url: "https://theaihorizon.org",
    description: "Full rebrand and infrastructure overhaul for an AI-focused media site.",
    stack: ["Next.js", "React", "TypeScript", "AWS EC2"],
    highlights: [
      "Designed and deployed a major rebrand of the site",
      "Migrated to a Next.js framework with new backend infrastructure",
      "Built ML pipelines to scrape, process, and surface key information",
    ],
  },
];
