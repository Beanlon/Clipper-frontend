"use client";

import {
  IconCopy,
  IconEye,
  IconFilm,
  IconMagnet,
  IconMarkIn,
  IconMarkOut,
  IconMusic,
  IconScissors,
  IconTrash,
  IconType,
  IconVolume,
  IconZoomIn,
  IconZoomOut,
} from "@/components/editor/icons";
import type { TimelineClipDemo } from "@/lib/editor-demo";

const TRACK_META = [
  {
    id: "text" as const,
    code: "T1",
    label: "Text",
    Icon: IconType,
    barClass: "border-track-text/70 bg-track-text-surface text-text",
  },
  {
    id: "video" as const,
    code: "V1",
    label: "Video",
    Icon: IconFilm,
    barClass: "border-track-video/70 bg-track-video-surface text-text",
  },
  {
    id: "audio" as const,
    code: "A1",
    label: "Audio",
    Icon: IconMusic,
    barClass: "border-track-audio/70 bg-track-audio-surface text-text",
  },
];

const WAVEFORM = [
  28, 52, 74, 44, 88, 62, 35, 92, 68, 48, 82, 40, 76, 58, 90, 46, 64, 34, 78, 55,
];

type TimelineProps = {
  clips: TimelineClipDemo[];
  playhead: number;
  totalDuration: number;
  zoom: number;
  snapEnabled: boolean;
  selectedClipId: string | null;
  onSelectClip: (id: string | null) => void;
  onSeek: (time: number) => void;
  onZoomChange: (zoom: number) => void;
  onToggleSnap: () => void;
};

