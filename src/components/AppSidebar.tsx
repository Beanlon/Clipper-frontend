"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";

const NAV = [
  {
    href: "/create",
    label: "Create",
    icon: "+",
    match: ["/create", "/scenes", "/result", "/editor"],
  },
  { href: "/library", label: "Library", icon: "▦", match: ["/library"] },
  { href: "/settings", label: "Settings", icon: "⚙", match: ["/settings"] },
] as const;

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-full w-[208px] shrink-0 flex-col border-r border-border bg-bg-sidebar md:flex">
      <Link href="/library" className="flex items-center gap-2.5 px-5 py-5">
        <BrandMark />
        <span className="font-brand text-xl font-extrabold tracking-tight text-text">
          Clipper
        </span>
      </Link>

      <nav aria-label="Main" className="flex flex-1 flex-col gap-1 px-3">
        {NAV.map((item) => {
          const active = item.match.some(
            (path) => pathname === path || pathname.startsWith(`${path}/`),
          );
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "flex items-center gap-3 rounded-lg bg-bg-nav-active px-3 py-2.5 text-sm font-medium text-text"
                  : "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-muted transition hover:bg-bg-panel hover:text-text"
              }
            >
              <span
                className={`flex size-[18px] items-center justify-center text-xs ${active ? "text-accent" : ""}`}
                aria-hidden
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 space-y-2">
        <div className="rounded-lg border border-border bg-bg-app px-3 py-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-text">Device cache</p>
            <span className="text-[10px] text-text-faint">◉</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
            <div className="h-full w-[38%] rounded-full bg-accent" />
          </div>
          <p className="mt-2 text-[10px] text-text-faint">1.2 GB local</p>
        </div>

        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg border border-border p-2.5 transition hover:bg-bg-panel"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent/15 text-xs font-bold text-accent">
            AR
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-text">
              Alex Reyes
            </span>
            <span className="block truncate text-[11px] text-text-muted">
              Whop clipper
            </span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
