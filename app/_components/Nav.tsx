"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/live", label: "live" },
  { href: "/lab", label: "lab" },
  { href: "/resume", label: "resume" },

  { href: "/portfolio", label: "portfolio" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border bg-bg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm text-amber hover:text-[#FBBF24] transition-colors"
        >
          mikux.org
        </Link>
        <nav className="flex items-center gap-1">
          {links.map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
                  active
                    ? "text-amber bg-panel border border-border"
                    : "text-muted hover:text-text hover:bg-panel"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
