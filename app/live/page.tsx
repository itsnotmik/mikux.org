import type { Metadata } from "next";
import Link from "next/link";
import { projects, type ServiceStatus } from "../_data/projects";
import { fetchServiceStatuses } from "../_lib/service-status";

export const metadata: Metadata = { title: "Live" };

const statusLabel: Record<ServiceStatus, string> = {
  online: "online",
  offline: "offline",
  maintenance: "maintenance",
  experimental: "experimental",
};

const statusColor: Record<ServiceStatus, string> = {
  online: "text-green border-green-dim bg-green-dim/20",
  offline: "text-red border-[#7F1D1D] bg-[#7F1D1D]/20",
  maintenance: "text-yellow border-[#713F12] bg-[#713F12]/20",
  experimental: "text-muted border-border bg-panel",
};

const dotColor: Record<ServiceStatus, string> = {
  online: "bg-green",
  offline: "bg-red",
  maintenance: "bg-yellow",
  experimental: "bg-muted",
};

export default async function LivePage() {
  const liveData = await fetchServiceStatuses();

  const services = projects
    .filter((p) => p.service != null)
    .map((p) => {
      const live = liveData[p.slug];
      return {
        ...p,
        service: live
          ? { ...p.service!, ...live }
          : liveData !== undefined && Object.keys(liveData).length > 0
            ? { ...p.service!, status: "offline" as ServiceStatus, version: "—", uptime: "—" }
            : p.service!,
      };
    });

  const online = services.filter((p) => p.service.status === "online");
  const other = services.filter((p) => p.service.status !== "online");
  const ordered = [...online, ...other];

  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-text font-mono">live</h1>
        <p className="text-sm text-muted">Services I actively host and maintain.</p>
      </div>

      {/* Summary bar */}
      <div className="border border-border bg-panel rounded-sm p-4 flex items-center gap-6">
        {(["online", "maintenance", "experimental"] as ServiceStatus[]).map((s) => {
          const count = services.filter((p) => p.service.status === s).length;
          return (
            <div key={s} className="flex items-center gap-2 text-sm">
              <span className={`w-2 h-2 rounded-full ${dotColor[s]}`} />
              <span className={`font-mono ${statusColor[s].split(" ")[0]}`}>{count}</span>
              <span className="text-muted text-xs">{s}</span>
            </div>
          );
        })}
      </div>

      {/* Services table */}
      <div className="border border-border bg-panel rounded-sm overflow-hidden">
        <div className="hidden md:grid grid-cols-[auto_1fr_auto_auto] text-xs font-mono text-muted uppercase tracking-widest border-b border-border px-5 py-3">
          <span className="w-28">status</span>
          <span>service</span>
          <span className="w-20 text-right">uptime</span>
          <span className="w-24 text-right">updated</span>
        </div>
        {ordered.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto_auto] gap-2 md:gap-0 items-center px-5 py-3 border-b border-border last:border-0 hover:bg-bg transition-colors group"
          >
            <div className="w-28 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor[p.service.status]}`} />
              <span className={`text-xs font-mono px-1.5 py-0.5 rounded-sm border ${statusColor[p.service.status]}`}>
                {statusLabel[p.service.status]}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm text-text group-hover:text-amber transition-colors">{p.name}</span>
              <span className="text-xs text-muted">{p.description}</span>
            </div>
            <div className="w-20 flex justify-end">
              {p.service.badges?.uptime
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={p.service.badges.uptime} alt="uptime" className="max-w-36 h-auto rounded-sm" />
                : <span className="text-xs font-mono text-muted">{p.service.uptime}</span>
              }
            </div>
            <span className="w-24 text-right text-xs font-mono text-[#4B5563]">{p.lastUpdated}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
