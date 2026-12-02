"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/WorkspaceChrome";
import { btnPrimary } from "@/components/ui-bits";
import { MOCK_LIBRARY, type ClipStatus } from "@/lib/local-store";

const FILTERS: Array<"All" | "Draft" | "Processing" | "Ready"> = [
  "All",
  "Draft",
  "Processing",
  "Ready",
];

function statusChip(status: ClipStatus) {
  if (status === "ready") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent backdrop-blur-sm">
        <span className="size-1.5 rounded-full bg-current" />
        Ready
      </span>
    );
  }
  if (status === "processing") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-status-processing/15 px-2 py-0.5 text-[11px] font-semibold text-status-processing backdrop-blur-sm">
        <span className="size-1.5 animate-pulse rounded-full bg-current" />
        Processing
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-panel/90 px-2 py-0.5 text-[11px] font-semibold text-text-muted backdrop-blur-sm">
      <span className="size-1.5 rounded-full bg-current" />
      Draft
    </span>
  );
}

export default function LibraryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const base = { All: MOCK_LIBRARY.length, Draft: 0, Processing: 0, Ready: 0 };
    for (const item of MOCK_LIBRARY) {
      if (item.status === "draft") base.Draft += 1;
      if (item.status === "processing") base.Processing += 1;
      if (item.status === "ready") base.Ready += 1;
    }
    return base;
  }, []);

  const items = useMemo(() => {
    const map: Record<string, ClipStatus | "all"> = {
      All: "all",
      Ready: "ready",
      Processing: "processing",
      Draft: "draft",
    };
    const status = map[filter];
    return MOCK_LIBRARY.filter((i) => {
      const statusOk = status === "all" || i.status === status;
      const q = query.trim().toLowerCase();
      const queryOk =
        !q ||
        i.title.toLowerCase().includes(q) ||
        i.offer.toLowerCase().includes(q) ||
        i.filename.toLowerCase().includes(q);
      return statusOk && queryOk;
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <PageHeader
        title="Library"
        subtitle="Every clip project, grouped by Whop offer. Media stays on this device."
        action={
          <Link href="/create" className={btnPrimary}>
            + New clip
          </Link>
        }
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={
                filter === f
                  ? "rounded-full border border-accent bg-accent/15 px-3.5 py-1.5 text-sm font-medium text-accent"
                  : "rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-medium text-text-muted transition hover:text-text"
              }
            >
              {f}{" "}
              <span className="ml-1 text-xs tabular-nums opacity-70">
                {counts[f]}
              </span>
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects"
          className="w-[180px] rounded-lg border border-border-strong bg-bg-panel px-3 py-2 text-[12px] text-text outline-none placeholder:text-text-faint focus:border-accent"
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((item) => (
          <Link
            key={item.id}
            href={
              item.status === "ready"
                ? "/result"
                : item.status === "draft"
                  ? "/create"
                  : "/scenes"
            }
            className="group flex h-full w-full flex-col justify-start rounded-xl border border-border bg-bg-panel p-2.5 text-left transition hover:border-border-strong hover:bg-bg-panel-raised"
          >
            <div className="relative overflow-hidden rounded-lg bg-bg-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/thumb-long-way.jpg"
                alt=""
                className={`aspect-[9/14] w-full object-cover ${item.status !== "ready" ? "opacity-60" : ""}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2">
                {statusChip(item.status)}
              </span>
              {item.status === "processing" && item.progress != null ? (
                <div className="absolute inset-x-2 bottom-8">
                  <div className="h-1 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-status-processing"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ) : null}
            </div>
            <p className="mt-3 truncate text-xs font-semibold text-accent">
              {item.offer}
            </p>
            <p className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-text">
              {item.title}
            </p>
            <p className="mt-1.5 truncate text-xs text-text-muted">
              {item.sizeLabel} · {item.editedLabel}
            </p>
          </Link>
        ))}

        <Link
          href="/create"
          className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border-strong bg-bg-sidebar px-4 py-8 text-center transition hover:border-accent/50"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-xl text-accent">
            +
          </span>
          <div>
            <p className="text-sm font-semibold text-text">New clip</p>
            <p className="mt-1 text-xs text-text-faint">
              Paste a Whop brief to start
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
