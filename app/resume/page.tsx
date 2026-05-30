import type { Metadata } from "next";

export const metadata: Metadata = { title: "Resume" };

const experience = [
  {
    position: "Software Engineer",
    org: "Clutch Computer LLC",
    type: "Contract",
    range: "Nov 2025 — Present",
    points: [
      "Developing and maintaining full-stack desktop and web applications",
      "Building and owning features across the entire stack using React, Electron, TypeScript, and Python",
      "Implementing new and unique AI solutions",
    ],
  },
  {
    position: "Full-stack Developer",
    org: "The AI Horizon",
    type: "Freelance",
    range: "Jun 2025 — May 2026",
    points: [
      "Developed and deployed major rebrand of website along with backend infrastructure",
      "Transitioned website to a Next.js React framework",
      "Built AWS EC2 instance to serve as server infrastructure for handling backend capabilities",
      "Assisted in development of machine learning models to scrape, process, and display crucial information from compiled resources",
    ],
  },
  {
    position: "Graduate Research Assistant",
    org: "California State University-San Bernardino",
    type: "Research",
    range: "Jan 2024 — May 2025",
    points: [
      "Developed a Graph Convolutional Neural Network model with attention mechanism (GATConv) for forecasting multi-modal operational performance of a wellhead reverse osmosis water treatment and desalination system",
      "Utilized GATConv models to discern causal relationships among multiple sensors for robust prediction and fault detection",
      "Carried out comprehensive model development pipeline including data acquisition, cleaning, validation, and causal relationship identification",
    ],
  },
  {
    position: "Undergraduate Research Assistant",
    org: "California State University-San Bernardino",
    type: "Research",
    range: "Jan 2023 — May 2025",
    points: [
      "Organized a team of five students to develop a large-scale nanomaterial information database",
      "Administered private GitHub repository with branch protections and rulesets",
      "Led weekly group and individual meetings to share progress and foster a team-focused environment",
      "Used Linux CLI to write and modify Python, PHP, and JS files hosted on an AWS EC2 instance",
    ],
  },
  {
    position: "Director & Website Manager",
    org: "DC Travelball Tournaments",
    type: "Part-time",
    range: "2018 — Jun 2023",
    points: [
      "Organized and optimized schedules for 10–15 employees ensuring smooth event execution",
      "Developed and maintained a high-traffic website averaging over 100,000 yearly visitors",
      "Created and executed email newsletters reaching over 5,000 subscribers",
      "Managed customer payments and up to $10,000 in cash with accurate financial records",
    ],
  },
];

const education = [
  {
    institution: "California State University-San Bernardino",
    degree: "Master of Science, Computer Science",
    range: "Jan 2024 — May 2025",
    notes: "US National Alliance for Water Innovation funded project. Developed machine learning models for a wellhead reverse osmosis water treatment and desalination system.",
    activities: ["Graduate Research Assistant", "Cybersecurity Intelligence and Security Organization Club"],
  },
  {
    institution: "California State University-San Bernardino",
    degree: "Bachelor of Science, Computer Science",
    range: "Aug 2020 — Dec 2023",
    notes: "Large-scale nanomaterial information database. Developed and deployed features for machine learning models and toxicity screenings.",
    activities: ["Undergraduate Research Assistant"],
  },
];

const skills: Record<string, string[]> = {
  "Languages": ["TypeScript", "JavaScript", "Go", "Python", "Bash"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Electron"],
  "Backend": ["Node.js", "Go (net/http)", "REST APIs", "FastAPI"],
  "AI / ML": ["PyTorch", "scikit-learn", "LangChain", "Anthropic SDK", "OpenAI API"],
  "Infrastructure": ["Docker", "Nginx", "Linux", "Cloudflare", "AWS EC2"],
  "Databases": ["PostgreSQL", "SQLite", "Redis", "FAISS"],
  "Tools": ["Git", "GitHub Actions", "VS Code", "Neovim"],
};

const typeColor: Record<string, string> = {
  Contract: "text-amber border-amber-dim bg-amber-dim/20",
  Freelance: "text-cyan border-cyan-dim bg-cyan-dim/20",
  Research: "text-green border-green-dim bg-green-dim/20",
  "Part-time": "text-muted border-border bg-panel",
};

export default function WorkPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-10">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold text-text font-mono">resume</h1>
          <p className="text-sm text-muted">Experience, education, and technical skills.</p>
        </div>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-3 py-1.5 text-xs font-mono bg-amber text-bg rounded-sm hover:bg-[#FBBF24] transition-colors font-semibold"
        >
          ↓ download resume
        </a>
      </div>

      {/* Experience */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-mono text-muted uppercase tracking-widest border-b border-border pb-2">experience</h2>
        <div className="flex flex-col gap-4">
          {experience.map((role) => (
            <div key={role.position + role.org} className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="text-sm font-semibold text-text">{role.position}</div>
                  <div className="text-xs text-amber font-mono">{role.org}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded-sm border ${typeColor[role.type] ?? "text-muted border-border bg-panel"}`}>
                    {role.type}
                  </span>
                  <span className="text-xs font-mono text-muted">{role.range}</span>
                </div>
              </div>
              <ul className="flex flex-col gap-1.5">
                {role.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                    <span className="text-muted shrink-0 mt-0.5">—</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-mono text-muted uppercase tracking-widest border-b border-border pb-2">education</h2>
        <div className="flex flex-col gap-4">
          {education.map((edu) => (
            <div key={edu.degree} className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-text">{edu.degree}</div>
                  <div className="text-xs text-amber font-mono mt-0.5">{edu.institution}</div>
                </div>
                <span className="text-xs font-mono text-muted shrink-0">{edu.range}</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{edu.notes}</p>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-mono text-muted">activities &amp; societies</span>
                <div className="flex flex-wrap gap-1.5">
                  {edu.activities.map((a) => (
                    <span key={a} className="text-xs font-mono text-muted border border-border px-2 py-0.5 rounded-sm">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-mono text-muted uppercase tracking-widest border-b border-border pb-2">skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="border border-border bg-panel rounded-sm p-4 flex flex-col gap-3">
              <h3 className="text-xs font-mono text-muted">{category}</h3>
              <div className="flex flex-wrap gap-1.5">
                {items.map((skill) => (
                  <span key={skill} className="text-xs font-mono text-text border border-border px-2 py-0.5 rounded-sm hover:border-amber/40 hover:text-amber transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
