"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { formatTimecode } from "@/lib/format";
import {
  CAPTION_TEMPLATES,
  REFRAME_MODES,
  SAMPLE_CLIPS,
  captionWindow,
  type AspectRatio,
  type CaptionTemplate,
  type DetectedClip,
  type ReframeMode,
} from "@/lib/editor-demo";

const RATIOS: AspectRatio[] = ["9:16", "16:9", "1:1"];
const ASSET_TABS = ["Clips", "VOD Link", "B-Roll", "Audio"] as const;
const WAVE = [28, 52, 74, 44, 88, 62, 35, 92, 68, 48, 82, 40, 76, 58, 90, 46];

type InspectorTab = "score" | "layer";

export function ClipEditor() {
  const [clips, setClips] = useState(SAMPLE_CLIPS);
  const [activeId, setActiveId] = useState(SAMPLE_CLIPS[0]!.id);
  const [assetTab, setAssetTab] = useState<(typeof ASSET_TABS)[number]>("Clips");
  const [inspector, setInspector] = useState<InspectorTab>("score");
  const [ratio, setRatio] = useState<AspectRatio>("9:16");
  const [playing, setPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0.4);
  const [safeZones, setSafeZones] = useState(false);
  const [snap, setSnap] = useState(true);
  const [zoom, setZoom] = useState(48);
  const [title, setTitle] = useState("Founder_Podcast_Ep42");
  const [mobilePane, setMobilePane] = useState<"preview" | "assets" | "inspector">(
    "preview",
  );

  const active = clips.find((c) => c.id === activeId) ?? clips[0]!;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setPlayhead((t) => {
        const next = t + 0.1;
        if (next >= active.duration) {
          setPlaying(false);
          return 0;
        }
        return Number(next.toFixed(2));
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, active.duration]);

  const patchActive = (patch: Partial<DetectedClip>) => {
    setClips((list) =>
      list.map((c) => (c.id === active.id ? { ...c, ...patch } : c)),
    );
  };

  const selectMoment = (id: string) => {
    setActiveId(id);
    setPlayhead(0.2);
    setPlaying(false);
    setMobilePane("preview");
  };

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-bg-app text-text">
      <EditorTopBar
        title={title}
        onTitleChange={setTitle}
        ratio={ratio}
        onRatioChange={setRatio}
      />

      <div
        className="grid grid-cols-3 border-b border-border bg-bg-panel lg:hidden"
        role="tablist"
        aria-label="Workspace panels"
      >
        {(
          [
            { id: "preview", label: "Preview" },
            { id: "assets", label: "Clips & VOD" },
            { id: "inspector", label: "Score & Script" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mobilePane === item.id}
            onClick={() => setMobilePane(item.id)}
            className={`border-b-2 py-2 text-xs font-medium transition-colors ${
              mobilePane === item.id
                ? "border-accent text-accent"
                : "border-transparent text-text-muted"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <main className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[292px_minmax(0,1fr)_300px]">
        <div
          className={`min-h-0 overflow-hidden border-r border-border lg:block ${
            mobilePane === "assets" ? "block" : "hidden"
          }`}
        >
          <AssetRail
            tabs={ASSET_TABS}
            tab={assetTab}
            onTab={setAssetTab}
            clips={clips}
            activeId={active.id}
            onSelect={selectMoment}
          />
        </div>

        <div
          className={`min-h-0 overflow-hidden lg:block ${
            mobilePane === "preview" ? "block" : "hidden"
          }`}
        >
          <PreviewStage
            clip={active}
            ratio={ratio}
            playhead={playhead}
            playing={playing}
            safeZones={safeZones}
            onTogglePlay={() => setPlaying((p) => !p)}
            onSeek={setPlayhead}
            onSafeZones={() => setSafeZones((s) => !s)}
            onReframe={(mode) => patchActive({ reframeMode: mode })}
            onCaptions={(on) => patchActive({ captionsEnabled: on })}
          />
        </div>

        <div
          className={`min-h-0 overflow-hidden border-l border-border lg:block ${
            mobilePane === "inspector" ? "block" : "hidden"
          }`}
        >
          <ScoreInspector
            clip={active}
            tab={inspector}
            playhead={playhead}
            onTab={setInspector}
            onSeek={setPlayhead}
            onPatch={patchActive}
          />
        </div>
      </main>

      <MultiTrackTimeline
        clip={active}
        playhead={playhead}
        snap={snap}
        zoom={zoom}
        onSeek={setPlayhead}
        onSnap={() => setSnap((s) => !s)}
        onZoom={setZoom}
      />
    </div>
  );
}

function EditorTopBar({
  title,
  onTitleChange,
  ratio,
  onRatioChange,
}: {
  title: string;
  onTitleChange: (v: string) => void;
  ratio: AspectRatio;
  onRatioChange: (r: AspectRatio) => void;
}) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border bg-bg-panel px-3">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link
          href="/result"
          className="text-sm text-text-muted transition hover:text-text"
          aria-label="Back to result"
        >
          ←
        </Link>
        <BrandMark className="size-7" />
        <span className="hidden text-sm font-bold tracking-tight sm:inline">
          Clipper
        </span>
        <span className="hidden rounded-full bg-score-surface px-2 py-0.5 text-[10px] font-semibold text-score md:inline">
          Studio
        </span>
        <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" />
        <input
          aria-label="Project title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className="h-7 w-full min-w-0 max-w-48 border border-transparent bg-transparent px-1.5 text-xs font-medium text-text outline-none hover:border-border focus:border-accent focus:bg-bg-app"
        />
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
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                ratio === r
                  ? "bg-ink text-ink-foreground"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="rounded-md px-2 py-1.5 text-xs text-text-muted hover:bg-bg-panel-raised hover:text-text"
        >
          Undo
        </button>
        <button
          type="button"
          className="rounded-md px-2 py-1.5 text-xs text-text-muted hover:bg-bg-panel-raised hover:text-text"
        >
          Redo
        </button>
        <button
          type="button"
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-ink px-3 text-xs font-semibold text-ink-foreground hover:brightness-110 sm:px-4"
        >
          <span aria-hidden>↑</span>
          <span className="hidden sm:inline">Export Clip</span>
          <span className="sm:hidden">Export</span>
        </button>
      </div>
    </header>
  );
}

function AssetRail({
  tabs,
  tab,
  onTab,
  clips,
  activeId,
  onSelect,
}: {
  tabs: readonly (typeof ASSET_TABS)[number][];
  tab: (typeof ASSET_TABS)[number];
  onTab: (t: (typeof ASSET_TABS)[number]) => void;
  clips: DetectedClip[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="flex h-full min-h-0 flex-col bg-bg-panel">
      <div
        className="grid grid-cols-4 border-b border-border bg-bg-app/70"
        role="tablist"
        aria-label="Clipper library"
      >
        {tabs.map((item) => {
          const active = tab === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTab(item)}
              className={`flex flex-col items-center gap-1 border-b-2 py-2.5 text-[11px] font-medium transition-colors ${
                active
                  ? "border-accent bg-bg-panel text-accent"
                  : "border-transparent text-text-muted hover:text-text"
              }`}
            >
              <span className="text-xs" aria-hidden>
                {item === "Clips"
                  ? "🔥"
                  : item === "VOD Link"
                    ? "🔗"
                    : item === "B-Roll"
                      ? "🎬"
                      : "♪"}
              </span>
              {item}
            </button>
          );
        })}
      </div>

      <div className="studio-scroll flex-1 overflow-y-auto p-3">
        {tab === "Clips" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Detected Clips ({clips.length})
              </p>
              <button
                type="button"
                onClick={() => onTab("VOD Link")}
                className="text-[11px] font-semibold text-accent hover:underline"
              >
                + Drop VOD
              </button>
            </div>
            <div className="space-y-2">
              {clips.map((moment, idx) => {
                const selected = moment.id === activeId;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => onSelect(moment.id)}
                    className={`group flex w-full gap-2.5 rounded-xl border p-2 text-left transition-all ${
                      selected
                        ? "border-accent bg-score-surface/65 shadow-sm"
                        : "border-border bg-bg-panel hover:border-border-strong hover:bg-bg-app"
                    }`}
                  >
                    <div className="relative h-[72px] w-11 shrink-0 overflow-hidden rounded-md bg-bg-stage">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={moment.thumbnail}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                      <span className="font-mono-tc absolute right-0.5 bottom-0.5 rounded bg-ink/85 px-1 text-[9px] font-medium text-ink-foreground">
                        {Math.round(moment.duration)}s
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-score-surface px-1.5 py-0.5 text-[10px] font-bold text-score">
                          🔥 {moment.virality.total}/100
                        </span>
                        <span className="font-mono-tc text-[10px] text-text-muted">
                          #{idx + 1}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-xs font-semibold leading-snug text-text">
                        {moment.title}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-text-muted">
                        <span className="font-mono-tc">{moment.sourceRange}</span>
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

        {tab === "VOD Link" && (
          <div className="space-y-3">
            <div>
              <p className="text-xs font-bold text-text">Drop a long video</p>
              <p className="mt-1 text-[11px] leading-relaxed text-text-muted">
                Paste a YouTube, Twitch, or Kick VOD link to extract scored 9:16
                clips with word-synced captions.
              </p>
            </div>
            <input
              className="h-9 w-full rounded-lg border border-border bg-bg-app px-3 text-xs outline-none focus:border-accent"
              placeholder="https://youtube.com/watch?v=..."
              defaultValue="https://youtube.com/watch?v=ep42-founder-growth"
            />
            <div className="flex gap-1.5">
              {["youtube", "twitch", "kick"].map((plat) => (
                <span
                  key={plat}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${
                    plat === "youtube"
                      ? "border-accent bg-score-surface text-score"
                      : "border-border bg-bg-app text-text-muted"
                  }`}
                >
                  {plat}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="h-9 w-full rounded-full bg-ink text-xs font-semibold text-ink-foreground"
            >
              ✦ Find Viral Clips
            </button>
          </div>
        )}

        {tab === "B-Roll" && (
          <div className="grid grid-cols-2 gap-2">
            {["Night city", "Coast drive", "Espresso", "Facecam"].map((name) => (
              <button
                key={name}
                type="button"
                className="overflow-hidden rounded-md border border-border bg-bg-app text-left hover:border-accent"
              >
                <div className="aspect-video bg-bg-stage">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/thumb-long-way.jpg"
                    alt=""
                    className="h-full w-full object-cover opacity-90"
                  />
                </div>
                <p className="truncate px-1.5 py-1 text-[11px] font-medium">
                  {name}
                </p>
              </button>
            ))}
          </div>
        )}

        {tab === "Audio" && (
          <div className="space-y-1.5">
            {["Podcast_Bed_Subtle.wav", "Hook_Whoosh_SFX.wav", "Caption_Pop_Hit.wav"].map(
              (name) => (
                <button
                  key={name}
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md border border-border bg-bg-app px-2.5 py-2 text-left hover:border-track-audio"
                >
                  <span className="grid size-7 place-items-center rounded bg-track-audio-surface text-track-audio">
                    ♪
                  </span>
                  <span className="truncate text-xs font-medium">{name}</span>
                </button>
              ),
            )}
          </div>
        )}
      </div>
    </aside>
  );
}

