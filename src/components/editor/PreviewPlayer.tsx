"use client";

import { useState } from "react";
import {
  IconCaptions,
  IconFace,
  IconMaximize,
  IconPause,
  IconPlay,
  IconShield,
  IconSkipBack,
  IconStepBack,
  IconStepForward,
  IconVolume,
  IconVolumeX,
} from "@/components/editor/icons";
import {
  type AspectRatio,
  type CaptionTemplate,
  type DetectedClip,
  getCaptionWindow,
  type ReframeMode,
  REFRAME_MODES,
} from "@/lib/editor-demo";
import { formatTimecode } from "@/lib/format";

type PreviewPlayerProps = {
  aspectRatio: AspectRatio;
  activeMoment: DetectedClip;
  playhead: number;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onToggleMute: () => void;
  onUpdateMoment: (patch: Partial<DetectedClip>) => void;
};

function captionClasses(template: CaptionTemplate) {
  switch (template) {
    case "minimal":
      return {
        container: "rounded-md bg-bg-app/75 px-3 py-1",
        active: "font-semibold text-accent",
        inactive: "font-normal text-text/90",
      };
    case "neon":
      return {
        container: "px-2 py-1 tracking-wide uppercase",
        active:
          "rounded bg-accent px-1.5 py-0.5 font-extrabold text-accent-ink shadow-md",
        inactive: "font-extrabold text-text drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]",
      };
    case "podcast":
      return {
        container:
          "rounded-xl border border-border bg-bg-app/85 px-3.5 py-1.5 shadow-lg",
        active:
          "font-bold text-accent underline decoration-accent/70 underline-offset-4",
        inactive: "font-semibold text-text",
      };
    case "bold":
      return {
        container: "px-2 py-1 tracking-tight uppercase",
        active:
          "scale-105 font-black text-accent drop-shadow-[0_3px_0_rgba(0,0,0,0.95)]",
        inactive:
          "font-black text-text drop-shadow-[0_3px_0_rgba(0,0,0,0.95)]",
      };
    default:
      return {
        container: "rounded-lg bg-bg-app/80 px-3 py-1.5 shadow-md",
        active:
          "rounded bg-accent px-1.5 py-0.5 font-bold text-accent-ink",
        inactive: "font-bold text-text",
      };
  }
}

