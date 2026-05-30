export type LabStatus = "concept" | "research" | "planning" | "in-development";

export interface LabEntry {
  slug: string;
  name: string;
  status: LabStatus;
  description: string;
  motivation: string;
  nextSteps: string[];
  technologies?: string[];
  createdAt: string;
}

export const labEntries: LabEntry[] = [
  {
    slug: "terminal-portfolio",
    name: "Terminal Portfolio",
    status: "planning",
    description: "An interactive terminal emulator embedded in the browser as an alternative navigation layer for this site.",
    motivation: "Most developer portfolios look the same. A real terminal interface would be both memorable and functionally useful for developer visitors.",
    nextSteps: [
      "Design command set (ls, cat, cd, help)",
      "Build xterm.js integration",
      "Wire commands to real site data",
    ],
    technologies: ["xterm.js", "TypeScript", "Next.js"],
    createdAt: "2026-05-01",
  },
  {
    slug: "ai-commit-helper",
    name: "AI Commit Helper",
    status: "in-development",
    description: "CLI tool that generates conventional commit messages from git diffs using a local LLM.",
    motivation: "Writing good commit messages is tedious. A local model keeps it private and fast.",
    nextSteps: [
      "Test with Ollama and llama3",
      "Add conventional commit format enforcement",
      "Publish as npm package",
    ],
    technologies: ["Go", "Ollama", "llama3"],
    createdAt: "2026-04-10",
  },
  {
    slug: "public-api",
    name: "Public Developer API",
    status: "concept",
    description: "A public REST API exposing site data — projects, services, activity — for external integrations.",
    motivation: "Would allow embedding project status in READMEs, other tools, and dashboards without scraping.",
    nextSteps: [
      "Define OpenAPI schema",
      "Choose rate limiting strategy",
    ],
    technologies: ["Next.js Route Handlers", "TypeScript"],
    createdAt: "2026-03-15",
  },
  {
    slug: "dependency-graph",
    name: "Project Dependency Visualizer",
    status: "concept",
    description: "Interactive graph showing relationships between projects, shared libraries, and services.",
    motivation: "As the number of personal projects grows, understanding what depends on what becomes valuable.",
    nextSteps: [
      "Research D3 vs Cytoscape for graph rendering",
      "Define dependency schema",
    ],
    technologies: ["D3.js", "TypeScript"],
    createdAt: "2026-02-20",
  },
  {
    slug: "rss-reader",
    name: "Minimal RSS Reader",
    status: "research",
    description: "Self-hosted RSS reader focused on developer blogs and technical feeds, with a terminal-inspired UI.",
    motivation: "Existing RSS readers are either too bloated or lack the aesthetic I want.",
    nextSteps: [
      "Survey existing open source options",
      "Determine if build vs fork is better",
    ],
    technologies: ["Go", "SQLite", "HTMX"],
    createdAt: "2026-01-05",
  },
  {
    slug: "homelab-v2",
    name: "Homelab v2",
    status: "planning",
    description: "Full rebuild of the homelab stack with Kubernetes, proper secrets management, and GitOps.",
    motivation: "Current homelab is a tangled mess of Docker Compose files. GitOps would make changes auditable and reproducible.",
    nextSteps: [
      "Evaluate k3s vs k0s for single-node",
      "Set up Flux or ArgoCD",
      "Migrate services one by one",
    ],
    technologies: ["k3s", "Flux", "Helm", "Vault"],
    createdAt: "2026-05-20",
  },
];
