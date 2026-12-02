"use client";

import { useState } from "react";
import {
  IconFlame,
  IconSliders,
  IconSparkles,
} from "@/components/editor/icons";
import {
  type AspectRatio,
  CAPTION_TEMPLATES,
  type CaptionTemplate,
  type DetectedClip,
  type InspectorView,
} from "@/lib/editor-demo";

type InspectorPanelProps = {
  activeMoment: DetectedClip;
  aspectRatio: AspectRatio;
  playhead: number;
  clipCount: number;
  onSeek: (time: number) => void;
  onUpdateMoment: (patch: Partial<DetectedClip>) => void;
};

export function InspectorPanel({
  activeMoment,
  aspectRatio,
  playhead,
  clipCount,
  onSeek,
  onUpdateMoment,
}: InspectorPanelProps) {
  const [view, setView] = useState<InspectorView>("clipper");

  const metrics = [
    { label: "Hook", val: activeMoment.virality.hook },
    { label: "Engagement", val: activeMoment.virality.engagement },
    { label: "Value", val: activeMoment.virality.value },
    { label: "Shareability", val: activeMoment.virality.shareability },
  ];

  return (
    <aside
      className="flex h-full min-h-0 w-[280px] shrink-0 flex-col border-l border-border bg-editor-panel"
      aria-label="Clip inspector"
    >
      <div
        className="grid grid-cols-2 border-b border-border bg-editor-bg/70"
        role="tablist"
        aria-label="Inspector mode"
      >
        <button
          type="button"
          role="tab"
          aria-selected={view === "clipper"}
          onClick={() => setView("clipper")}
          className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 text-[11px] font-semibold transition-colors ${
            view === "clipper"
              ? "border-accent bg-editor-panel text-text"
              : "border-transparent text-text-muted hover:text-text"
          }`}
        >
          <IconSparkles
            className={view === "clipper" ? "text-accent" : undefined}
          />
          Score & Script
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "layer"}
          onClick={() => setView("layer")}
          className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 text-[11px] font-semibold transition-colors ${
            view === "layer"
              ? "border-accent bg-editor-panel text-text"
              : "border-transparent text-text-muted hover:text-text"
          }`}
        >
          <IconSliders
            className={view === "layer" ? "text-accent" : undefined}
          />
          Layer FX
        </button>
      </div>

      {view === "clipper" ? (
        <div className="studio-scroll min-h-0 flex-1 space-y-4 overflow-y-auto p-3.5">
          <div className="rounded-xl border border-border bg-editor-bg p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Virality Score
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent">
                <IconFlame size={12} />
                {activeMoment.virality.total}/100
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
              {metrics.map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-text-muted">{m.label}</span>
                    <span className="font-mono-tc font-semibold text-text">
                      {m.val}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${(m.val / 25) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="hook-title"
                className="text-[11px] font-semibold tracking-wider text-text-muted uppercase"
              >
                Hook Banner (0–3.5s)
              </label>
              <Toggle
                checked={activeMoment.hookEnabled}
                onChange={(checked) =>
                  onUpdateMoment({ hookEnabled: checked })
                }
                label="Toggle hook banner"
              />
            </div>
            <input
              id="hook-title"
              value={activeMoment.hookTitle}
              onChange={(e) => onUpdateMoment({ hookTitle: e.target.value })}
              className="h-8 w-full rounded-lg border border-border bg-editor-bg px-2.5 text-xs text-text outline-none focus:border-accent"
              placeholder="Short punchy hook..."
            />
          </div>

          <div className="space-y-2 border-t border-border pt-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Caption Style
              </span>
              <Toggle
                checked={activeMoment.captionsEnabled}
                onChange={(checked) =>
                  onUpdateMoment({ captionsEnabled: checked })
                }
                label="Toggle captions"
              />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(CAPTION_TEMPLATES) as CaptionTemplate[]).map(
                (key) => {
                  const tpl = CAPTION_TEMPLATES[key];
                  const selected = activeMoment.captionTemplate === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        onUpdateMoment({
                          captionTemplate: key,
                          captionsEnabled: true,
                        })
                      }
                      className={`rounded-lg border px-2 py-1.5 text-center transition-colors ${
                        selected
                          ? "border-accent bg-bg-accent-soft text-accent"
                          : "border-border bg-editor-bg text-text-muted hover:text-text"
                      }`}
                    >
                      <p className="text-[11px] font-bold">{tpl.label}</p>
                      <p className="truncate text-[9px] opacity-80">
                        {tpl.sample}
                      </p>
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <div className="space-y-2 border-t border-border pt-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Word-Synced Script
              </span>
              <span className="font-mono-tc text-[10px] text-text-muted">
                Click word to seek
              </span>
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl border border-border bg-editor-bg p-2.5 leading-relaxed">
              {activeMoment.transcript.map((item) => {
                const isNow = playhead >= item.start && playhead < item.end;
                return (
                  <button
                    key={`${item.word}-${item.start}`}
                    type="button"
                    onClick={() =>
                      onSeek(Number((item.start + 0.02).toFixed(2)))
                    }
                    className={`rounded px-1 py-0.5 text-xs transition-colors ${
                      isNow
                        ? "bg-accent font-semibold text-accent-ink"
                        : "text-text hover:bg-bg-accent-soft hover:text-accent"
                    }`}
                  >
                    {item.word}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-editor-bg p-2.5 text-[11px] text-text-muted">
            <p className="mb-1.5 font-semibold text-text">
              Clipper Hotkeys ({aspectRatio} · {clipCount} layers)
            </p>
            <div className="grid grid-cols-2 gap-1">
              <p>
                <span className="font-mono-tc font-semibold text-accent">
                  Space
                </span>{" "}
                Play
              </p>
              <p>
                <span className="font-mono-tc font-semibold text-accent">S</span>{" "}
                Split
              </p>
              <p>
                <span className="font-mono-tc font-semibold text-accent">
                  I / O
                </span>{" "}
                Trim In/Out
              </p>
              <p>
                <span className="font-mono-tc font-semibold text-accent">⌘Z</span>{" "}
                Undo
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="studio-scroll min-h-0 flex-1 space-y-4 overflow-y-auto p-3.5">
          <div className="rounded-md border border-border bg-editor-bg/60 p-2 text-[11px]">
            <p className="text-[10px] font-semibold tracking-wider text-accent uppercase">
              V1 Layer
            </p>
            <p className="truncate text-xs font-semibold text-text">
              Podcast_CamA_4K.mp4
            </p>
          </div>
          {[
            { label: "Scale", value: "100%" },
            { label: "Opacity", value: "100%" },
            { label: "Speed", value: "1.00x" },
            { label: "Brightness", value: "100%" },
            { label: "Contrast", value: "100%" },
            { label: "Saturation", value: "100%" },
          ].map((row) => (
            <div key={row.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-text-muted">{row.label}</span>
                <span className="font-mono-tc text-text">{row.value}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-border">
                <div className="h-full w-1/2 rounded-full bg-accent/70" />
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-5 w-9 rounded-full p-0.5 transition-colors ${
        checked ? "bg-accent" : "bg-border-strong"
      }`}
    >
      <span
        className={`block h-4 w-4 rounded-full bg-white transition ${
          checked ? "translate-x-4" : ""
        }`}
      />
    </button>
  );
}
