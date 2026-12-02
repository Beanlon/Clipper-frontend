"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { BrandMark } from "@/components/BrandMark";
import { formatTimecode } from "@/lib/format";

const TOOLS = [
  { id: "select", icon: "↖", label: "Select" },
  { id: "split", icon: "✂", label: "Split" },
  { id: "text", icon: "Aa", label: "Text" },
  { id: "effects", icon: "✦", label: "Effects" },
  { id: "audio", icon: "♪", label: "Audio" },
  { id: "speed", icon: "1×", label: "Speed" },
] as const;

const INSPECTOR_TABS = ["Captions", "Framing", "Audio", "Speed"] as const;
const CAPTION_STYLES = ["Bold", "Karaoke", "Minimal"] as const;
const RATIOS = ["9:16", "16:9", "1:1"] as const;

export default function ClipEditorPage() {
  return (
    <AuthGate>
      <AppShell>
        <ClipEditorShell />
      </AppShell>
    </AuthGate>
  );
}

function ClipEditorShell() {
  const [tool, setTool] = useState<(typeof TOOLS)[number]["id"]>("select");
  const [tab, setTab] = useState<(typeof INSPECTOR_TABS)[number]>("Captions");
  const [style, setStyle] = useState<(typeof CAPTION_STYLES)[number]>("Bold");
  const [ratio, setRatio] = useState<(typeof RATIOS)[number]>("9:16");
  const [playing, setPlaying] = useState(false);
  const [bgOn, setBgOn] = useState(true);
  const playhead = 8;
  const duration = 32;

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-editor-bg text-[#F5F5F5]">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#2A2A2A] bg-editor-chrome px-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/result" className="text-sm text-[#AAA]">
            ←
          </Link>
          <BrandMark className="size-6" />
          <span className="hidden text-sm font-bold sm:inline">Cutline</span>
          <span className="hidden rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent md:inline">
            Clipper
          </span>
          <span className="mx-1 hidden h-4 w-px bg-[#2A2A2A] sm:inline-block" />
          <span className="truncate text-[13px] font-medium">
            Founder_Podcast_Ep42
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="hidden items-center rounded-full border border-[#333] bg-[#111] p-0.5 md:flex">
            {RATIOS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRatio(r)}
                className={
                  ratio === r
                    ? "rounded-full bg-text px-2.5 py-0.5 text-[11px] font-medium text-bg-app"
                    : "rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#888]"
                }
              >
                {r}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="rounded-md border border-[#333] px-2.5 py-1.5 text-xs text-[#CCC]"
          >
            Undo
          </button>
          <button
            type="button"
            className="rounded-md border border-[#333] px-2.5 py-1.5 text-xs text-[#CCC]"
          >
            Redo
          </button>
          <button
            type="button"
            className="rounded-full bg-text px-4 py-1.5 text-xs font-bold text-bg-app"
          >
            Export Clip
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="flex w-14 shrink-0 flex-col items-center gap-0.5 border-r border-[#2A2A2A] bg-editor-chrome pt-2">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTool(t.id)}
              className={
                tool === t.id
                  ? "mb-0.5 w-12 rounded-lg bg-bg-accent-soft py-2 text-center"
                  : "w-12 rounded-lg py-2 text-center hover:bg-[#222]"
              }
            >
              <div className={`text-sm ${tool === t.id ? "" : "opacity-50"}`}>
                {t.icon}
              </div>
              <div
                className={`mt-0.5 text-[9px] ${tool === t.id ? "font-semibold text-accent" : "text-[#888]"}`}
              >
                {t.label}
              </div>
            </button>
          ))}
        </aside>

        <aside className="flex w-[220px] shrink-0 flex-col border-r border-[#2A2A2A] bg-editor-panel">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] px-3 py-2.5">
            <span className="text-xs font-semibold">Detected clips</span>
            <span className="text-[11px] text-accent">Import</span>
          </div>
          <div className="studio-scroll flex flex-col gap-2 overflow-auto p-2.5">
            <div className="flex gap-2 rounded-lg border border-accent bg-[#222] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/thumb-long-way.jpg"
                alt=""
                className="h-[54px] w-9 shrink-0 rounded object-cover"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold">Hook — week 2</p>
                <p className="mt-1 text-[10px] text-accent">94/100 · Ready</p>
                <p className="mt-0.5 text-[10px] text-[#888]">00:12 – 00:46</p>
              </div>
            </div>
            <div className="flex gap-2 rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] p-2">
              <div className="h-[54px] w-9 shrink-0 rounded bg-bg-stage" />
              <div>
                <p className="text-[11px] font-semibold">One-chart rule</p>
                <p className="mt-1 text-[10px] text-[#888]">84/100 · Edited</p>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col border-r border-[#2A2A2A] bg-[#0F0F0F]">
          <div className="flex items-center justify-center gap-2 border-b border-[#2A2A2A] px-3 py-2">
            {["Face Track", "Fit + Blur", "Split Cam"].map((label, i) => (
              <button
                key={label}
                type="button"
                className={
                  i === 0
                    ? "rounded-full bg-text px-3 py-1 text-[11px] font-medium text-bg-app"
                    : "rounded-full border border-[#333] px-3 py-1 text-[11px] text-[#AAA]"
                }
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              className="ml-2 rounded-full border border-accent px-3 py-1 text-[11px] font-medium text-accent"
            >
              Captions
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-3">
            <div className="relative aspect-[9/16] w-[200px] overflow-hidden rounded-xl border border-[#333] bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/preview-scene.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-2.5 bottom-14 text-center">
                <span
                  className={`inline-block px-2 py-1 text-sm font-extrabold tracking-wide text-white uppercase ${bgOn ? "bg-black/55" : ""}`}
                >
                  <span className="rounded bg-accent px-1 text-accent-ink">
                    Publishing
                  </span>{" "}
                  weekly
                </span>
              </div>
            </div>
          </div>
          <div className="flex h-12 shrink-0 items-center justify-center gap-4 border-t border-[#2A2A2A] bg-editor-chrome">
            <span className="text-sm text-[#666]">⏮</span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-accent font-bold text-accent-ink"
            >
              {playing ? "❚❚" : "▶"}
            </button>
            <span className="text-sm text-[#666]">⏭</span>
            <span className="ml-3 font-mono-tc text-xs tabular-nums text-accent">
              {formatTimecode(playhead).slice(0, 5)}
            </span>
            <span className="text-xs text-[#666]">/</span>
            <span className="font-mono-tc text-xs tabular-nums text-[#888]">
              {formatTimecode(duration).slice(0, 5)}
            </span>
          </div>
        </section>

        <aside className="flex w-[260px] shrink-0 flex-col bg-editor-panel">
          <div className="flex border-b border-[#2A2A2A]">
            {INSPECTOR_TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={
                  tab === t
                    ? "flex-1 border-b-2 border-accent px-1 py-2.5 text-center text-[11px] font-semibold text-accent"
                    : "flex-1 px-1 py-2.5 text-center text-[11px] text-[#888]"
                }
              >
                {t}
              </button>
            ))}
          </div>
          <div className="studio-scroll flex-1 overflow-auto p-3">
            {tab === "Captions" && (
              <>
                <p className="mb-2 text-[10px] font-semibold tracking-wide text-[#888]">
                  CAPTION STYLE
                </p>
                <div className="mb-3 grid grid-cols-3 gap-1.5">
                  {CAPTION_STYLES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStyle(s)}
                      className={
                        style === s
                          ? "rounded-md border border-accent bg-bg-accent-soft py-2 text-center text-[10px] font-semibold text-accent"
                          : "rounded-md border border-[#333] bg-[#222] py-2 text-center text-[10px] text-[#888]"
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p className="mb-1.5 text-[10px] font-semibold text-[#888]">
                  WORD-SYNCED SCRIPT
                </p>
                <div className="mb-3 rounded-md border border-accent/40 bg-[#1A1A1A] p-2 text-xs leading-relaxed">
                  Most traders quit in week two.{" "}
                  <span className="rounded bg-accent px-1 font-semibold text-accent-ink">
                    Publishing
                  </span>{" "}
                  weekly is the habit that keeps you in.
                </div>
                <button
                  type="button"
                  onClick={() => setBgOn((v) => !v)}
                  className="mt-2 flex w-full items-center justify-between rounded-md border border-[#333] bg-[#222] px-2.5 py-2 text-[11px]"
                >
                  <span>Background</span>
                  <span
                    className={`h-5 w-9 rounded-full p-0.5 ${bgOn ? "bg-accent" : "bg-[#444]"}`}
                  >
                    <span
                      className={`block h-4 w-4 rounded-full bg-white transition ${bgOn ? "translate-x-4" : ""}`}
                    />
                  </span>
                </button>
              </>
            )}
            {tab !== "Captions" && (
              <p className="text-xs text-[#888]">
                {tab} controls stub — CapCut NLE chrome matched to Lovable
                Cutline.
              </p>
            )}
          </div>
        </aside>
      </div>

      <footer className="flex h-[200px] shrink-0 flex-col border-t border-[#2A2A2A] bg-editor-chrome">
        <div className="flex h-7 items-center justify-between border-b border-[#2A2A2A] px-3">
          <div className="flex items-center gap-3 text-[11px] text-[#888]">
            <span className="font-semibold text-[#EEE]">Timeline</span>
            <span>Split</span>
            <span>Mark In/Out</span>
            <span>Duplicate</span>
          </div>
          <span className="text-[11px] text-accent">
            Playhead {formatTimecode(playhead).slice(0, 5)}
          </span>
        </div>

        <div className="relative flex flex-1 overflow-hidden py-1.5 pr-2.5">
          <div className="flex w-16 shrink-0 flex-col gap-1 pt-[18px]">
            <div className="flex h-7 items-center pl-2.5 text-[10px] text-[#888]">
              T1
            </div>
            <div className="flex h-9 items-center pl-2.5 text-[10px] text-[#888]">
              V1
            </div>
            <div className="flex h-7 items-center pl-2.5 text-[10px] text-[#888]">
              A1
            </div>
          </div>
          <div className="relative min-w-0 flex-1">
            <div className="mb-0.5 flex h-4 justify-between px-1 text-[9px] text-[#555]">
              <span>0s</span>
              <span>8s</span>
              <span>16s</span>
              <span>24s</span>
              <span>32s</span>
            </div>
            <div className="relative mb-1 h-7 rounded-sm bg-[#0A0A0A]">
              <div className="absolute inset-y-1 left-[8%] flex w-[28%] items-center justify-center rounded-sm border border-accent bg-accent/25">
                <span className="text-[8px] font-semibold text-accent">
                  HOOK TEXT
                </span>
              </div>
            </div>
            <div className="relative mb-1 h-9 overflow-hidden rounded-sm bg-[#0A0A0A]">
              <div className="absolute inset-y-[3px] left-0 w-full rounded-sm border border-accent/40 bg-gradient-to-r from-[#3d2410] to-[#e8792b88]" />
            </div>
            <div className="relative h-7 rounded-sm bg-[#0A0A0A]">
              <div className="absolute inset-y-1 left-0 flex w-full items-center justify-center rounded-sm bg-[#1a2e28]">
                <div className="h-2.5 w-[90%] opacity-70 [background:repeating-linear-gradient(90deg,var(--track-audio)_0,var(--track-audio)_2px,transparent_2px,transparent_4px)]" />
              </div>
            </div>
            <div
              className="absolute top-0 bottom-0 z-[5] w-0.5 bg-accent"
              style={{ left: "25%" }}
            >
              <div className="absolute top-0 -left-[5px] h-2.5 w-3 bg-accent [clip-path:polygon(50%_100%,0_0,100%_0)]" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
