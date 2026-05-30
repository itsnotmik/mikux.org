import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type ProjectStatus, type ServiceStatus } from "../../_data/projects";

const projectStatusColor: Record<ProjectStatus, string> = {
  active: "text-green border-green-dim bg-green-dim/20",
  completed: "text-cyan border-cyan-dim bg-cyan-dim/20",
  archived: "text-muted border-border bg-panel",
  experimental: "text-amber border-amber-dim bg-amber-dim/20",
};

const serviceStatusColor: Record<ServiceStatus, string> = {
  online: "text-green border-green-dim bg-green-dim/20",
  offline: "text-red border-[#7F1D1D] bg-[#7F1D1D]/20",
  maintenance: "text-yellow border-[#713F12] bg-[#713F12]/20",
  experimental: "text-muted border-border bg-panel",
};

const dotColor: Record<ServiceStatus, string> = {
  online: "bg-green animate-pulse",
  offline: "bg-red",
  maintenance: "bg-yellow",
  experimental: "bg-muted",
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { service } = project;

  return (
    <main className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-8">

      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 text-xs font-mono text-muted">
          <Link href="/projects" className="hover:text-amber transition-colors">projects</Link>
          {service && (
            <>
              <span>/</span>
              <Link href="/live" className="hover:text-amber transition-colors">live</Link>
            </>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1">
          {service && <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColor[service.status]}`} />}
          <h1 className="text-2xl font-bold text-text">{project.name}</h1>
          <span className={`text-xs font-mono px-2 py-0.5 rounded-sm border ${projectStatusColor[project.status]}`}>
            {project.status}
          </span>
          {service && (
            <span className={`text-xs font-mono px-2 py-0.5 rounded-sm border ${serviceStatusColor[service.status]}`}>
              {service.status}
            </span>
          )}
        </div>
        <p className="text-sm text-[#94A3B8]">{project.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Main content */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {project.overview && (
            <section className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-2">
              <h2 className="text-xs font-mono text-muted uppercase tracking-widest">overview</h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{project.overview}</p>
            </section>
          )}
          {project.challenges && (
            <section className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-2">
              <h2 className="text-xs font-mono text-muted uppercase tracking-widest">challenges</h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{project.challenges}</p>
            </section>
          )}
          {project.lessons && (
            <section className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-2">
              <h2 className="text-xs font-mono text-muted uppercase tracking-widest">lessons learned</h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{project.lessons}</p>
            </section>
          )}
          {service?.changelog && service.changelog.length > 0 && (
            <section className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-3">
              <h2 className="text-xs font-mono text-muted uppercase tracking-widest">changelog</h2>
              <ul className="flex flex-col gap-2">
                {service.changelog.map((entry, i) => (
                  <li key={i} className="text-sm text-[#94A3B8] font-mono border-l-2 border-border pl-3">
                    {entry}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">

          {/* Live status — only shown for hosted services */}
          {service && (
            <div className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-4">
              <h2 className="text-xs font-mono text-muted uppercase tracking-widest">service</h2>
              {service.badges ? (
                <div className="flex flex-col gap-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={service.badges.status} alt="status badge" className="w-full max-w-24 h-auto rounded-sm" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={service.badges.uptime} alt="uptime badge" className="w-full max-w-36 h-auto rounded-sm" />
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {[
                    { label: "status", value: service.status },
                    { label: "uptime", value: service.uptime },
                    { label: "version", value: `v${service.version}` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-0.5">
                      <span className="text-xs font-mono text-muted">{label}</span>
                      <span className="text-sm font-mono text-text">{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-4">
            <h2 className="text-xs font-mono text-muted uppercase tracking-widest">stack</h2>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="text-xs font-mono text-muted border border-border px-2 py-0.5 rounded-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-3">
            <h2 className="text-xs font-mono text-muted uppercase tracking-widest">links</h2>
            <div className="flex flex-col gap-2">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="text-xs font-mono text-cyan hover:text-text transition-colors">
                  ↗ github
                </a>
              )}
              {(project.demo ?? service?.url) && (
                <a href={project.demo ?? service!.url} target="_blank" rel="noopener noreferrer"
                  className="text-xs font-mono text-amber hover:text-text transition-colors">
                  ↗ live
                </a>
              )}
              {!project.github && !project.demo && !service?.url && (
                <span className="text-xs font-mono text-muted">no public links</span>
              )}
            </div>
          </div>

          <div className="border border-border bg-panel rounded-sm p-5 flex flex-col gap-2">
            <h2 className="text-xs font-mono text-muted uppercase tracking-widest">last updated</h2>
            <span className="text-sm font-mono text-text">{project.lastUpdated}</span>
          </div>

        </div>
      </div>
    </main>
  );
}
