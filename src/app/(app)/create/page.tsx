"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FlowStepper,
  SegmentedControl,
  WorkspaceTopBar,
} from "@/components/WorkspaceChrome";
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  saveSourceStub,
  type CaptionStyle,
  type CreateSettings,
} from "@/lib/local-store";

const CAPTIONS: CaptionStyle[] = ["Bold", "Karaoke", "Minimal"];
const FRAMINGS = ["9:16", "16:9", "1:1"] as const;
const LANGUAGES = ["English", "Filipino"] as const;

export default function CreatePage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [settings, setSettings] = useState<CreateSettings>(DEFAULT_SETTINGS);
  const [fileName, setFileName] = useState<string | null>(
    "cordillera_morning.mp4",
  );

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const persist = (next: CreateSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const goScenes = (kind: "youtube" | "file", label: string) => {
    saveSourceStub({ kind, label });
    router.push("/scenes");
  };

  return (
    <>
      <WorkspaceTopBar crumb="Create" />
      <div className="flex-1 px-8 py-7">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-brand text-[30px] font-bold text-text">
              Create a clip
            </h1>
            <p className="mt-1.5 text-[14px] text-text-muted">
              Bring the footage. I&apos;ll meet you at the good part.
            </p>
          </div>
          <FlowStepper active="source" />
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.35fr_0.9fr]">
          <section className="rounded-2xl border border-border bg-bg-panel p-5">
            <p className="mb-4 text-[13px] font-semibold text-text">
              01 Choose your source
            </p>

            <label className="mb-1.5 block text-[12px] text-text-muted">
              YouTube link
            </label>
            <div className="mb-4 flex gap-2">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste a YouTube video URL"
                className="min-w-0 flex-1 rounded-xl border border-border-strong bg-bg-app px-3.5 py-3 text-[13px] text-text outline-none placeholder:text-text-faint focus:border-accent"
              />
              <button
                type="button"
                onClick={() => {
                  if (url.trim()) goScenes("youtube", url.trim());
                }}
                className="rounded-xl border border-border-strong bg-bg-sidebar px-4 py-3 text-[13px] font-semibold text-text"
              >
                Fetch
              </button>
            </div>

            <div className="mb-4 rounded-2xl border border-dashed border-border-strong bg-bg-sidebar px-5 py-8 text-center">
              <p className="text-[14px] font-semibold text-text">
                Drop a video from your device
              </p>
              <p className="mt-1.5 text-[12px] text-text-muted">
                MP4, MOV, WebM · up to 2GB · stays local
              </p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-4 rounded-xl border border-border-strong bg-bg-panel px-4 py-2.5 text-[12px] font-semibold text-text"
              >
                Browse files
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setFileName(file.name);
                  goScenes("file", file.name);
                }}
              />
            </div>

            {fileName && (
              <div className="flex items-center gap-3 rounded-xl border border-accent/30 bg-bg-accent-soft/40 px-3 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/thumb-long-way.jpg"
                  alt=""
                  className="h-14 w-10 rounded object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-text">
                    {fileName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-text-muted">
                    03:42 · 1920×1080 · Available on this device
                  </p>
                </div>
                <span className="text-accent">✓</span>
              </div>
            )}
          </section>

          <aside className="rounded-2xl border border-border bg-bg-panel p-5">
            <p className="mb-4 text-[13px] font-semibold text-text">
              Clip settings
            </p>

            <label className="mb-1.5 block text-[12px] text-text-muted">
              Project name
            </label>
            <input
              value={settings.projectName}
              onChange={(e) =>
                persist({ ...settings, projectName: e.target.value })
              }
              className="mb-5 w-full rounded-xl border border-border-strong bg-bg-app px-3.5 py-3 text-[13px] text-text outline-none focus:border-accent"
            />

            <p className="mb-1.5 text-[12px] text-text-muted">Framing</p>
            <SegmentedControl
              options={FRAMINGS}
              value={settings.framing}
              onChange={(framing) => persist({ ...settings, framing })}
            />
            <p className="mt-1.5 mb-5 text-[11px] text-text-faint">
              Portrait: Reels, Shorts, TikTok.
            </p>

            <p className="mb-1.5 text-[12px] text-text-muted">Caption style</p>
            <SegmentedControl
              options={CAPTIONS}
              value={settings.captions}
              onChange={(captions) => persist({ ...settings, captions })}
            />
            <div className="mt-3 mb-5 rounded-xl bg-bg-stage px-3 py-4 text-center">
              <p className="text-[15px] font-bold tracking-wide text-text">
                BIG WORDS. BIG MOMENTS.
              </p>
            </div>

            <p className="mb-1.5 text-[12px] text-text-muted">ASR language</p>
            <SegmentedControl
              options={LANGUAGES}
              value={settings.language}
              onChange={(language) => persist({ ...settings, language })}
            />
          </aside>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-bg-panel px-5 py-4">
          <p className="text-[12px] text-text-muted">
            Source ready · 03:42 · {settings.framing} output
          </p>
          <button
            type="button"
            onClick={() =>
              goScenes(
                url.trim() ? "youtube" : "file",
                url.trim() || fileName || "local-source.mp4",
              )
            }
            className="rounded-xl bg-accent px-5 py-3 text-[13px] font-semibold text-accent-ink transition hover:brightness-110"
          >
            Continue to scenes →
          </button>
        </div>
      </div>
    </>
  );
}
