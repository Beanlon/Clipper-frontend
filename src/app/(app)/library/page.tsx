"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { WorkspaceTopBar } from "@/components/WorkspaceChrome";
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
      <span className="rounded-md bg-bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-status-ready">
        Ready
      </span>
    );
  }
  if (status === "processing") {
    return (
      <span className="rounded-md bg-[#0B1E33] px-2 py-0.5 text-[10px] font-semibold text-status-processing">
        Processing
      </span>
    );
  }
  return (
    <span className="rounded-md bg-[#1A1F24] px-2 py-0.5 text-[10px] font-semibold text-status-draft">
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
        i.filename.toLowerCase().includes(q);
      return statusOk && queryOk;
    });
  }, [filter, query]);

  return (
    <>
      <WorkspaceTopBar crumb="Library" />
      <div className="flex-1 px-8 py-7">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-brand text-[30px] font-bold text-text">
              Your library
            </h1>
            <p className="mt-1.5 text-[14px] text-text-muted">
              Big ideas. Short clips. All on this device.
            </p>
          </div>
          <Link
            href="/create"
            className="rounded-xl bg-accent px-4 py-2.5 text-[13px] font-semibold text-accent-ink transition hover:brightness-110"
          >
            + Create a clip
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={
                  filter === f
                    ? "rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink"
                    : "rounded-full border border-border-strong bg-bg-panel px-3 py-1.5 text-xs text-text-muted"
                }
              >
                {f} ({counts[f]})
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects"
              className="w-[180px] rounded-xl border border-border-strong bg-bg-panel px-3 py-2 text-[12px] text-text outline-none placeholder:text-text-faint focus:border-accent"
            />
            <button
              type="button"
              className="rounded-xl border border-border-strong bg-bg-panel px-3 py-2 text-[12px] text-text-muted"
            >
              Edited recently ▾
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.id}
              href={
                item.status === "ready"
                  ? "/result"
                  : item.status === "draft"
                    ? "/scenes"
                    : "/scenes"
              }
              className="group overflow-hidden rounded-2xl border border-border bg-bg-panel transition hover:border-border-strong"
            >
              <div className="relative aspect-[9/14] overflow-hidden bg-bg-stage">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/thumb-long-way.jpg"
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 right-3">{statusChip(item.status)}</div>
                <div className="absolute right-3 bottom-14 left-3">
                  <p className="text-[18px] font-bold leading-tight text-white [text-shadow:0_2px_10px_#000]">
                    {item.captionOverlay}
                  </p>
                </div>
                {item.status === "processing" && item.progress != null && (
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="mb-1 text-[10px] text-white/80">
                      {item.progressLabel}
                    </p>
                    <div className="h-1 overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full rounded-full bg-status-processing"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-3.5">
                <p className="text-[13px] font-semibold text-text">{item.title}</p>
                <p className="mt-1 text-[11px] text-text-muted">
                  {item.editedLabel} · {item.sizeLabel}
                </p>
              </div>
            </Link>
          ))}

          <Link
            href="/create"
            className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border-strong bg-bg-sidebar px-4 py-8 text-center transition hover:border-accent/50"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-lg text-text-muted">
              +
            </span>
            <div>
              <p className="text-[13px] font-semibold text-text">No clips yet</p>
              <p className="mt-1 text-[11px] text-text-faint">
                Start a local generation
              </p>
            </div>
            <span className="rounded-lg bg-accent px-3 py-1.5 text-[12px] font-semibold text-accent-ink">
              + Create
            </span>
          </Link>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-bg-panel px-5 py-4">
          <p className="text-[13px] font-semibold text-text">
            A library, not a cloud drive.
          </p>
          <p className="mt-1 max-w-3xl text-[12px] text-text-muted">
            Project metadata syncs across devices. Source files and exports stay
            on the device where you saved them.
          </p>
          <p className="mt-3 text-[10px] font-semibold tracking-[0.12em] text-text-faint uppercase">
            This device: {MOCK_LIBRARY.length} projects available
          </p>
        </div>
      </div>
    </>
  );
}
