"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SceneRangeSlider } from "@/components/SceneRangeSlider";
import {
  FlowStepper,
  WorkspaceTopBar,
} from "@/components/WorkspaceChrome";
import { formatTimecode } from "@/lib/format";
import {
  DEFAULT_SCENES,
  SOURCE_DURATION_SEC,
  loadScenes,
  loadSettings,
  saveScenes,
  type CreateSettings,
  type SceneRange,
} from "@/lib/local-store";

export default function ScenesPage() {
  const router = useRouter();
  const [scenes, setScenes] = useState<SceneRange[]>(DEFAULT_SCENES);
  const [activeId, setActiveId] = useState(DEFAULT_SCENES[0]?.id ?? "s1");
  const [playhead, setPlayhead] = useState(DEFAULT_SCENES[0]?.inSec ?? 0);
  const [playing, setPlaying] = useState(false);
  const [settings, setSettings] = useState<CreateSettings | null>(null);

  useEffect(() => {
    const loaded = loadScenes();
    const firstActive = loaded.find((s) => !s.suggested) ?? loaded[0];
    setScenes(loaded);
    setActiveId(firstActive?.id ?? loaded[0]?.id);
    setPlayhead(firstActive?.inSec ?? 0);
    setSettings(loadSettings());
  }, []);

  const active = useMemo(
    () => scenes.find((s) => s.id === activeId) ?? scenes[0],
    [scenes, activeId],
  );

  const selectedScenes = useMemo(
    () => scenes.filter((s) => !s.suggested),
    [scenes],
  );

  useEffect(() => {
    if (!playing || !active) return;
    const id = window.setInterval(() => {
      setPlayhead((p) => {
        if (p >= active.outSec) {
          setPlaying(false);
          return active.outSec;
        }
        return Math.min(active.outSec, p + 0.1);
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, active]);

  const updateActive = (next: { inSec: number; outSec: number }) => {
    setScenes((prev) => {
      const updated = prev.map((s) =>
        s.id === activeId ? { ...s, ...next, suggested: false } : s,
      );
      saveScenes(updated);
      return updated;
    });
  };

  const promoteSuggested = (id: string) => {
    setScenes((prev) => {
      const updated = prev.map((s) =>
        s.id === id ? { ...s, suggested: false } : s,
      );
      saveScenes(updated);
      return updated;
    });
    const scene = scenes.find((s) => s.id === id);
    if (scene) {
      setActiveId(id);
      setPlayhead(scene.inSec);
    }
  };

  const addScene = () => {
    const last = selectedScenes[selectedScenes.length - 1];
    const inSec = Math.min(
      SOURCE_DURATION_SEC - 15,
      (last?.outSec ?? 0) + 5,
    );
    const outSec = Math.min(SOURCE_DURATION_SEC, inSec + 32);
    const scene: SceneRange = {
      id: `s${Date.now()}`,
      label: `0${selectedScenes.length + 1} New moment`,
      inSec,
      outSec,
    };
    const next = [...scenes, scene];
    setScenes(next);
    saveScenes(next);
    setActiveId(scene.id);
    setPlayhead(inSec);
  };

  if (!active) return null;

  const selectedDur = Math.max(0, active.outSec - active.inSec);

  return (
    <>
      <WorkspaceTopBar crumb="Select scenes" />
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-3 px-8 pt-6">
          <div>
            <h1 className="font-brand text-[28px] font-bold text-text">
              Select your moments
            </h1>
            <p className="mt-1 text-[13px] text-text-muted">
              {settings?.projectName ?? "A little further"} / cordillera_morning.mp4
            </p>
          </div>
          <FlowStepper active="scenes" />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 px-8 py-5 xl:grid-cols-[1.2fr_0.85fr]">
          <section className="flex min-h-0 flex-col rounded-2xl border border-border bg-bg-panel p-4">
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center rounded-xl bg-bg-stage">
              <div className="relative aspect-[9/16] w-[180px] overflow-hidden rounded-xl border border-border-strong shadow-[0_12px_40px_rgba(0,0,0,.45)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/preview-scene.jpg"
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-x-3 bottom-16 text-center">
                  <span className="inline-block rounded bg-black/55 px-2 py-1 text-[13px] font-bold tracking-wide text-white">
                    TAKE THE LONG WAY.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 mb-2 flex items-center gap-3">
              <button
                type="button"
                className="text-xs text-text-faint"
                onClick={() => setPlayhead(active.inSec)}
              >
                ⏮
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-ink"
              >
                {playing ? "❚❚" : "▶"}
              </button>
              <button
                type="button"
                className="text-xs text-text-faint"
                onClick={() => setPlayhead(active.outSec)}
              >
                ⏭
              </button>
              <span className="font-mono text-xs font-semibold tabular-nums text-accent">
                {formatTimecode(playhead).slice(0, 5)}
              </span>
              <span className="text-xs text-text-faint">/</span>
              <span className="font-mono text-xs tabular-nums text-text-muted">
                {formatTimecode(selectedDur).slice(0, 5)}
              </span>
            </div>

            <SceneRangeSlider
              duration={SOURCE_DURATION_SEC}
              inSec={active.inSec}
              outSec={active.outSec}
              playhead={playhead}
              onChange={updateActive}
              onPlayheadChange={setPlayhead}
            />
          </section>

          <aside className="flex flex-col rounded-2xl border border-border bg-bg-panel p-4">
            <p className="mb-3 text-[13px] font-semibold text-text">
              Your scenes
            </p>
            <div className="mb-3 flex flex-col gap-2">
              {scenes.map((scene) => {
                const selected = scene.id === activeId;
                const dur = Math.round(scene.outSec - scene.inSec);
                if (scene.suggested) {
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => promoteSuggested(scene.id)}
                      className="flex items-center gap-2.5 rounded-xl border border-border-strong bg-bg-sidebar px-3 py-2.5 text-left"
                    >
                      <div className="h-12 w-8 shrink-0 overflow-hidden rounded bg-bg-stage">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/thumb-long-way.jpg"
                          alt=""
                          className="h-full w-full object-cover opacity-70"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-text">
                          {scene.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-text-muted">
                          Suggested moment
                        </p>
                      </div>
                      <span className="text-accent">+</span>
                    </button>
                  );
                }
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => {
                      setActiveId(scene.id);
                      setPlayhead(scene.inSec);
                      setPlaying(false);
                    }}
                    className={
                      selected
                        ? "flex items-center gap-2.5 rounded-xl border border-accent bg-bg-accent-soft px-3 py-2.5 text-left"
                        : "flex items-center gap-2.5 rounded-xl border border-border-strong bg-bg-sidebar px-3 py-2.5 text-left"
                    }
                  >
                    <div className="h-12 w-8 shrink-0 overflow-hidden rounded bg-bg-stage">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/thumb-long-way.jpg"
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-semibold ${selected ? "text-accent" : "text-text"}`}
                      >
                        {scene.label}
                      </p>
                      <p
                        className={`mt-0.5 text-[11px] ${selected ? "text-accent" : "text-text-muted"}`}
                      >
                        {formatTimecode(scene.inSec).slice(0, 5)} –{" "}
                        {formatTimecode(scene.outSec).slice(0, 5)} · {dur}s
                      </p>
                      <p className="mt-0.5 text-[10px] text-text-faint">
                        Portrait · {settings?.captions ?? "Bold"} captions
                      </p>
                    </div>
                    {selected && <span className="text-accent">✓</span>}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={addScene}
              className="mb-4 text-left text-[13px] font-semibold text-accent"
            >
              + Clip another
            </button>

            <div className="mt-auto rounded-xl border border-border bg-bg-sidebar p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[12px] font-semibold text-text">
                  Ready to generate
                </p>
                <span className="text-[11px] text-text-faint">0%</span>
              </div>
              <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-border">
                <div className="h-full w-0 rounded-full bg-accent" />
              </div>
              <p className="text-[11px] text-text-muted">
                01 Reframe / 02 Caption / 03 Render
              </p>
              <p className="mt-1 text-[11px] text-text-faint">
                {selectedScenes.length} clip · {Math.round(selectedDur)}s ·{" "}
                {settings?.language ?? "English"} · 1080×1920
              </p>
            </div>
          </aside>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-8 py-4">
          <Link
            href="/create"
            className="text-[13px] text-text-muted hover:text-text"
          >
            ← Back to source
          </Link>
          <button
            type="button"
            onClick={() => router.push("/result")}
            className="rounded-xl bg-accent px-5 py-3 text-[13px] font-semibold text-accent-ink"
          >
            Generate clips →
          </button>
        </div>
      </div>
    </>
  );
}