export function PreviewPlayer({
  aspectRatio,
  activeMoment,
  playhead,
  isPlaying,
  isMuted,
  onTogglePlay,
  onSeek,
  onToggleMute,
  onUpdateMoment,
}: PreviewPlayerProps) {
  const [showSafeZones, setShowSafeZones] = useState(false);
  const reframeMode = activeMoment.reframeMode;
  const captionWindow = activeMoment.captionsEnabled
    ? getCaptionWindow(activeMoment.transcript, playhead, 4)
    : null;
  const showHookBanner =
    activeMoment.hookEnabled &&
    activeMoment.hookTitle.trim().length > 0 &&
    playhead <= 3.5;
  const captionStyle = captionClasses(activeMoment.captionTemplate);

  const aspectClass =
    aspectRatio === "9:16"
      ? "aspect-[9/16] h-full max-h-full w-auto"
      : aspectRatio === "1:1"
        ? "aspect-square h-full max-h-full w-auto"
        : "aspect-video w-full max-h-full max-w-full";

  return (
    <section
      className="flex h-full min-h-0 min-w-0 flex-1 flex-col bg-bg-stage"
      aria-label="Video preview"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-editor-chrome/80 px-3 py-1.5">
        <div
          className="flex items-center gap-1 rounded-full border border-border bg-editor-bg p-0.5"
          role="group"
          aria-label="Reframe mode"
        >
          {(Object.keys(REFRAME_MODES) as ReframeMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              title={REFRAME_MODES[mode].hint}
              onClick={() => onUpdateMoment({ reframeMode: mode })}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                reframeMode === mode
                  ? "bg-text text-bg-app"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {REFRAME_MODES[mode].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              onUpdateMoment({ captionsEnabled: !activeMoment.captionsEnabled })
            }
            aria-pressed={activeMoment.captionsEnabled}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              activeMoment.captionsEnabled
                ? "border-accent bg-bg-accent-soft text-accent"
                : "border-border bg-editor-bg text-text-muted hover:text-text"
            }`}
          >
            <IconCaptions size={12} />
            Captions
          </button>
          <button
            type="button"
            onClick={() => setShowSafeZones((s) => !s)}
            aria-pressed={showSafeZones}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              showSafeZones
                ? "border-accent bg-bg-accent-soft text-accent"
                : "border-border bg-editor-bg text-text-muted hover:text-text"
            }`}
          >
            <IconShield size={12} />
            Safe Zones
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-4">
        <div
          className={`relative flex items-center justify-center overflow-hidden border border-border bg-bg-app shadow-xl ${
            aspectRatio === "9:16" ? "rounded-[1.25rem]" : "rounded-lg"
          } ${aspectClass}`}
        >
          {reframeMode === "split" ? (
            <div className="grid h-full w-full grid-rows-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeMoment.thumbnail}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="relative overflow-hidden border-t border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/hero-login.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : reframeMode === "fit-blur" ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeMoment.thumbnail}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeMoment.thumbnail}
                alt=""
                className="relative z-10 max-h-[65%] w-full object-contain shadow-lg"
              />
            </>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activeMoment.thumbnail}
              alt=""
              className="h-full w-full object-cover"
            />
          )}

          {reframeMode === "face-track" ? (
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-bg-app/70 px-2 py-0.5 text-[10px] font-medium text-text backdrop-blur-sm">
              <IconFace size={12} className="text-accent" />
              Face Track
            </div>
          ) : null}

          {showHookBanner ? (
            <div className="pointer-events-none absolute inset-x-3 top-[11%] z-20 flex justify-center">
              <div className="rounded-xl bg-editor-panel/95 px-3 py-1.5 text-center text-xs leading-tight font-bold text-text shadow-lg">
                {activeMoment.hookTitle}
              </div>
            </div>
          ) : null}

          {captionWindow ? (
            <div className="pointer-events-none absolute inset-x-3 bottom-[16%] z-20 flex justify-center">
              <div
                className={`flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-sm leading-snug ${captionStyle.container}`}
              >
                {captionWindow.words.map((item, idx) => (
                  <span
                    key={`${item.word}-${item.start}`}
                    className={`inline-block transition-all duration-100 ${
                      idx === captionWindow.activeIndex
                        ? captionStyle.active
                        : captionStyle.inactive
                    }`}
                  >
                    {item.word}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {showSafeZones ? (
            <div className="pointer-events-none absolute inset-0 z-30">
              <div className="absolute right-2 bottom-[16%] flex w-9 flex-col items-center gap-2 rounded-lg border border-dashed border-accent/80 bg-accent/15 py-2 text-[9px] font-semibold text-text">
                <span>UI</span>
                <span>♥</span>
                <span>💬</span>
                <span>↗</span>
              </div>
              <div className="absolute inset-x-2 bottom-2 flex h-[13%] items-center justify-center rounded-lg border border-dashed border-accent/80 bg-accent/15 text-[10px] font-semibold text-text">
                Shorts / TikTok Caption & Handle Safe Area
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex h-11 shrink-0 items-center justify-between border-t border-border bg-editor-chrome px-3">
        <div className="font-mono-tc flex items-center gap-1 text-xs">
          <span className="font-semibold text-accent">
            {formatTimecode(playhead)}
          </span>
          <span className="text-text-muted">/</span>
          <span className="text-text-muted">
            {formatTimecode(activeMoment.durationSec)}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-panel hover:text-text"
            onClick={() => onSeek(0)}
            aria-label="Jump to start"
          >
            <IconSkipBack />
          </button>
          <button
            type="button"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-panel hover:text-text"
            onClick={() => onSeek(Math.max(0, playhead - 1))}
            aria-label="Step back 1 second"
          >
            <IconStepBack />
          </button>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-text text-bg-app hover:brightness-110"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <IconPause size={16} /> : <IconPlay size={16} />}
          </button>
          <button
            type="button"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-panel hover:text-text"
            onClick={() =>
              onSeek(Math.min(activeMoment.durationSec, playhead + 1))
            }
            aria-label="Step forward 1 second"
          >
            <IconStepForward />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-panel hover:text-text"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <IconVolumeX className="text-status-fail" />
            ) : (
              <IconVolume />
            )}
          </button>
          <button
            type="button"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-panel hover:text-text"
            aria-label="Fullscreen"
          >
            <IconMaximize />
          </button>
        </div>
      </div>
    </section>
  );
}
