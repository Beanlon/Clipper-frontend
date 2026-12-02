"use client";

import { useState } from "react";

const CAPTION_STYLES = [
  { id: "default", label: "Default", sample: "Publishing" },
  { id: "minimal", label: "Minimal", sample: "quiet" },
  { id: "podcast", label: "Podcast", sample: "underline" },
  { id: "punch", label: "Punch", sample: "CAPS" },
  { id: "neon", label: "Neon", sample: "GLOW" },
  { id: "bold", label: "Bold", sample: "HARD" },
] as const;

const SCRIPT = [
  { word: "Most", start: 0 },
  { word: "traders", start: 0.4 },
  { word: "quit", start: 0.9 },
  { word: "in", start: 1.2 },
  { word: "week", start: 1.4 },
  { word: "two.", start: 1.7 },
  { word: "Publishing", start: 2.2 },
  { word: "weekly", start: 2.9 },
  { word: "is", start: 3.3 },
  { word: "the", start: 3.5 },
  { word: "habit", start: 3.7 },
  { word: "that", start: 4.1 },
  { word: "keeps", start: 4.3 },
  { word: "you", start: 4.6 },
  { word: "in.", start: 4.8 },
] as const;

const VIRALITY = [
  { label: "Hook", val: 24 },
  { label: "Engagement", val: 22 },
  { label: "Value", val: 25 },
  { label: "Shareability", val: 23 },
] as const;

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`h-5 w-9 rounded-full p-0.5 transition-colors ${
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

export function InspectorPanel({
  playhead,
  captionsOn,
  onCaptionsChange,
}: {
  playhead: number;
  captionsOn: boolean;
  onCaptionsChange: (v: boolean) => void;
}) {
  const [view, setView] = useState<"clipper" | "layer">("clipper");
  const [hookOn, setHookOn] = useState(true);
  const [style, setStyle] =
    useState<(typeof CAPTION_STYLES)[number]["id"]>("default");
  const [hookTitle, setHookTitle] = useState(
    "Most traders quit in week two",
  );

  return (
    <aside
      className="flex h-full min-h-0 w-[280px] shrink-0 flex-col bg-editor-panel"
      aria-label="Clip inspector"
    >
      <div
        className="grid grid-cols-2 border-b border-border bg-editor-chrome/80"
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
          <span className={view === "clipper" ? "text-accent" : ""}>✦</span>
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
          <span className={view === "layer" ? "text-accent" : ""}>⚙</span>
          Layer FX
        </button>
      </div>

      {view === "clipper" ? (
        <div className="studio-scroll flex-1 space-y-4 overflow-y-auto p-3.5">
          <div className="rounded-xl border border-border bg-bg-app p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Virality Score
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent">
                🔥 94/100
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
              {VIRALITY.map((m) => (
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
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Hook Banner (0–3.5s)
              </span>
              <Toggle
                checked={hookOn}
                onChange={setHookOn}
                label="Toggle hook banner"
              />
            </div>
            <input
              value={hookTitle}
              onChange={(e) => setHookTitle(e.target.value)}
              className="h-8 w-full rounded-lg border border-border bg-bg-app px-2.5 text-xs text-text outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-2 border-t border-border pt-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Caption Style
              </span>
              <Toggle
                checked={captionsOn}
                onChange={onCaptionsChange}
                label="Toggle captions"
              />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {CAPTION_STYLES.map((tpl) => {
                const selected = style === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      setStyle(tpl.id);
                      onCaptionsChange(true);
                    }}
                    className={`rounded-lg border px-2 py-1.5 text-center transition-colors ${
                      selected
                        ? "border-accent bg-bg-accent-soft text-accent"
                        : "border-border bg-bg-app text-text-muted hover:text-text"
                    }`}
                  >
                    <p className="text-[11px] font-bold">{tpl.label}</p>
                    <p className="truncate text-[9px] opacity-80">
                      {tpl.sample}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-border pt-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Word-Synced Script
              </span>
              <span className="font-mono-tc text-[10px] text-text-faint">
                Click word to seek
              </span>
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl border border-border bg-bg-app p-2.5 leading-relaxed">
              {SCRIPT.map((item) => {
                const isNow =
                  playhead >= item.start && playhead < item.start + 0.5;
                return (
                  <span
                    key={`${item.word}-${item.start}`}
                    className={`rounded px-1 py-0.5 text-xs transition-colors ${
                      isNow
                        ? "bg-accent font-semibold text-accent-ink"
                        : "text-text hover:bg-bg-accent-soft hover:text-accent"
                    }`}
                  >
                    {item.word}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-bg-app p-2.5 text-[11px] text-text-muted">
            <p className="mb-1.5 font-semibold text-text">Clipper Hotkeys</p>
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
                Trim
              </p>
              <p>
                <span className="font-mono-tc font-semibold text-accent">
                  ⌘Z
                </span>{" "}
                Undo
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="studio-scroll flex-1 space-y-4 overflow-y-auto p-3.5">
          <p className="text-[10px] font-semibold tracking-wider text-accent uppercase">
            Video Layer
          </p>
          <p className="text-xs font-semibold text-text">Founder_Podcast_Ep42</p>
          {[
            ["Scale", "100%"],
            ["Opacity", "100%"],
            ["Speed", "1.00x"],
            ["Brightness", "100%"],
          ].map(([label, value]) => (
            <div key={label} className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-text-muted">{label}</span>
                <span className="font-mono-tc text-text">{value}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-border">
                <div className="h-full w-1/2 rounded-full bg-accent" />
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
