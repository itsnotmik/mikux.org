export type ProjectStatus = "active" | "completed" | "deprecated" | "archived" | "experimental";
export type ServiceStatus = "online" | "offline" | "maintenance" | "experimental";

export interface Project {
  slug: string;
  name: string;
  status: ProjectStatus;
  description: string;
  stack: string[];
  lastUpdated: string;
  github?: string;
  demo?: string;
  overview?: string;
  challenges?: string;
  lessons?: string;
  // live service fields — present when the project is also a hosted service
  service?: {
    status: ServiceStatus;
    uptime: string;
    version: string;
    url?: string;
    changelog?: string[];
    badges?: {
      status: string;
      uptime: string;
    };
  };
}

export const projects: Project[] = [
  // ── Active ────────────────────────────────────────────────────────────────
  {
    slug: "mikux-org",
    name: "mikux.org",
    status: "active",
    description: "Personal developer hub — portfolio, live services, and experiments in one place.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
    lastUpdated: "2026-05-28",
    github: "https://github.com/itsnotmik/mikux.org",
    demo: "https://mikux.org",
    overview: "A living digital workshop that replaces a static portfolio with an active developer presence.",
    challenges: "Balancing information density with usability across many different page types.",
    lessons: "A design system established upfront makes every new section faster to build.",
    service: {
      status: "online",
      uptime: "99.9%",
      version: "1.0.0",
      url: "https://mikux.org",
      changelog: ["v1.0.0 — Initial launch"],
      badges: {
        status: "https://status.mikux.org/api/badge/#/status",
        uptime: "https://status.mikux.org/api/badge/#/uptime",
      },
    },
  },
  {
    slug: "nextcloud",
    name: "Nextcloud",
    status: "active",
    description: "Self-hosted file sync, calendar, and contacts — personal cloud storage on the homelab.",
    stack: ["Nextcloud", "PHP", "Nginx", "Docker"],
    lastUpdated: "2026-05-29",
    service: {
      status: "online",
      uptime: "99.5%",
      version: "29.0.0",
      badges: {
        status: "https://status.mikux.org/api/badge/3/status",
        uptime: "https://status.mikux.org/api/badge/3/uptime",
      },
    },
  },
  {
    slug: "uptime-kuma",
    name: "Uptime Kuma",
    status: "active",
    description: "Self-hosted uptime monitoring for all homelab services with alerting.",
    stack: ["Node.js", "Docker"],
    lastUpdated: "2026-05-29",
    service: {
      status: "online",
      uptime: "99.9%",
      version: "1.23.0",
      badges: {
        status: "https://status.mikux.org/api/badge/2/status",
        uptime: "https://status.mikux.org/api/badge/2/uptime",
      },
    },
  },
  {
    slug: "bitwarden",
    name: "Bitwarden Vault",
    status: "active",
    description: "Self-hosted Vaultwarden password manager for personal credential storage.",
    stack: ["Vaultwarden", "Rust", "Docker"],
    lastUpdated: "2026-05-29",
    service: {
      status: "online",
      uptime: "99.9%",
      version: "1.30.0",
      badges: {
        status: "https://status.mikux.org/api/badge/#/status",
        uptime: "https://status.mikux.org/api/badge/#/uptime",
      },
    },
  },

  // ── Experimental ──────────────────────────────────────────────────────────
  {
    slug: "tcg-deck-viewer",
    name: "TCG Deck Viewer",
    status: "experimental",
    description: "Personal deck viewer and tracker for trading card game collections and decklists.",
    stack: ["TypeScript", "React", "Next.js"],
    lastUpdated: "2026-05-29",
    overview: "A private viewer for browsing and managing personal TCG decklists.",
  },
  {
    slug: "uma-musume-account",
    name: "Uma Musume Account",
    status: "experimental",
    description: "Personal Uma Musume account tracker — trained horses, favorites, and progression.",
    stack: ["TypeScript", "React"],
    lastUpdated: "2026-05-29",
    overview: "A personal dashboard for tracking Uma Musume progress, trained characters, and favorites.",
  },
  // ── Deprecated ────────────────────────────────────────────────────────────
  {
    slug: "spotify-recommender",
    name: "ML Spotify Recommender",
    status: "deprecated",
    description: "Machine learning recommendation system trained on personal Spotify listening history.",
    stack: ["Python", "scikit-learn", "Spotify API"],
    lastUpdated: "2025-06-01",
    overview: "Collaborative and content-based filtering model to surface new tracks based on listening patterns.",
    lessons: "Spotify's API rate limits and data freshness made continuous retraining impractical.",
  },

  // ── Archived ──────────────────────────────────────────────────────────────
  {
    slug: "billboard-scraper",
    name: "Billboard Top 100 Scraper",
    status: "archived",
    description: "Scraper that pulls weekly Billboard Hot 100 charts and stores historical data.",
    stack: ["Python", "BeautifulSoup", "SQLite"],
    lastUpdated: "2024-11-01",
    overview: "Weekly chart data collected and stored for trend analysis and playlist generation experiments.",
  },
  {
    slug: "csusb-rag-chatbot",
    name: "IT Support RAG Chatbot",
    status: "archived",
    description: "Retrieval-augmented generation chatbot specialized for CSUSB IT support documentation.",
    stack: ["Python", "LangChain", "OpenAI", "FAISS"],
    lastUpdated: "2025-05-01",
    overview: "RAG pipeline over CSUSB IT knowledge base to answer student and staff support queries.",
    lessons: "Document chunking strategy had a larger impact on answer quality than model choice.",
  },
];
