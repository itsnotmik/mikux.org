import type { Metadata } from "next";
import Link from "next/link";
import { projects, type ProjectStatus } from "../_data/projects";

export const metadata: Metadata = { title: "Projects" };

const statusLabel: Record<ProjectStatus, string> = {
  active: "active",
  completed: "completed",
  deprecated: "deprecated",
  archived: "archived",
  experimental: "experimental",
};

const statusColor: Record<ProjectStatus, string> = {
  active: "text-green border-green-dim bg-green-dim/20",
  completed: "text-cyan border-cyan-dim bg-cyan-dim/20",
  deprecated: "text-red border-[#7F1D1D] bg-[#7F1D1D]/20",
  archived: "text-muted border-border bg-panel",
  experimental: "text-amber border-amber-dim bg-amber-dim/20",
};

const groups: { key: ProjectStatus; label: string }[] = [
  { key: "active", label: "Active" },
  { key: "experimental", label: "Experimental" },
  { key: "completed", label: "Completed" },
  { key: "deprecated", label: "Deprecated" },
  { key: "archived", label: "Archived" },
];

export default function ProjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-text font-mono">projects</h1>
        <p className="text-sm text-muted">A directory of everything I&apos;ve built, what&apos;s running, and what&apos;s done.</p>
      </div>

      {groups.map(({ key, label }) => {
        const group = projects.filter((p) => p.status === key);
        if (group.length === 0) return null;
        return (
          <section key={key} className="flex flex-col gap-4">
            <h2 className="text-xs font-mono text-muted uppercase tracking-widest border-b border-border pb-2">{label}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.map((project) => {
                const publicUrl = project.demo ?? project.service?.url;
                return (
                  <div key={project.slug} className="relative border border-border bg-panel rounded-sm hover:border-amber/40 transition-colors group p-5 flex flex-col gap-3">
                    <Link href={`/projects/${project.slug}`} className="absolute inset-0" aria-label={project.name} />
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-text group-hover:text-amber transition-colors">{project.name}</h3>
                      <span className={`text-xs font-mono px-2 py-0.5 rounded-sm border shrink-0 ${statusColor[project.status]}`}>
                        {statusLabel[project.status]}
                      </span>
                    </div>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{project.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-1">
                      <div className="flex flex-wrap gap-1">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span key={tech} className="text-xs font-mono text-muted border border-border px-1.5 py-0.5 rounded-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 shrink-0 relative z-10">
                        {publicUrl && (
                          <a href={publicUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-amber hover:text-text transition-colors">↗ live</a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-cyan hover:text-text transition-colors">↗ github</a>
                        )}
                        <span className="text-xs font-mono text-[#4B5563]">{project.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </main>
  );
}
