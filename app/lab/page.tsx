import type { Metadata } from "next";
import { labEntries, type LabStatus } from "../_data/lab";

export const metadata: Metadata = { title: "Lab" };

const statusLabel: Record<LabStatus, string> = {
  concept: "concept",
  research: "research",
  planning: "planning",
  "in-development": "in dev",
};

const statusColor: Record<LabStatus, string> = {
  concept: "text-muted border-border bg-panel",
  research: "text-cyan border-cyan-dim bg-cyan-dim/20",
  planning: "text-amber border-amber-dim bg-amber-dim/20",
  "in-development": "text-green border-green-dim bg-green-dim/20",
};

const groups: { key: LabStatus; label: string }[] = [
  { key: "in-development", label: "In Development" },
  { key: "planning", label: "Planning" },
  { key: "research", label: "Research" },
  { key: "concept", label: "Concepts" },
];

export default function LabPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-text font-mono">lab</h1>
        <p className="text-sm text-muted">Future ideas, active research, and projects in early development.</p>
      </div>

      {groups.map(({ key, label }) => {
        const group = labEntries.filter((e) => e.status === key);
        if (group.length === 0) return null;
        return (
          <section key={key} className="flex flex-col gap-4">
            <h2 className="text-xs font-mono text-muted uppercase tracking-widest border-b border-border pb-2">{label}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.map((entry) => (
                <div key={entry.slug} className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-text">{entry.name}</h3>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-sm border shrink-0 ${statusColor[entry.status]}`}>
                      {statusLabel[entry.status]}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{entry.description}</p>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-mono text-muted">motivation</span>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{entry.motivation}</p>
                  </div>

                  {entry.nextSteps.length > 0 && (
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-mono text-muted">next steps</span>
                      <ul className="flex flex-col gap-1">
                        {entry.nextSteps.map((step, i) => (
                          <li key={i} className="text-xs text-[#94A3B8] flex gap-2">
                            <span className="text-muted shrink-0">—</span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {entry.technologies && entry.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-auto pt-1">
                      {entry.technologies.map((tech) => (
                        <span key={tech} className="text-xs font-mono text-muted border border-border px-1.5 py-0.5 rounded-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
