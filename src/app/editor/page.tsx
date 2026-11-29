"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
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
  const [playing, setPlaying] = useState(false);
  const [bgOn, setBgOn] = useState(true);
  const playhead = 8;
  const duration = 32;

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-editor-bg text-[#F5F5F5]">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#2A2A2A] bg-editor-chrome px-4">
        <div className="flex items-center gap-3">
          <Link href="/result" className="text-sm text-[#AAA]">
            ←
          </Link>
          <span className="text-[13px] font-semibold">A little further</span>
          <span className="rounded border border-accent/40 bg-[#1F3D32] px-2 py-0.5 text-[10px] text-accent">
            Local · this device
          </span>
        </div>
        <div className="flex items-center gap-2.5">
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
            className="rounded-md bg-accent px-4 py-1.5 text-xs font-bold text-[#111]"
          >
            Save to device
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
                  ? "mb-0.5 w-12 rounded-lg bg-[#1F3D32] py-2 text-center"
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
            <span className="text-xs font-semibold">Project media</span>
            <span className="text-[11px] text-accent">Import</span>
          </div>
          <div className="flex flex-col gap-2 p-2.5">
            <div className="flex gap-2 rounded-lg border border-accent/40 bg-[#222] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/thumb-long-way.jpg"
                alt=""
                className="h-[54px] w-9 shrink-0 rounded object-cover"
              />
              <div>
                <p className="text-[11px] font-semibold">
                  cordillera_morning.mp4
                </p>
                <p className="mt-1 text-[10px] text-[#888]">03:42 · on disk</p>
              </div>
            </div>
            <div className="flex gap-2 rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] p-2">
              <div className="h-[54px] w-9 shrink-0 rounded bg-bg-stage" />
              <div>
                <p className="text-[11px] font-semibold">clip-scene-01.mp4</p>
                <p className="mt-1 text-[10px] text-[#888]">00:32 · 9:16</p>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col border-r border-[#2A2A2A] bg-[#0F0F0F]">
          <div className="relative flex flex-1 items-center justify-center p-3">
            <div className="relative aspect-[9/16] w-[200px] overflow-hidden rounded border border-[#333] bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/preview-scene.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-2.5 bottom-14 text-center">
                <span
                  className={`inline-block px-2 py-1 text-sm font-bold tracking-wide text-white ${bgOn ? "bg-black/55" : ""}`}
                >
                  TAKE THE LONG WAY.
                </span>
              </div>
            </div>
          </div>
          <div className="flex h-12 shrink-0 items-center justify-center gap-4 border-t border-[#2A2A2A] bg-editor-chrome">
            <span className="text-sm text-[#666]">⏮</span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-accent font-bold text-[#111]"
            >
              {playing ? "❚❚" : "▶"}
            </button>
            <span className="text-sm text-[#666]">⏭</span>
            <span className="ml-3 font-mono text-xs tabular-nums text-accent">
              {formatTimecode(playhead).slice(0, 5)}
            </span>
            <span className="text-xs text-[#666]">/</span>
            <span className="font-mono text-xs tabular-nums text-[#888]">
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
          <div className="flex-1 overflow-auto p-3">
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
                          ? "rounded-md border border-accent bg-[#1F3D32] py-2 text-center text-[10px] font-semibold text-accent"
                          : "rounded-md border border-[#333] bg-[#222] py-2 text-center text-[10px] text-[#888]"
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p className="mb-1.5 text-[10px] font-semibold text-[#888]">
                  SELECTED TEXT
                </p>
                <div className="mb-3 rounded-md border border-accent bg-[#1F3D32] p-2 text-center text-xs font-bold">
                  TAKE THE LONG WAY.
                </div>
                <div className="mb-2 space-y-2 text-[11px]">
                  <Row label="Font" value="DM Sans Bold" />
                  <Row label="Size" value="64" />
                  <Row label="Fill" value="#F4F6F8" />
                  <Row label="Position" value="Bottom center" />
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
                {tab} controls stub — CapCut NLE shell matched to Figma.
              </p>
            )}
          </div>
        </aside>
      </div>

      <footer className="flex h-[200px] shrink-0 flex-col border-t border-[#2A2A2A] bg-editor-chrome">
        <div className="flex h-7 items-center justify-between border-b border-[#2A2A2A] px-3">
          <div className="flex items-center gap-3 text-[11px] text-[#888]">
            <span className="font-semibold text-[#EEE]">Timeline</span>
            <span>−</span>
            <div className="relative h-[3px] w-[70px] rounded bg-[#2A2A2A]">
              <div className="absolute top-[-4px] left-[48%] h-2.5 w-2.5 rounded-full bg-accent" />
            </div>
            <span>+</span>
          </div>
          <span className="text-[11px] text-accent">
            Playhead {formatTimecode(playhead).slice(0, 5)}
          </span>
        </div>

        <div className="relative flex flex-1 overflow-hidden py-1.5 pr-2.5">
          <div className="flex w-16 shrink-0 flex-col gap-1 pt-[18px]">
            <div className="flex h-9 items-center pl-2.5 text-[10px] text-[#888]">
              V1
            </div>
            <div className="flex h-7 items-center pl-2.5 text-[10px] text-[#888]">
              A1
            </div>
            <div className="flex h-9 items-center pl-2.5 text-[10px] text-[#888]">
              Text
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
            <div className="relative mb-1 h-9 overflow-hidden rounded-sm bg-[#0A0A0A]">
              <div className="absolute inset-y-[3px] left-0 w-full rounded-sm border border-accent/40 bg-gradient-to-r from-[#1a4a3c] to-[#00C48A88]" />
            </div>
            <div className="relative mb-1 h-7 rounded-sm bg-[#0A0A0A]">
              <div className="absolute inset-y-1 left-0 flex w-full items-center justify-center rounded-sm bg-[#2A3340]">
                <div className="h-2.5 w-[90%] opacity-70 [background:repeating-linear-gradient(90deg,#00C48A_0,#00C48A_2px,transparent_2px,transparent_4px)]" />
              </div>
            </div>
            <div className="relative h-9 rounded-sm bg-[#0A0A0A]">
              <div className="absolute inset-y-1 left-[8%] flex w-[28%] items-center justify-center rounded-sm border border-accent bg-white/15">
                <span className="text-[8px] font-semibold text-accent">
                  TAKE THE LONG WAY
                </span>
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

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded border border-[#2A2A2A] bg-[#111] px-2 py-1.5">
      <span className="text-[#888]">{label}</span>
      <span className="font-medium text-[#EEE]">{value}</span>
    </div>
  );
}
