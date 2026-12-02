"use client";

import { useState } from "react";
import {
  IconCheck,
  IconFilm,
  IconFlame,
  IconLink,
  IconMusic,
} from "@/components/editor/icons";
import {
  AUDIO_ASSETS,
  BROLL_ASSETS,
  type AssetTab,
  type DetectedClip,
} from "@/lib/editor-demo";
import { formatTimecode } from "@/lib/format";

const TABS: { id: AssetTab; label: string; Icon: typeof IconFlame }[] = [
  { id: "clips", label: "Clips", Icon: IconFlame },
  { id: "intake", label: "VOD Link", Icon: IconLink },
  { id: "media", label: "B-Roll", Icon: IconFilm },
  { id: "audio", label: "Audio", Icon: IconMusic },
];

type AssetPanelProps = {
  moments: DetectedClip[];
  activeMomentId: string;
  onSelectMoment: (id: string) => void;
};

export function AssetPanel({
  moments,
  activeMomentId,
  onSelectMoment,
}: AssetPanelProps) {
  const [tab, setTab] = useState<AssetTab>("clips");
  const [urlDraft, setUrlDraft] = useState(
    "https://youtube.com/watch?v=ep42-founder-growth",
  );

  return (
    <aside className="flex h-full min-h-0 w-[260px] shrink-0 flex-col border-r border-border bg-editor-panel">
      <div
        className="grid grid-cols-4 border-b border-border bg-editor-bg/70"
        role="tablist"
        aria-label="Clipper library"
      >
        {TABS.map(({ id, label, Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(id)}
              className={`flex flex-col items-center gap-1 border-b-2 py-2.5 text-[11px] font-medium transition-colors ${
                active
                  ? "border-accent bg-editor-panel text-accent"
                  : "border-transparent text-text-muted hover:text-text"
              }`}
            >
              <Icon className={active ? "text-accent" : undefined} />
              {label}
            </button>
          );
        })}
      </div>

      <div className="studio-scroll flex-1 overflow-y-auto p-3">
        {tab === "clips" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Detected Clips ({moments.length})
              </p>
              <button
                type="button"
                onClick={() => setTab("intake")}
                className="text-[11px] font-semibold text-accent hover:underline"
              >
                + Drop VOD
              </button>
            </div>

            <div className="space-y-2">
              {moments.map((moment, idx) => {
                const selected = moment.id === activeMomentId;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => onSelectMoment(moment.id)}
                    className={`group flex w-full gap-2.5 rounded-xl border p-2 text-left transition-all ${
                      selected
                        ? "border-accent bg-bg-accent-soft/65 shadow-sm"
                        : "border-border bg-editor-panel hover:border-border-strong hover:bg-editor-bg"
                    }`}
                  >
                    <div className="relative h-[72px] w-11 shrink-0 overflow-hidden rounded-md bg-bg-stage">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={moment.thumbnail}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                      <span className="font-mono-tc absolute right-0.5 bottom-0.5 rounded bg-bg-app/85 px-1 text-[9px] font-medium text-text">
                        {Math.round(moment.durationSec)}s
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-bg-accent-soft px-1.5 py-0.5 text-[10px] font-bold text-accent">
                          <IconFlame size={10} />
                          {moment.virality.total}/100
                        </span>
                        <span className="font-mono-tc text-[10px] text-text-muted">
                          #{idx + 1}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-xs leading-snug font-semibold text-text">
                        {moment.title}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-text-muted">
                        <span className="font-mono-tc">{moment.sourceRange}</span>
                        <span className="inline-flex items-center gap-0.5 font-medium capitalize">
                          {moment.status === "exported" ? (
                            <IconCheck size={10} className="text-track-audio" />
                          ) : null}
                          {moment.status}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {tab === "intake" && (
          <form
            className="space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              setTab("clips");
            }}
          >
            <div className="space-y-1">
              <p className="text-xs font-bold text-text">Drop a long video</p>
              <p className="text-[11px] leading-relaxed text-text-muted">
                Paste a YouTube, Twitch, or Kick VOD link to extract scored 9:16
                clips with word-synced captions.
              </p>
            </div>
            <input
              aria-label="VOD URL"
              value={urlDraft}
              onChange={(e) => setUrlDraft(e.target.value)}
              className="h-9 w-full rounded-lg border border-border bg-editor-bg px-3 text-xs text-text outline-none focus:border-accent"
              placeholder="https://youtube.com/watch?v=..."
            />
            <div className="flex items-center gap-1.5">
              {(["youtube", "twitch", "kick"] as const).map((plat) => (
                <span
                  key={plat}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${
                    urlDraft.toLowerCase().includes(plat) ||
                    (plat === "youtube" && urlDraft.includes("youtu"))
                      ? "border-accent bg-bg-accent-soft text-accent"
                      : "border-border bg-editor-bg text-text-muted"
                  }`}
                >
                  {plat}
                </span>
              ))}
            </div>
            <button
              type="submit"
              className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-text text-xs font-semibold text-bg-app hover:brightness-110"
            >
              <IconFlame size={14} className="text-accent" />
              Find Viral Clips
            </button>
          </form>
        )}

        {tab === "media" && (
          <div className="space-y-3">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-editor-bg py-2 text-xs text-text-muted hover:border-accent/60 hover:text-text"
            >
              Import B-Roll or Clip
            </button>
            <div className="grid grid-cols-2 gap-2">
              {BROLL_ASSETS.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  className="group overflow-hidden rounded-md border border-border bg-editor-bg text-left hover:border-accent"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-bg-stage">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset.thumb}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="font-mono-tc absolute right-1 bottom-1 rounded bg-bg-app/80 px-1 py-0.5 text-[10px] text-text">
                      {formatTimecode(asset.duration).slice(0, 5)}
                    </span>
                  </div>
                  <p className="truncate px-1.5 py-1 text-[11px] font-medium text-text">
                    {asset.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "audio" && (
          <div className="space-y-2.5">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-editor-bg py-2 text-xs text-text-muted hover:border-track-audio hover:text-text"
            >
              Import SFX or Music
            </button>
            <div className="space-y-1.5">
              {AUDIO_ASSETS.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md border border-border bg-editor-bg px-2.5 py-2 text-left hover:border-track-audio"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-track-audio/15 text-track-audio">
                    <IconMusic size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-text">
                      {asset.name}
                    </p>
                    <p className="font-mono-tc text-[10px] text-text-muted">
                      {formatTimecode(asset.duration).slice(0, 5)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
