import Link from "next/link";
import Image from "next/image";
import { projects } from "./_data/projects";
import { labEntries } from "./_data/lab";

const statusDot: Record<string, string> = {
  online: "bg-green",
  offline: "bg-red",
  maintenance: "bg-yellow",
  experimental: "bg-muted",
};

export default function Home() {
  const activeProjects = projects.filter((p) => p.status === "active").length;
  const onlineServices = projects.filter((p) => p.service?.status === "online").length;
  const experimentCount = labEntries.length;
  const liveServices = projects.filter((p) => p.service?.status === "online").slice(0, 3);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10 grid gap-6">

      {/* Top row: identity + metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Identity panel */}
        <div className="md:col-span-2 border border-border bg-panel rounded-sm px-6 pt-6 pb-4">
          <div className="flex gap-5">
            <Image
              src="/profile.jpg"
              alt="Profile photo"
              width={96}
              height={96}
              className="rounded-sm object-cover shrink-0 self-stretch"
              priority
            />
            <div className="flex flex-col gap-3 flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h1 className="text-2xl font-bold text-text tracking-tight">Michael Clement</h1>
                  <p className="font-mono text-amber text-sm mt-1">software developer · builder · experimenter</p>
                </div>
                <span className="flex items-center gap-1.5 text-xs font-mono text-green border border-green-dim bg-green-dim/30 px-2 py-1 rounded-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-green inline-block animate-pulse" />
                  available
                </span>
              </div>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                CS graduate (M.S. + B.S., Cal State San Bernardino) with a background in machine learning,
                full-stack development, and cybersecurity. My graduate research applied Graph Convolutional
                Neural Networks to water treatment systems under a US National Alliance for Water Innovation
                grant. Outside of work I build small hobby projects — mostly to explore ideas and stay sharp.
              </p>
              <div className="flex gap-3 mt-auto pt-1 pb-2">
                <Link href="/projects" className="px-3 py-1.5 text-xs font-mono bg-amber text-bg rounded-sm hover:bg-[#FBBF24] transition-colors font-semibold">
                  projects
                </Link>
                <Link href="/work" className="px-3 py-1.5 text-xs font-mono border border-border text-[#94A3B8] rounded-sm hover:text-text hover:border-muted transition-colors">
                  resume
                </Link>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-border mt-1">
            <a href="mailto:michael@mikux.org" className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-sm border border-border bg-bg text-muted hover:border-amber/50 hover:text-amber transition-colors">
              <span className="text-[#4B5563]">email</span>
              <span>michael@mikux.org</span>
            </a>
            <a href="https://github.com/itsnotmik" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-sm border border-border bg-bg text-muted hover:border-amber/50 hover:text-amber transition-colors">
              <span className="text-[#4B5563]">github</span>
              <span>github.com/itsnotmik</span>
            </a>
            <span className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-sm border border-border bg-bg text-muted">
              <span className="text-[#4B5563]">location</span>
              <span>California, USA</span>
            </span>
          </div>
        </div>

        {/* Metrics */}
        <div className="border border-border bg-panel rounded-sm p-6 flex flex-col gap-4">
          <h2 className="text-xs font-mono text-muted uppercase tracking-widest">metrics</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "active projects", value: activeProjects, color: "text-cyan" },
              { label: "live services", value: onlineServices, color: "text-green" },
              { label: "experiments", value: experimentCount, color: "text-amber" },
              { label: "years developing", value: "5+", color: "text-text" },
            ].map(({ label, value, color }) => (
              <div key={label}>
                <div className={`text-2xl font-bold font-mono ${color}`}>{value}</div>
                <div className="text-xs text-muted mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: live services + quick nav */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Live services preview */}
        <div className="md:col-span-2 border border-border bg-panel rounded-sm p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono text-muted uppercase tracking-widest">live services</h2>
            <Link href="/live" className="text-xs font-mono text-muted hover:text-amber transition-colors">
              view all →
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {liveServices.map((p) => (
              <div key={p.slug} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${statusDot[p.service!.status]}`} />
                  <span className="text-sm text-text">{p.name}</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-muted">
                  <span>v{p.service!.version}</span>
                  <span>{p.service!.uptime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick navigation */}
        <div className="border border-border bg-panel rounded-sm p-6 flex flex-col gap-3">
          <h2 className="text-xs font-mono text-muted uppercase tracking-widest">navigate</h2>
          <div className="flex flex-col gap-2">
            {[
              { href: "/projects", label: "Projects", sub: "portfolio & source" },
              { href: "/live", label: "Live", sub: "hosted services" },
              { href: "/lab", label: "Lab", sub: "ideas & research" },
              { href: "/resume", label: "Resume", sub: "experience & skills" },
            ].map(({ href, label, sub }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between px-3 py-2 border border-border rounded-sm hover:border-amber/50 hover:bg-bg transition-all group"
              >
                <div>
                  <div className="text-sm text-text group-hover:text-amber transition-colors font-mono">{label}</div>
                  <div className="text-xs text-muted">{sub}</div>
                </div>
                <span className="text-muted group-hover:text-amber transition-colors text-xs">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

    </main>
  );
}
