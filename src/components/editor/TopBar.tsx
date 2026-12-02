"use client";

import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { IconDownload, IconRedo, IconUndo } from "@/components/editor/icons";
import { type AspectRatio, RATIOS } from "@/lib/editor-demo";
import { formatTimecode } from "@/lib/format";

type TopBarProps = {
  title: string;
  aspectRatio: AspectRatio;
  totalDuration: number;
  onAspectRatioChange: (ratio: AspectRatio) => void;
};

export function TopBar({
  title,
  aspectRatio,
  totalDuration,
  onAspectRatioChange,
}: TopBarProps) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border bg-editor-chrome px-2.5 sm:px-3.5">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link
          href="/result"
          className="shrink-0 text-sm text-text-muted hover:text-text"
          aria-label="Back to result"
        >
          ←
        </Link>
        <div className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-text">
          <BrandMark className="size-7" />
          <span className="hidden sm:inline">Cutline</span>
          <span className="hidden rounded-full bg-bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent md:inline">
            Clipper
          </span>
        </div>
        <span className="hidden h-4 w-px bg-border sm:inline-block" />
        <input
          aria-label="Project title"
          defaultValue={title}
          className="h-7 w-full min-w-0 max-w-40 border border-transparent bg-transparent px-1.5 text-xs font-medium text-text outline-none hover:border-border focus:border-accent focus:bg-bg-app sm:max-w-52"
        />
        <span className="hidden font-mono-tc text-[11px] text-text-muted lg:inline">
          {formatTimecode(totalDuration).slice(0, 5)}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
        <div
          className="hidden items-center rounded-full border border-border bg-bg-app p-0.5 md:flex"
          role="group"
          aria-label="Aspect ratio"
        >
          {RATIOS.map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => onAspectRatioChange(ratio)}
              className={
                aspectRatio === ratio
                  ? "rounded-full bg-text px-2.5 py-0.5 text-[11px] font-medium text-bg-app"
                  : "rounded-full px-2.5 py-0.5 text-[11px] font-medium text-text-muted hover:text-text"
              }
            >
              {ratio}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-panel hover:text-text"
            aria-label="Undo"
          >
            <IconUndo />
          </button>
          <button
            type="button"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-panel hover:text-text"
            aria-label="Redo"
          >
            <IconRedo />
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-text px-3 text-xs font-semibold text-bg-app hover:brightness-110 sm:px-4"
        >
          <IconDownload size={14} />
          <span className="hidden sm:inline">Export Clip</span>
          <span className="sm:hidden">Export</span>
        </button>
      </div>
    </header>
  );
}
