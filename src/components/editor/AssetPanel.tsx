"use client";

import { useState } from "react";

type AssetTab = "clips" | "intake" | "media" | "audio";

const TABS: { id: AssetTab; label: string; icon: string }[] = [
  { id: "clips", label: "Clips", icon: "🔥" },
  { id: "intake", label: "VOD Link", icon: "⛓" },
  { id: "media", label: "B-Roll", icon: "▦" },
  { id: "audio", label: "Audio", icon: "♪" },
];

const DETECTED = [
  {
    id: "m1",
    title: "Most traders quit in week two",
    score: 94,
    range: "00:12 – 00:46",
    status: "Ready",
    thumb: "/thumb-long-way.jpg",
  },
  {
    id: "m2",
    title: "One chart rule that saves accounts",
    score: 84,
    range: "04:18 – 04:51",
    status: "Edited",
    thumb: "/preview-scene.jpg",
  },
  {
    id: "m3",
    title: "Publishing weekly is the habit",
    score: 79,
    range: "11:02 – 11:28",
    status: "Ready",
    thumb: "/hero-login.jpg",
  },
] as const;

export function AssetPanel({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const [tab, setTab] = useState<AssetTab>("clips");

  return (
    <aside className="flex h-full min-h-0 w-[260px] shrink-0 flex-col border-r border-border bg-editor-panel">
      <div
        className="grid grid-cols-4 border-b border-border bg-editor-chrome/80"
        role="tablist"
        aria-label="Clipper library"
      >
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center gap-1 border-b-2 py-2.5 text-[11px] font-medium transition-colors ${
                active
                  ? "border-accent bg-editor-panel text-accent"
                  : "border-transparent text-text-muted hover:text-text"
              }`}
            >
              <span className="text-xs" aria-hidden>
                {item.icon}
              </span>
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="studio-scroll flex-1 overflow-y-auto p-3">
        {tab === "clips" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Detected Clips ({DETECTED.length})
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
              {DETECTED.map((moment, idx) => {
                const selected = moment.id === activeId;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => onSelect(moment.id)}
                    className={`flex w-full gap-2.5 rounded-xl border p-2 text-left transition-all ${
                      selected
                        ? "border-accent bg-bg-accent-soft/65 shadow-sm"
                        : "border-border bg-editor-chrome hover:border-border-strong hover:bg-bg-app"
                    }`}
                  >
                    <div className="relative h-[72px] w-11 shrink-0 overflow-hidden rounded-md bg-bg-stage">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={moment.thumb}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                      <span className="font-mono-tc absolute right-0.5 bottom-0.5 rounded bg-bg-app/85 px-1 text-[9px] font-medium text-text">
                        {idx === 0 ? "34s" : idx === 1 ? "33s" : "26s"}
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-bg-accent-soft px-1.5 py-0.5 text-[10px] font-bold text-accent">
                          🔥 {moment.score}/100
                        </span>
                        <span className="font-mono-tc text-[10px] text-text-faint">
                          #{idx + 1}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-xs font-semibold leading-snug text-text">
                        {moment.title}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-text-muted">
                        <span className="font-mono-tc">{moment.range}</span>
                        <span className="font-medium capitalize">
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
          <div className="space-y-3.5">
            <div className="space-y-1">
              <p className="text-xs font-bold text-text">Drop a long video</p>
              <p className="text-[11px] leading-relaxed text-text-muted">
                Paste a YouTube, Twitch, or Kick VOD link to extract scored 9:16
                clips with word-synced captions.
              </p>
            </div>
            <input
              aria-label="VOD URL"
              placeholder="https://youtube.com/watch?v=..."
              className="h-9 w-full rounded-lg border border-border bg-bg-app px-3 text-xs text-text outline-none placeholder:text-text-faint focus:border-accent"
            />
            <div className="flex items-center gap-1.5">
              {["youtube", "twitch", "kick"].map((plat) => (
                <span
                  key={plat}
                  className="rounded-full border border-border bg-bg-app px-2 py-0.5 text-[10px] font-semibold text-text-muted capitalize"
                >
                  {plat}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="h-9 w-full rounded-full bg-text text-xs font-semibold text-bg-app hover:brightness-110"
            >
              ✦ Find Viral Clips
            </button>
          </div>
        )}

        {tab === "media" && (
          <div className="space-y-3">
            <button
              type="button"
              className="w-full rounded-lg border border-dashed border-border bg-bg-app py-3 text-xs text-text-muted hover:border-accent/60 hover:text-accent"
            >
              Import B-Roll or Clip
            </button>
            <div className="grid grid-cols-2 gap-2">
              {["B-roll A", "B-roll B"].map((name) => (
                <div
                  key={name}
                  className="overflow-hidden rounded-md border border-border bg-bg-app"
                >
                  <div className="aspect-video bg-bg-stage" />
                  <p className="truncate px-1.5 py-1 text-[11px] font-medium">
                    {name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "audio" && (
          <div className="space-y-2.5">
            <button
              type="button"
              className="w-full rounded-lg border border-dashed border-border bg-bg-app py-3 text-xs text-text-muted hover:border-track-audio hover:text-track-audio"
            >
              Import SFX or Music
            </button>
            <div className="flex items-center gap-2 rounded-md border border-border bg-bg-app px-2.5 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded bg-[#143028] text-track-audio">
                ♪
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium">bed_lofi.wav</p>
                <p className="font-mono-tc text-[10px] text-text-muted">
                  00:32.00
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
