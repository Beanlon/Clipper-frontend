"use client";

import { useState } from "react";
import { formatTimecode } from "@/lib/format";

const REFRAMES = ["Face Track", "Fit + Blur", "Split Cam"] as const;

export function PreviewStage({
  ratio,
  playing,
  onTogglePlay,
  playhead,
  duration,
  captionsOn,
  onToggleCaptions,
  activeWord,
}: {
  ratio: "9:16" | "16:9" | "1:1";
  playing: boolean;
  onTogglePlay: () => void;
  playhead: number;
  duration: number;
  captionsOn: boolean;
  onToggleCaptions: () => void;
  activeWord: string;
}) {
  const [reframe, setReframe] = useState<(typeof REFRAMES)[number]>("Face Track");
  const [safeZones, setSafeZones] = useState(false);

  const aspectClass =
    ratio === "9:16"
      ? "aspect-[9/16] h-full max-h-full w-auto"
      : ratio === "1:1"
        ? "aspect-square h-full max-h-full w-auto"
        : "aspect-video w-full max-w-full max-h-full";

  return (
    <section
      className="flex min-h-0 min-w-0 flex-1 flex-col border-r border-border bg-bg-stage"
      aria-label="Video preview"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-editor-chrome/80 px-3 py-1.5">
        <div
          className="flex items-center gap-1 rounded-full border border-border bg-bg-app p-0.5"
          role="group"
          aria-label="Reframe mode"
        >
          {REFRAMES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setReframe(mode)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                reframe === mode
                  ? "bg-text text-bg-app"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-pressed={captionsOn}
            onClick={onToggleCaptions}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              captionsOn
                ? "border-accent bg-bg-accent-soft text-accent"
                : "border-border bg-bg-app text-text-muted hover:text-text"
            }`}
          >
            Captions
          </button>
          <button
            type="button"
            aria-pressed={safeZones}
            onClick={() => setSafeZones((s) => !s)}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              safeZones
                ? "border-accent bg-bg-accent-soft text-accent"
                : "border-border bg-bg-app text-text-muted hover:text-text"
            }`}
          >
            Safe Zones
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-4">
        <div
          className={`relative flex items-center justify-center overflow-hidden border border-border bg-black shadow-xl ${
            ratio === "9:16" ? "rounded-[1.25rem]" : "rounded-lg"
          } ${aspectClass}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/preview-scene.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          {reframe === "Face Track" && (
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-bg-app/70 px-2 py-0.5 text-[10px] font-medium text-text backdrop-blur-sm">
              <span className="text-accent">◎</span> Face Track
            </div>
          )}

          {playhead <= 3.5 && (
            <div className="pointer-events-none absolute inset-x-3 top-[11%] z-20 flex justify-center">
              <div className="rounded-xl bg-editor-panel/95 px-3 py-1.5 text-center text-xs font-bold leading-tight text-text shadow-lg">
                Most traders quit in week two
              </div>
            </div>
          )}

          {captionsOn && (
            <div className="pointer-events-none absolute inset-x-3 bottom-[16%] z-20 flex justify-center">
              <div className="flex flex-wrap items-center justify-center gap-x-1.5 rounded-lg bg-bg-app/80 px-3 py-1.5 text-center text-sm font-bold leading-snug text-text shadow-md">
                <span>quit in week two.</span>
                <span className="rounded bg-accent px-1.5 py-0.5 text-accent-ink">
                  {activeWord}
                </span>
                <span>weekly</span>
              </div>
            </div>
          )}

          {safeZones && (
            <div className="pointer-events-none absolute inset-0 z-30">
              <div className="absolute right-2 bottom-[16%] flex w-9 flex-col items-center gap-2 rounded-lg border border-dashed border-accent/80 bg-accent/15 py-2 text-[9px] font-semibold text-text">
                <span>UI</span>
                <span>♥</span>
                <span>💬</span>
              </div>
              <div className="absolute inset-x-2 bottom-2 flex h-[13%] items-center justify-center rounded-lg border border-dashed border-accent/80 bg-accent/15 text-[10px] font-semibold text-text">
                Shorts / TikTok caption safe area
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex h-11 shrink-0 items-center justify-between border-t border-border bg-editor-chrome px-3">
        <div className="font-mono-tc flex items-center gap-1 text-xs">
          <span className="font-semibold text-accent">
            {formatTimecode(playhead)}
          </span>
          <span className="text-text-muted">/</span>
          <span className="text-text-muted">{formatTimecode(duration)}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-md px-2 py-1 text-xs text-text-muted hover:text-text"
            aria-label="Jump to start"
          >
            ⏮
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-text text-bg-app"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            className="rounded-md px-2 py-1 text-xs text-text-muted hover:text-text"
            aria-label="Step forward"
          >
            ⏭
          </button>
        </div>
        <div className="flex items-center gap-1 text-xs text-text-muted">
          <span>🔊</span>
          <span>⛶</span>
        </div>
      </div>
    </section>
  );
}
