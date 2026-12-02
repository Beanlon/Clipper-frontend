"use client";

import { useState } from "react";
import { formatTimecode } from "@/lib/format";

const WAVE = [28, 52, 74, 44, 88, 62, 35, 92, 68, 48, 82, 40, 76, 58];

export function EditorTimeline({ playhead }: { playhead: number }) {
  const [snap, setSnap] = useState(true);
  const [zoom, setZoom] = useState(48);

  return (
    <section
      className="flex h-56 shrink-0 flex-col border-t border-border bg-editor-chrome sm:h-60"
      aria-label="Timeline"
    >
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
        <div className="flex items-center gap-1 text-[11px] text-text-muted">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 hover:bg-bg-panel hover:text-text"
          >
            <span className="text-accent">✂</span>
            <span className="hidden sm:inline">Split</span>
          </button>
          <button
            type="button"
            className="rounded-md px-2 py-1 hover:bg-bg-panel hover:text-text"
          >
            Mark In
          </button>
          <button
            type="button"
            className="rounded-md px-2 py-1 hover:bg-bg-panel hover:text-text"
          >
            Mark Out
          </button>
          <button
            type="button"
            className="rounded-md px-2 py-1 hover:bg-bg-panel hover:text-text"
          >
            Duplicate
          </button>
          <button
            type="button"
            className="rounded-md px-2 py-1 text-[#e85d4a] hover:bg-bg-panel"
          >
            Delete
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={snap}
            onClick={() => setSnap((s) => !s)}
            className={`rounded-md px-2 py-1 text-[11px] font-medium ${
              snap
                ? "bg-bg-accent-soft text-accent"
                : "text-text-muted hover:text-text"
            }`}
          >
            ⌇ Snap
          </button>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-text-muted">−</span>
            <input
              aria-label="Timeline zoom"
              type="range"
              min={24}
              max={120}
              step={4}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="h-1 w-20 accent-[var(--accent)] sm:w-24"
            />
            <span className="text-[11px] text-text-muted">+</span>
          </div>
          <span className="font-mono-tc hidden text-[11px] text-accent sm:inline">
            {formatTimecode(playhead)}
          </span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="w-20 shrink-0 border-r border-border bg-bg-app/60 sm:w-28">
          <div className="h-7 border-b border-border px-2.5 text-[10px] font-medium leading-7 tracking-wider text-text-muted uppercase">
            Tracks
          </div>
          {[
            ["T1", "Text"],
            ["V1", "Video"],
            ["A1", "Audio"],
          ].map(([code, label]) => (
            <div
              key={code}
              className="flex h-14 items-center gap-1.5 border-b border-border/70 px-2"
            >
              <span className="font-mono-tc text-[10px] font-semibold text-text-muted">
                {code}
              </span>
              <span className="hidden truncate text-xs font-medium text-text sm:inline">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="studio-scroll relative flex-1 overflow-x-auto overflow-y-hidden bg-bg-app/40">
          <div className="relative min-w-[720px]">
            <div className="relative flex h-7 items-end border-b border-border bg-editor-chrome/80 px-1">
              {["0s", "8s", "16s", "24s", "32s"].map((t) => (
                <span
                  key={t}
                  className="font-mono-tc flex-1 text-[10px] text-text-faint"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="relative h-14 border-b border-border/70">
              <div className="absolute top-1.5 bottom-1.5 left-[8%] flex w-[28%] items-center rounded border border-accent/70 bg-bg-accent-soft px-2.5">
                <span className="truncate text-[11px] font-medium text-text">
                  Hook text
                </span>
              </div>
            </div>

            <div className="relative h-14 border-b border-border/70">
              <div className="absolute top-1.5 right-[4%] bottom-1.5 left-[2%] overflow-hidden rounded border border-[#4a6fa8]/70 bg-[#1a2436] ring-2 ring-accent">
                <div
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage: "url(/thumb-long-way.jpg)",
                    backgroundSize: "auto 100%",
                    backgroundRepeat: "repeat-x",
                  }}
                />
                <div className="relative z-10 flex h-full items-center gap-1.5 px-2.5">
                  <span className="truncate text-[11px] font-medium text-text">
                    Founder podcast clip
                  </span>
                  <span className="font-mono-tc shrink-0 text-[10px] text-text-muted">
                    32.0s
                  </span>
                </div>
              </div>
            </div>

            <div className="relative h-14 border-b border-border/70">
              <div className="absolute top-1.5 right-[4%] bottom-1.5 left-[2%] flex items-center gap-[2px] overflow-hidden rounded border border-track-audio/70 bg-[#143028] px-1.5">
                {WAVE.map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] shrink-0 rounded-full bg-track-audio opacity-70"
                    style={{ height: `${h}%` }}
                  />
                ))}
                <span className="ml-2 truncate text-[11px] font-medium text-text">
                  bed_lofi
                </span>
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-y-0 z-30 w-0.5 bg-accent"
              style={{ left: "25%" }}
            >
              <div className="absolute top-0 -left-[5px] h-3 w-3 rounded-b-sm bg-accent shadow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
