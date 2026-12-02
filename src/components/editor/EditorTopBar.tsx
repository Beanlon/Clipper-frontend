"use client";

import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const RATIOS = ["9:16", "16:9", "1:1"] as const;

export function EditorTopBar({
  title,
  ratio,
  onRatioChange,
}: {
  title: string;
  ratio: (typeof RATIOS)[number];
  onRatioChange: (ratio: (typeof RATIOS)[number]) => void;
}) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border bg-editor-chrome px-3">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link
          href="/result"
          className="rounded-md px-1.5 py-1 text-sm text-text-muted hover:bg-bg-panel hover:text-text"
          aria-label="Back to result"
        >
          ←
        </Link>
        <BrandMark className="size-7" />
        <span className="hidden text-sm font-bold tracking-tight sm:inline">
          Clipper
        </span>
        <span className="hidden rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent md:inline">
          Studio
        </span>
        <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" />
        <span className="truncate text-[13px] font-medium text-text">{title}</span>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <div
          className="hidden items-center rounded-full border border-border bg-bg-app p-0.5 md:flex"
          role="group"
          aria-label="Aspect ratio"
        >
          {RATIOS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onRatioChange(r)}
              className={
                ratio === r
                  ? "rounded-full bg-text px-2.5 py-0.5 text-[11px] font-medium text-bg-app"
                  : "rounded-full px-2.5 py-0.5 text-[11px] font-medium text-text-muted hover:text-text"
              }
            >
              {r}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="rounded-md px-2 py-1.5 text-xs text-text-muted hover:bg-bg-panel hover:text-text"
        >
          Undo
        </button>
        <button
          type="button"
          className="rounded-md px-2 py-1.5 text-xs text-text-muted hover:bg-bg-panel hover:text-text"
        >
          Redo
        </button>
        <button
          type="button"
          className="rounded-full bg-text px-3.5 py-1.5 text-xs font-semibold text-bg-app hover:brightness-110 sm:px-4"
        >
          Export Clip
        </button>
      </div>
    </header>
  );
}