function PreviewStage({
  clip,
  ratio,
  playhead,
  playing,
  safeZones,
  onTogglePlay,
  onSeek,
  onSafeZones,
  onReframe,
  onCaptions,
}: {
  clip: DetectedClip;
  ratio: AspectRatio;
  playhead: number;
  playing: boolean;
  safeZones: boolean;
  onTogglePlay: () => void;
  onSeek: (t: number) => void;
  onSafeZones: () => void;
  onReframe: (m: ReframeMode) => void;
  onCaptions: (on: boolean) => void;
}) {
  const windowWords = clip.captionsEnabled
    ? captionWindow(clip.transcript, playhead, 4)
    : null;
  const showHook = clip.hookEnabled && clip.hookTitle.trim() && playhead <= 3.5;

  const aspectClass =
    ratio === "9:16"
      ? "aspect-[9/16] h-full max-h-full w-auto"
      : ratio === "1:1"
        ? "aspect-square h-full max-h-full w-auto"
        : "aspect-video w-full max-w-full max-h-full";

  return (
    <section className="flex h-full min-h-0 flex-col bg-bg-stage" aria-label="Video preview">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-bg-panel/80 px-3 py-1.5">
        <div
          className="flex items-center gap-1 rounded-full border border-border bg-bg-app p-0.5"
          role="group"
          aria-label="Reframe mode"
        >
          {(Object.keys(REFRAME_MODES) as ReframeMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onReframe(mode)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                clip.reframeMode === mode
                  ? "bg-ink text-ink-foreground"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {REFRAME_MODES[mode]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onCaptions(!clip.captionsEnabled)}
            aria-pressed={clip.captionsEnabled}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
              clip.captionsEnabled
                ? "border-accent bg-score-surface text-score"
                : "border-border bg-bg-app text-text-muted"
            }`}
          >
            Captions
          </button>
          <button
            type="button"
            onClick={onSafeZones}
            aria-pressed={safeZones}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
              safeZones
                ? "border-accent bg-score-surface text-score"
                : "border-border bg-bg-app text-text-muted"
            }`}
          >
            Safe Zones
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-4">
        <div
          className={`relative flex items-center justify-center overflow-hidden border border-border bg-ink shadow-xl ${
            ratio === "9:16" ? "rounded-[1.25rem]" : "rounded-lg"
          } ${aspectClass}`}
        >
          {clip.reframeMode === "fit-blur" ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={clip.thumbnail}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={clip.thumbnail}
                alt=""
                className="relative z-10 max-h-[65%] w-full object-contain shadow-lg"
              />
            </>
          ) : clip.reframeMode === "split" ? (
            <div className="grid h-full w-full grid-rows-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={clip.thumbnail}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="overflow-hidden border-t border-white/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/thumb-long-way.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={clip.thumbnail}
              alt=""
              className="h-full w-full object-cover"
            />
          )}

          {clip.reframeMode === "face-track" && (
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] font-medium text-ink-foreground backdrop-blur-sm">
              Face Track
            </div>
          )}

          {showHook && (
            <div className="pointer-events-none absolute inset-x-3 top-[11%] z-20 flex justify-center">
              <div className="rounded-xl bg-bg-panel/95 px-3 py-1.5 text-center text-xs font-bold leading-tight text-text shadow-lg">
                {clip.hookTitle}
              </div>
            </div>
          )}

          {windowWords && (
            <div className="pointer-events-none absolute inset-x-3 bottom-[16%] z-20 flex justify-center">
              <div
                className={`flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-sm leading-snug ${
                  clip.captionTemplate === "minimal"
                    ? "rounded-md bg-ink/75 px-3 py-1"
                    : clip.captionTemplate === "podcast"
                      ? "rounded-xl border border-white/15 bg-ink/85 px-3.5 py-1.5 shadow-lg"
                      : "rounded-lg bg-ink/80 px-3 py-1.5 shadow-md"
                }`}
              >
                {windowWords.words.map((item, idx) => (
                  <span
                    key={`${item.word}-${item.start}`}
                    className={
                      idx === windowWords.activeIndex
                        ? "inline-block rounded bg-accent px-1.5 py-0.5 font-bold text-ink-foreground"
                        : "inline-block font-bold text-ink-foreground"
                    }
                  >
                    {item.word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {safeZones && (
            <div className="pointer-events-none absolute inset-0 z-30">
              <div className="absolute right-2 bottom-[16%] flex w-9 flex-col items-center gap-2 rounded-lg border border-dashed border-accent/80 bg-accent/15 py-2 text-[9px] font-semibold text-ink-foreground">
                <span>UI</span>
                <span>♥</span>
                <span>💬</span>
              </div>
              <div className="absolute inset-x-2 bottom-2 flex h-[13%] items-center justify-center rounded-lg border border-dashed border-accent/80 bg-accent/15 text-[10px] font-semibold text-ink-foreground">
                Shorts / TikTok safe area
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex h-11 shrink-0 items-center justify-between border-t border-border bg-bg-panel px-3">
        <div className="font-mono-tc flex items-center gap-1 text-xs">
          <span className="font-semibold text-accent">
            {formatTimecode(playhead)}
          </span>
          <span className="text-text-muted">/</span>
          <span className="text-text-muted">
            {formatTimecode(clip.duration)}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onSeek(0)}
            className="grid size-7 place-items-center rounded text-text-muted hover:bg-bg-panel-raised"
            aria-label="Jump to start"
          >
            ⏮
          </button>
          <button
            type="button"
            onClick={() => onSeek(Math.max(0, playhead - 1))}
            className="grid size-7 place-items-center rounded text-text-muted hover:bg-bg-panel-raised"
            aria-label="Step back"
          >
            ⏪
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            className="grid size-8 place-items-center rounded-full bg-ink text-ink-foreground"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            onClick={() => onSeek(Math.min(clip.duration, playhead + 1))}
            className="grid size-7 place-items-center rounded text-text-muted hover:bg-bg-panel-raised"
            aria-label="Step forward"
          >
            ⏩
          </button>
        </div>
        <div className="w-16 text-right text-[11px] text-text-muted">Mute</div>
      </div>
    </section>
  );
}

function ScoreInspector({
  clip,
  tab,
  playhead,
  onTab,
  onSeek,
  onPatch,
}: {
  clip: DetectedClip;
  tab: InspectorTab;
  playhead: number;
  onTab: (t: InspectorTab) => void;
  onSeek: (t: number) => void;
  onPatch: (patch: Partial<DetectedClip>) => void;
}) {
  const metrics = [
    { label: "Hook", val: clip.virality.hook },
    { label: "Engagement", val: clip.virality.engagement },
    { label: "Value", val: clip.virality.value },
    { label: "Shareability", val: clip.virality.shareability },
  ];

  return (
    <aside className="flex h-full min-h-0 flex-col bg-bg-panel" aria-label="Clip inspector">
      <div
        className="grid grid-cols-2 border-b border-border bg-bg-app/70"
        role="tablist"
      >
        {(
          [
            { id: "score", label: "Score & Script" },
            { id: "layer", label: "Layer FX" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => onTab(item.id)}
            className={`border-b-2 py-2.5 text-[11px] font-semibold transition-colors ${
              tab === item.id
                ? "border-accent bg-bg-panel text-text"
                : "border-transparent text-text-muted hover:text-text"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "score" ? (
        <div className="studio-scroll flex-1 space-y-4 overflow-y-auto p-3.5">
          <div className="rounded-xl border border-border bg-bg-app p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Virality Score
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-score-surface px-2.5 py-0.5 text-xs font-bold text-score">
                🔥 {clip.virality.total}/100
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
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Hook Banner (0–3.5s)
              </span>
              <Toggle
                checked={clip.hookEnabled}
                onChange={(v) => onPatch({ hookEnabled: v })}
                label="Toggle hook banner"
              />
            </div>
            <input
              value={clip.hookTitle}
              onChange={(e) => onPatch({ hookTitle: e.target.value })}
              className="h-8 w-full rounded-lg border border-border bg-bg-app px-2.5 text-xs outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-2 border-t border-border pt-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Caption Style
              </span>
              <Toggle
                checked={clip.captionsEnabled}
                onChange={(v) => onPatch({ captionsEnabled: v })}
                label="Toggle captions"
              />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(CAPTION_TEMPLATES) as CaptionTemplate[]).map((key) => {
                const tpl = CAPTION_TEMPLATES[key];
                const selected = clip.captionTemplate === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      onPatch({ captionTemplate: key, captionsEnabled: true })
                    }
                    className={`rounded-lg border px-2 py-1.5 text-center transition-colors ${
                      selected
                        ? "border-accent bg-score-surface text-score"
                        : "border-border bg-bg-app text-text-muted hover:text-text"
                    }`}
                  >
                    <p className="text-[11px] font-bold">{tpl.label}</p>
                    <p className="truncate text-[9px] opacity-80">{tpl.sample}</p>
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
              <span className="font-mono-tc text-[10px] text-text-muted">
                Click word to seek
              </span>
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl border border-border bg-bg-app p-2.5 leading-relaxed">
              {clip.transcript.map((item) => {
                const isNow = playhead >= item.start && playhead < item.end;
                return (
                  <button
                    key={`${item.word}-${item.start}`}
                    type="button"
                    onClick={() => onSeek(Number((item.start + 0.02).toFixed(2)))}
                    className={`rounded px-1 py-0.5 text-xs transition-colors ${
                      isNow
                        ? "bg-accent font-semibold text-ink-foreground"
                        : "text-text hover:bg-score-surface hover:text-score"
                    }`}
                  >
                    {item.word}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-bg-app p-2.5 text-[11px] text-text-muted">
            <p className="mb-1.5 font-semibold text-text">Clipper Hotkeys</p>
            <div className="grid grid-cols-2 gap-1">
              <p>
                <span className="font-mono-tc font-semibold text-accent">Space</span>{" "}
                Play
              </p>
              <p>
                <span className="font-mono-tc font-semibold text-accent">S</span>{" "}
                Split
              </p>
              <p>
                <span className="font-mono-tc font-semibold text-accent">I / O</span>{" "}
                Trim
              </p>
              <p>
                <span className="font-mono-tc font-semibold text-accent">⌘Z</span>{" "}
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
          <p className="truncate text-xs font-semibold">{clip.videoLabel}</p>
          {[
            ["Scale", "100%"],
            ["Opacity", "100%"],
            ["Speed", "1.00x"],
            ["Brightness", "100%"],
          ].map(([label, value]) => (
            <div key={label} className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-text-muted">{label}</span>
                <span className="font-mono-tc text-text">{value}</span>
              </div>
              <div className="h-1.5 rounded-full bg-border">
                <div className="h-full w-1/2 rounded-full bg-accent" />
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

function MultiTrackTimeline({
  clip,
  playhead,
  snap,
  zoom,
  onSeek,
  onSnap,
  onZoom,
}: {
  clip: DetectedClip;
  playhead: number;
  snap: boolean;
  zoom: number;
  onSeek: (t: number) => void;
  onSnap: () => void;
  onZoom: (z: number) => void;
}) {
  const seconds = Math.max(Math.ceil(clip.duration) + 6, 20);
  const width = seconds * zoom;
  const playLeft = playhead * zoom;

  return (
    <section
      className="flex h-56 shrink-0 flex-col border-t border-border bg-bg-panel sm:h-60"
      aria-label="Timeline"
    >
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
        <div className="flex items-center gap-1 text-xs text-text-muted">
          {["Split", "Mark In", "Mark Out", "Duplicate"].map((label) => (
            <button
              key={label}
              type="button"
              className="rounded px-2 py-1 hover:bg-bg-panel-raised hover:text-text"
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="rounded px-2 py-1 text-status-fail hover:bg-bg-panel-raised"
          >
            Delete
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSnap}
            className={`rounded px-2 py-1 text-xs ${
              snap ? "bg-score-surface font-semibold text-accent" : "text-text-muted"
            }`}
          >
            Snap
          </button>
          <input
            type="range"
            min={24}
            max={100}
            step={4}
            value={zoom}
            onChange={(e) => onZoom(Number(e.target.value))}
            aria-label="Timeline zoom"
            className="w-20 accent-[var(--accent)] sm:w-24"
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="w-24 shrink-0 border-r border-border bg-bg-app/60 sm:w-32">
          <div className="h-7 border-b border-border px-2.5 text-[10px] font-medium tracking-wider text-text-muted uppercase leading-7">
            Tracks
          </div>
          {[
            { code: "T1", label: "Text" },
            { code: "V1", label: "Video" },
            { code: "A1", label: "Audio" },
          ].map((meta) => (
            <div
              key={meta.code}
              className="flex h-12 items-center gap-1.5 border-b border-border/70 px-2 sm:h-14"
            >
              <span className="font-mono-tc text-[10px] font-semibold text-text-muted">
                {meta.code}
              </span>
              <span className="hidden truncate text-xs font-medium sm:inline">
                {meta.label}
              </span>
            </div>
          ))}
        </div>

        <div className="studio-scroll relative flex-1 overflow-x-auto overflow-y-hidden bg-bg-app/40">
          <div className="relative" style={{ width: `${width}px` }}>
            <div
              className="relative h-7 cursor-ew-resize border-b border-border bg-bg-panel/80"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.max(0, e.clientX - rect.left);
                onSeek(
                  Number(Math.min(clip.duration, x / zoom).toFixed(2)),
                );
              }}
              role="slider"
              aria-label="Timeline playhead"
              aria-valuemin={0}
              aria-valuemax={clip.duration}
              aria-valuenow={playhead}
              tabIndex={0}
            >
              {Array.from({ length: Math.floor(seconds / 2) + 1 }).map((_, i) => {
                const sec = i * 2;
                return (
                  <div
                    key={sec}
                    className="absolute top-0 flex h-full border-l border-border/80 pl-1"
                    style={{ left: `${sec * zoom}px` }}
                  >
                    <span className="font-mono-tc text-[10px] text-text-muted">
                      {sec}s
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="relative h-12 border-b border-border/70 sm:h-14">
              <div
                className="absolute top-1.5 bottom-1.5 flex items-center overflow-hidden rounded border border-track-text/70 bg-track-text-surface px-2.5"
                style={{ left: `${4.5 * zoom}px`, width: `${3.5 * zoom}px` }}
              >
                <span className="truncate text-[11px] font-medium">
                  {clip.textLabel} 3.5s
                </span>
              </div>
            </div>

            <div className="relative h-12 border-b border-border/70 sm:h-14">
              <div
                className="absolute top-1.5 bottom-1.5 flex items-center overflow-hidden rounded border border-track-video/70 bg-track-video-surface ring-2 ring-accent"
                style={{ left: 0, width: `${clip.duration * 0.65 * zoom}px` }}
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-repeat-x opacity-35"
                  style={{
                    backgroundImage: `url(${clip.thumbnail})`,
                    backgroundSize: "auto 100%",
                  }}
                />
                <span className="relative z-10 truncate px-2.5 text-[11px] font-medium">
                  {clip.videoLabel}
                </span>
              </div>
              <div
                className="absolute top-1.5 bottom-1.5 flex items-center overflow-hidden rounded border border-track-video/50 bg-track-video-surface/80"
                style={{
                  left: `${clip.duration * 0.65 * zoom}px`,
                  width: `${clip.duration * 0.35 * zoom}px`,
                }}
              >
                <span className="truncate px-2 text-[10px]">B-roll</span>
              </div>
            </div>

            <div className="relative h-12 border-b border-border/70 sm:h-14">
              <div
                className="absolute top-1.5 bottom-1.5 flex items-center overflow-hidden rounded border border-track-audio/70 bg-track-audio-surface px-1.5"
                style={{ left: 0, width: `${clip.duration * zoom}px` }}
              >
                <div className="absolute inset-0 flex items-center gap-[2px] overflow-hidden px-1.5 opacity-50">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-[3px] shrink-0 rounded-full bg-track-audio"
                      style={{ height: `${WAVE[i % WAVE.length]}%` }}
                    />
                  ))}
                </div>
                <span className="relative z-10 truncate px-1 text-[11px] font-medium">
                  {clip.audioLabel}
                </span>
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-y-0 z-30 w-0.5 bg-playhead"
              style={{ left: `${playLeft}px` }}
            >
              <div className="absolute -left-[5px] top-0 h-3 w-3 rounded-b-sm bg-accent shadow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
      className={`h-5 w-9 rounded-full p-0.5 transition ${
        checked ? "bg-accent" : "bg-border-strong"
      }`}
    >
      <span
        className={`block size-4 rounded-full bg-white shadow transition ${
          checked ? "translate-x-4" : ""
        }`}
      />
    </button>
  );
}
