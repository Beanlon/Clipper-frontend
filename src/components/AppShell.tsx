"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/AppSidebar";
import { BrandMark } from "@/components/BrandMark";
import { FlowBar } from "@/components/WorkspaceChrome";

const MOBILE_NAV = [
  { href: "/create", label: "Create", icon: "+", match: ["/create", "/scenes", "/result", "/editor"] },
  { href: "/library", label: "Library", icon: "▦", match: ["/library"] },
  { href: "/settings", label: "Settings", icon: "⚙", match: ["/settings"] },
] as const;

function flowStepFromPath(pathname: string) {
  if (pathname.startsWith("/login")) return "login" as const;
  if (pathname.startsWith("/create")) return "create" as const;
  if (pathname.startsWith("/scenes")) return "scenes" as const;
  if (pathname.startsWith("/result")) return "result" as const;
  if (pathname.startsWith("/editor")) return "editor" as const;
  if (pathname.startsWith("/settings")) return "settings" as const;
  return "library" as const;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const step = flowStepFromPath(pathname);
  const hideChrome = pathname.startsWith("/editor");

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-bg-app text-text">
      {!hideChrome ? <AppSidebar /> : null}
      <div className="flex min-w-0 flex-1 flex-col">
        {!hideChrome ? (
          <header className="flex h-11 shrink-0 items-center gap-3 border-b border-border bg-bg-sidebar px-4">
            <Link href="/library" className="flex items-center gap-2 md:hidden">
              <BrandMark className="size-6" />
              <span className="font-brand text-base font-extrabold">Clipper</span>
            </Link>
            <FlowBar step={step} className="min-w-0 flex-1" />
            <span className="hidden shrink-0 rounded border border-border-strong px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-text-muted uppercase lg:inline">
              Sample prototype
            </span>
          </header>
        ) : null}
        <main
          className={
            hideChrome
              ? "flex min-h-0 flex-1 flex-col overflow-hidden"
              : "studio-scroll min-h-0 flex-1 overflow-y-auto"
          }
        >
          {children}
        </main>
        {!hideChrome ? (
          <nav
            aria-label="Main mobile"
            className="grid shrink-0 grid-cols-3 border-t border-border bg-bg-sidebar md:hidden"
          >
            {MOBILE_NAV.map((item) => {
              const active = item.match.some(
                (path) => pathname === path || pathname.startsWith(`${path}/`),
              );
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center gap-1 py-2 text-[11px] font-medium ${
                    active ? "text-accent" : "text-text-muted"
                  }`}
                >
                  <span className="text-base" aria-hidden>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </div>
    </div>
  );
}
