"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckBadge,
  FlowStepper,
  PageHeader,
} from "@/components/WorkspaceChrome";
import { btnPrimary, btnSecondary, Panel } from "@/components/ui-bits";
import {
  parseBrief,
  SAMPLE_BRIEF,
  sampleCompliance,
  worstStatus,
  type BriefRules,
  type CheckStatus,
} from "@/lib/brief";
import { loadBriefStub, saveClipToDevice } from "@/lib/local-store";

const DOT: Record<CheckStatus, string> = {
  pass: "bg-accent",
  warn: "bg-status-warn",
  fail: "bg-status-fail",
};

const VERDICT: Record<
  CheckStatus,
  { title: string; text: string; className: string }
> = {
  pass: {
    title: "Ready to post",
    text: "This clip follows every rule in the brief.",
    className: "border-accent/40 bg-accent/10 text-accent",
  },
  warn: {
    title: "Check before posting",
    text: "Nothing blocking, but some rules need a look.",
    className: "border-status-warn/40 bg-status-warn/10 text-status-warn",
  },
  fail: {
    title: "Not compliant",
    text: "Fix the failed rules or the offer may reject this clip.",
    className: "border-status-fail/40 bg-status-fail/10 text-status-fail",
  },
};

const CLIPS = [
  { id: "c1", title: "Hook — week 2 dropout", durationSec: 34 },
  { id: "c2", title: "The one-chart rule", durationSec: 41 },
];

export default function ResultPage() {
  const [rules, setRules] = useState<BriefRules>(() => parseBrief(SAMPLE_BRIEF));
  const [index, setIndex] = useState(0);
  const clip = CLIPS[index] ?? CLIPS[0];

  useEffect(() => {
    const brief = loadBriefStub();
    setRules(parseBrief(brief?.text || SAMPLE_BRIEF));
  }, []);

  const checks = useMemo(() => sampleCompliance(rules), [rules]);
  const verdict = worstStatus(checks);
  const passed = checks.filter((c) => c.status === "pass").length;

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          title="Result"
          subtitle={`Step 3 of 3 — ${CLIPS.length} clips generated. Check them against the brief, then export.`}
        />
        <FlowStepper active="export" />
      </div>

      <div
        role="tablist"
        aria-label="Generated clips"
        className="flex flex-wrap gap-2"
      >
        {CLIPS.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === clip.id}
            onClick={() => setIndex(itemIndex)}
            className={
              item.id === clip.id
                ? "flex items-center gap-2 rounded-full border border-accent bg-accent/15 px-3.5 py-1.5 text-sm font-medium text-text"
                : "flex items-center gap-2 rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-medium text-text-muted transition hover:text-text"
            }
          >
            <span
              className={`size-2 rounded-full ${DOT[itemIndex === 1 ? "warn" : "pass"]}`}
              aria-hidden
            />
            Clip {itemIndex + 1}
            <span className="text-xs tabular-nums opacity-70">
              {item.durationSec}s
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[auto_minmax(0,1fr)]">
        <Panel className="flex flex-col items-center self-start bg-bg-stage">
          <div className="relative flex h-[420px] w-[240px] items-center justify-center overflow-hidden rounded-xl border border-border-strong">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/preview-scene.jpg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-2 top-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              0:{String(clip.durationSec).padStart(2, "0")}
            </span>
            <div className="absolute inset-x-3 bottom-16 text-center">
              <span className="inline-block rounded bg-accent px-2 py-1 text-[13px] font-extrabold tracking-wide text-accent-ink uppercase">
                MOST
              </span>{" "}
              <span className="text-[13px] font-extrabold tracking-wide text-white uppercase">
                TRADERS QUIT
              </span>
            </div>
            {rules.cta ? (
              <p className="absolute inset-x-3 bottom-3 truncate rounded-md border border-accent/40 bg-black/70 px-2 py-1.5 text-center text-[10px] font-semibold text-accent">
                {rules.cta}
              </p>
            ) : null}
          </div>
          <p className="mt-3 max-w-[240px] truncate text-sm font-medium text-text">
            {clip.title}
          </p>
          <p className="text-xs text-text-muted">
            9:16 · {clip.durationSec}s · English captions
          </p>
        </Panel>

        <div className="flex min-w-0 flex-col gap-5">
          <Panel
            title="Compliance"
            hint="Checked against the parsed Whop brief."
            action={
              <span className="shrink-0 rounded-md bg-bg-app px-2.5 py-1 text-xs font-semibold tabular-nums text-text">
                {passed} of {checks.length} passed
              </span>
            }
          >
            <div
              className={`rounded-lg border px-4 py-3 ${VERDICT[verdict].className}`}
            >
              <p className="font-brand text-base font-bold">
                {VERDICT[verdict].title}
              </p>
              <p className="text-xs text-text/80">{VERDICT[verdict].text}</p>
            </div>
            <ul className="mt-3 divide-y divide-border">
              {checks.map((check) => (
                <li
                  key={check.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text">{check.label}</p>
                    <p className="text-xs text-text-muted">{check.detail}</p>
                  </div>
                  <CheckBadge status={check.status} />
                </li>
              ))}
            </ul>
            <div className="mt-3 rounded-lg bg-bg-app p-3">
              <p className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Caption sample
              </p>
              <p className="mt-1 text-sm text-text">
                “Most traders quit in week two — here is the one habit that keeps
                you in.”
              </p>
              <p className="mt-1 text-xs text-accent">
                {rules.hashtags.join(" ") || "#TradeFlow #WhopClips"}
              </p>
            </div>
          </Panel>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              className={btnPrimary}
              onClick={() => saveClipToDevice("clipper-export.mp4.txt")}
            >
              Save to device
            </button>
            <Link href="/editor" className={btnSecondary}>
              Edit manually
            </Link>
            <Link href="/scenes" className={btnSecondary}>
              Generate another
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
