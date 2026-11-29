"use client";

import Link from "next/link";
import {
  FlowStepper,
  WorkspaceTopBar,
} from "@/components/WorkspaceChrome";
import { saveClipToDevice } from "@/lib/local-store";

export default function ResultPage() {
  return (
    <>
      <WorkspaceTopBar crumb="Your clip is ready" />
      <div className="flex-1 px-8 py-7">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-brand text-[32px] font-bold text-text">
              Made the cut.
            </h1>
            <p className="mt-1.5 text-[14px] text-text-muted">
              Your moment, ready for the feed.
            </p>
          </div>
          <FlowStepper active="export" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.05fr]">
          <section className="flex items-center justify-center rounded-2xl border border-border bg-bg-stage px-6 py-10">
            <div className="relative aspect-[9/16] w-[220px] overflow-hidden rounded-xl border border-border-strong shadow-[0_16px_48px_rgba(0,0,0,.45)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/preview-scene.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-3 bottom-20 text-center">
                <span className="inline-block rounded bg-black/55 px-2 py-1 text-[14px] font-bold tracking-wide text-white">
                  TAKE THE LONG WAY.
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-black/55 px-3 py-2.5">
                <span className="text-xs text-white">▶</span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-1/4 rounded-full bg-accent" />
                </div>
                <span className="font-mono text-[10px] text-white/80">
                  00:08 / 00:32
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-bg-panel p-6">
            <span className="rounded-md bg-bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">
              Ready
            </span>
            <h2 className="mt-3 text-[22px] font-bold text-text">
              A little further
            </h2>
            <p className="mt-1 text-[12px] text-text-muted">
              cordillera_morning.mp4
            </p>

            <dl className="mt-5 space-y-2.5 border-y border-border py-4 text-[13px]">
              {[
                ["Duration", "00:32"],
                ["Format", "MP4 · H.264"],
                ["Resolution", "1080×1920"],
                ["Captions", "Bold · English"],
                ["Estimated size", "12 MB"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-text-muted">{k}</dt>
                  <dd className="font-medium text-text">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Reframed", "Captioned", "Rendered"].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-accent/30 bg-bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent"
                >
                  ✓ {label}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => saveClipToDevice("a-little-further.mp4.txt")}
              className="mt-6 w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-accent-ink transition hover:brightness-110"
            >
              Save to device
            </button>
            <Link
              href="/editor"
              className="mt-3 flex w-full items-center justify-center rounded-xl border border-border-strong py-3 text-[13px] font-medium text-text transition hover:bg-bg-sidebar"
            >
              Edit manually →
            </Link>
          </section>
        </div>

        <div className="mt-6 flex flex-wrap gap-5 text-[13px]">
          <Link href="/scenes" className="text-text-muted hover:text-text">
            ← Back to scenes
          </Link>
          <Link href="/create" className="text-text-muted hover:text-text">
            Generate another
          </Link>
          <Link href="/library" className="font-semibold text-accent">
            Go to library →
          </Link>
        </div>
      </div>
    </>
  );
}
