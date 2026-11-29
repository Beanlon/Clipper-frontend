"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/create", label: "Create", icon: "+" },
  { href: "/library", label: "Library", icon: "▦" },
  { href: "/settings", label: "Settings", icon: "⚙" },
] as const;

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-[220px] shrink-0 flex-col border-r border-border bg-bg-sidebar">
      <div className="px-5 pb-4 pt-5">
        <Link href="/create" className="font-brand text-xl font-bold text-text">
          Clipper
        </Link>
        <p className="mt-3 text-[10px] font-semibold tracking-[0.14em] text-text-faint uppercase">
          Your workspace
        </p>
      </div>

      <nav className="flex flex-col gap-1 px-2.5">
        {NAV.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                active
                  ? "flex items-center gap-2.5 rounded-xl bg-bg-nav-active px-3 py-2.5 text-[13px] font-semibold text-accent"
                  : "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] text-text-muted transition hover:bg-bg-panel hover:text-text"
              }
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-md text-xs ${active ? "bg-accent text-accent-ink" : "bg-bg-app text-text-muted"}`}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3 p-3.5">
        <div className="rounded-xl border border-border bg-bg-app px-3 py-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-text">Device workspace</p>
            <span className="text-[10px] text-text-faint">◉</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
            <div className="h-full w-[38%] rounded-full bg-accent" />
          </div>
          <p className="mt-2 text-[10px] text-text-faint">1.2 GB local cache</p>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-bg-app px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-accent-soft text-[11px] font-bold text-accent">
            AR
          </div>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-text">
              Alex Reyes
            </p>
            <p className="truncate text-[10px] text-text-faint">
              Personal workspace
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