export function Timeline({
  clips,
  playhead,
  totalDuration,
  zoom,
  snapEnabled,
  selectedClipId,
  onSelectClip,
  onSeek,
  onZoomChange,
  onToggleSnap,
}: TimelineProps) {
  const timelineSeconds = Math.max(Math.ceil(totalDuration) + 6, 20);
  const timelineWidth = timelineSeconds * zoom;
  const tickStep = zoom >= 70 ? 1 : zoom >= 35 ? 2 : 5;
  const ticks: number[] = [];
  for (let t = 0; t <= timelineSeconds; t += tickStep) ticks.push(t);

  return (
    <section
      className="flex h-56 shrink-0 flex-col border-t border-border bg-editor-chrome sm:h-64"
      aria-label="Timeline"
    >
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
        <div className="flex items-center gap-0.5">
          <ToolBtn label="Split">
            <IconScissors className="text-accent" />
            <span className="hidden sm:inline">Split</span>
          </ToolBtn>
          <ToolBtn label="Mark In">
            <IconMarkIn />
            <span className="hidden md:inline">Mark In</span>
          </ToolBtn>
          <ToolBtn label="Mark Out">
            <IconMarkOut />
            <span className="hidden md:inline">Mark Out</span>
          </ToolBtn>
          <ToolBtn label="Duplicate" disabled={!selectedClipId}>
            <IconCopy />
            <span className="hidden sm:inline">Duplicate</span>
          </ToolBtn>
          <ToolBtn
            label="Delete"
            disabled={!selectedClipId}
            className="text-status-fail hover:text-status-fail"
          >
            <IconTrash />
            <span className="hidden sm:inline">Delete</span>
          </ToolBtn>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSnap}
            aria-pressed={snapEnabled}
            className={`inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs ${
              snapEnabled
                ? "bg-bg-panel text-accent"
                : "text-text-muted hover:text-text"
            }`}
          >
            <IconMagnet />
            <span className="hidden sm:inline">Snap</span>
          </button>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="inline-flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-text"
              onClick={() => onZoomChange(Math.max(24, zoom - 12))}
              aria-label="Zoom out"
            >
              <IconZoomOut />
            </button>
            <input
              type="range"
              aria-label="Timeline zoom"
              min={24}
              max={120}
              step={4}
              value={zoom}
              onChange={(e) => onZoomChange(Number(e.target.value))}
              className="w-20 accent-[var(--accent)] sm:w-24"
            />
            <button
              type="button"
              className="inline-flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-text"
              onClick={() => onZoomChange(Math.min(120, zoom + 12))}
              aria-label="Zoom in"
            >
              <IconZoomIn />
            </button>
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="w-24 shrink-0 border-r border-border bg-editor-bg/60 sm:w-32">
          <div className="h-7 border-b border-border px-2.5 text-[10px] leading-7 font-medium tracking-wider text-text-muted uppercase">
            Tracks
          </div>
          {TRACK_META.map((meta) => (
            <div
              key={meta.id}
              className="flex h-14 items-center justify-between border-b border-border/70 px-2"
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="font-mono-tc text-[10px] font-semibold text-text-muted">
                  {meta.code}
                </span>
                <meta.Icon className="shrink-0 text-text-muted" />
                <span className="hidden truncate text-xs font-medium text-text sm:inline">
                  {meta.label}
                </span>
              </div>
              <button
                type="button"
                className="rounded p-1 text-text-muted hover:text-text"
                aria-label={
                  meta.id === "audio" ? "Mute audio track" : `Hide ${meta.label}`
                }
              >
                {meta.id === "audio" ? <IconVolume /> : <IconEye />}
              </button>
            </div>
          ))}
        </div>

        <div className="studio-scroll relative flex-1 overflow-x-auto overflow-y-hidden bg-editor-bg/40">
          <div className="relative" style={{ width: `${timelineWidth}px` }}>
            <div
              className="relative h-7 cursor-ew-resize border-b border-border bg-editor-chrome/80 select-none"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.max(0, e.clientX - rect.left);
                onSeek(Number((x / zoom).toFixed(2)));
              }}
              role="slider"
              aria-label="Timeline playhead"
              aria-valuemin={0}
              aria-valuemax={timelineSeconds}
              aria-valuenow={Number(playhead.toFixed(2))}
              tabIndex={0}
            >
              {ticks.map((sec) => (
                <div
                  key={sec}
                  className="absolute top-0 flex h-full flex-col justify-between border-l border-border/80 pl-1"
                  style={{ left: `${sec * zoom}px` }}
                >
                  <span className="font-mono-tc text-[10px] text-text-muted">
                    {sec}s
                  </span>
                </div>
              ))}
            </div>

            {TRACK_META.map((meta) => {
              const laneClips = clips.filter((c) => c.track === meta.id);
              return (
                <div
                  key={meta.id}
                  className="relative h-14 border-b border-border/70"
                  onClick={() => onSelectClip(null)}
                >
                  {laneClips.map((clip) => {
                    const selected = clip.id === selectedClipId;
                    const left = clip.start * zoom;
                    const width = Math.max(22, clip.duration * zoom);
                    return (
                      <button
                        key={clip.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectClip(clip.id);
                        }}
                        style={{ left: `${left}px`, width: `${width}px` }}
                        className={`group absolute top-1.5 bottom-1.5 flex cursor-pointer items-center overflow-hidden rounded border transition-shadow ${meta.barClass} ${
                          selected
                            ? "z-10 ring-2 ring-accent"
                            : "hover:brightness-110"
                        }`}
                      >
                        {clip.track === "video" && clip.thumbnail ? (
                          <div
                            className="pointer-events-none absolute inset-0 bg-repeat-x opacity-35"
                            style={{
                              backgroundImage: `url(${clip.thumbnail})`,
                              backgroundSize: "auto 100%",
                            }}
                          />
                        ) : null}
                        {clip.track === "audio" ? (
                          <div className="pointer-events-none absolute inset-0 flex items-center gap-[2px] overflow-hidden px-1.5 opacity-40">
                            {Array.from({
                              length: Math.max(8, Math.ceil(width / 5)),
                            }).map((_, i) => (
                              <span
                                key={i}
                                className="w-[3px] shrink-0 rounded-full bg-track-audio"
                                style={{
                                  height: `${WAVEFORM[i % WAVEFORM.length]}%`,
                                }}
                              />
                            ))}
                          </div>
                        ) : null}
                        <div className="relative z-10 flex min-w-0 items-center gap-1.5 px-2.5">
                          <span className="truncate text-[11px] font-medium drop-shadow-sm">
                            {clip.name}
                          </span>
                          <span className="font-mono-tc shrink-0 text-[10px] opacity-75">
                            {clip.duration.toFixed(1)}s
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })}

            <div
              className="pointer-events-none absolute inset-y-0 z-30 w-0.5 bg-accent"
              style={{ left: `${playhead * zoom}px` }}
            >
              <div className="absolute top-0 -left-[5px] h-3 w-3 rounded-b-sm bg-accent shadow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToolBtn({
  children,
  label,
  disabled,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={label}
      disabled={disabled}
      className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-text-muted hover:bg-bg-panel hover:text-text disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}
