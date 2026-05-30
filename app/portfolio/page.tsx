import type { Metadata } from "next";
import { portfolio } from "../_data/portfolio";

export const metadata: Metadata = { title: "Portfolio" };

const typeColor: Record<string, string> = {
  Contract: "text-amber border-amber-dim bg-amber-dim/20",
  Freelance: "text-cyan border-cyan-dim bg-cyan-dim/20",
  "Part-time": "text-muted border-border bg-panel",
};

export default function PortfolioPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-text font-mono">portfolio</h1>
        <p className="text-sm text-muted">Professional work and client projects.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolio.map((item) => (
          <div key={item.slug} className="border border-border bg-panel rounded-sm flex flex-col overflow-hidden group hover:border-amber/40 transition-colors">

            {/* Screenshot / placeholder */}
            <div className="w-full aspect-video bg-bg border-b border-border flex items-center justify-center">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-mono text-muted">no preview</span>
              )}
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-text group-hover:text-amber transition-colors">{item.title}</h2>
                  <p className="text-xs font-mono text-amber mt-0.5">{item.org}</p>
                </div>
                <span className={`text-xs font-mono px-2 py-0.5 rounded-sm border shrink-0 ${typeColor[item.type] ?? "text-muted border-border bg-panel"}`}>
                  {item.type}
                </span>
              </div>

              <p className="text-xs text-[#94A3B8] leading-relaxed">{item.description}</p>

              <ul className="flex flex-col gap-1">
                {item.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                    <span className="text-muted shrink-0 mt-0.5">—</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                <div className="flex flex-wrap gap-1">
                  {item.stack.map((tech) => (
                    <span key={tech} className="text-xs font-mono text-muted border border-border px-1.5 py-0.5 rounded-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-amber hover:text-text transition-colors shrink-0 ml-3"
                  >
                    ↗ visit
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
