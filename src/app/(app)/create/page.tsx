"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Chip,
  FlowStepper,
  PageHeader,
  SegmentedControl,
} from "@/components/WorkspaceChrome";
import { btnPrimary, btnSecondary, fieldClass, Panel } from "@/components/ui-bits";
import {
  languageLabel,
  parseBrief,
  SAMPLE_BRIEF,
  type BriefRules,
} from "@/lib/brief";
import {
  DEFAULT_SETTINGS,
  loadBriefStub,
  loadSettings,
  saveBriefStub,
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
    "tradeflow-qna-full.mp4",
  );
  const [briefText, setBriefText] = useState(SAMPLE_BRIEF);
  const [rules, setRules] = useState<BriefRules | null>(null);

  useEffect(() => {
    setSettings(loadSettings());
    const brief = loadBriefStub();
    if (brief?.text) {
      setBriefText(brief.text);
      if (brief.parsed) setRules(parseBrief(brief.text));
    }
  }, []);

  const persist = (next: CreateSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const runParse = () => {
    const parsed = parseBrief(briefText);
    setRules(parsed);
    persist({
      ...settings,
      framing: parsed.aspect,
      ...(parsed.language
        ? { language: parsed.language === "fil" ? "Filipino" : "English" }
        : {}),
    });
    saveBriefStub({ text: briefText, parsed: true });
    return parsed;
  };

  const goScenes = (kind: "youtube" | "file", label: string) => {
    saveSourceStub({ kind, label });
    saveBriefStub({ text: briefText, parsed: Boolean(rules) });
    router.push("/scenes");
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          title="Create"
          subtitle="Step 1 of 3 — source, Whop brief and clip style."
        />
        <FlowStepper active="source" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <Panel
            title="Source"
            hint="Paste a YouTube link or pick a video from this device."
          >
            <label
              htmlFor="yt-url"
              className="text-xs font-medium text-text-muted"
            >
              YouTube URL
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="yt-url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=…"
                className={fieldClass}
              />
              <button
                type="button"
                onClick={() => {
                  if (url.trim()) goScenes("youtube", url.trim());
                }}
                className={btnSecondary}
              >
                Fetch
              </button>
            </div>

            <div className="my-4 flex items-center gap-3 text-[11px] tracking-wider text-text-muted uppercase">
              <span className="h-px flex-1 bg-border" />
              or
              <span className="h-px flex-1 bg-border" />
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="video/*"
              className="sr-only"
              aria-label="Upload video file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFileName(file.name);
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center gap-3 rounded-lg border border-dashed border-border-strong bg-bg-app px-4 py-4 text-left transition hover:border-accent"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                ↑
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-text">
                  {fileName ?? "Upload"}
                </span>
                <span className="block text-xs text-text-muted">
                  {fileName
                    ? "Stays on this device — click to replace"
                    : "MP4, MOV or MKV · stays on this device"}
                </span>
              </span>
            </button>
          </Panel>

          <Panel
            title="Whop brief"
            hint="Paste the offer's clipping rules. Clipper turns them into checks."
            action={
              <button
                type="button"
                className={`${btnSecondary} shrink-0 px-3 py-2`}
                onClick={() => runParse()}
              >
                Parse brief
              </button>
            }
          >
            <textarea
              aria-label="Whop brief"
              rows={9}
              value={briefText}
              onChange={(e) => {
                setBriefText(e.target.value);
                setRules(null);
                saveBriefStub({ text: e.target.value, parsed: false });
              }}
              placeholder="Paste the Whop offer brief here…"
              className={`${fieldClass} studio-scroll resize-y font-mono-tc text-xs leading-relaxed`}
            />

            <div className="mt-4" aria-live="polite">
              <p className="text-xs font-semibold tracking-wider text-text-muted uppercase">
                Parsed rules
              </p>
              {rules ? (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <Chip
                    label="Duration"
                    value={`${rules.minSec}–${rules.maxSec}s`}
                  />
                  <Chip label="Format" value={rules.aspect} />
                  <Chip label="CTA" value={rules.cta ?? "Not required"} />
                  <Chip
                    label="Language"
                    value={
                      rules.language
                        ? languageLabel(rules.language)
                        : "EN or Filipino"
                    }
                  />
                  {rules.hashtags.map((tag) => (
                    <Chip key={tag} label="Hashtag" value={tag} />
                  ))}
                  {rules.bannedWords.map((word) => (
                    <Chip key={word} label="Banned" value={word} tone="danger" />
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-text-muted">
                  Not parsed yet — press{" "}
                  <span className="font-semibold text-text">Parse brief</span>{" "}
                  to see duration, format, CTA, banned words, hashtags and
                  language.
                </p>
              )}
            </div>
          </Panel>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <Panel title="Clip style">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-5">
              <div className="flex min-w-0 flex-col gap-5">
                <div>
                  <p className="mb-2 text-xs font-medium text-text-muted">
                    Framing
                  </p>
                  <SegmentedControl
                    options={FRAMINGS}
                    value={settings.framing}
                    onChange={(framing) => persist({ ...settings, framing })}
                  />
                  {rules && rules.aspect !== settings.framing ? (
                    <p className="mt-2 text-xs text-status-warn">
                      Brief asks for {rules.aspect}.
                    </p>
                  ) : null}
                </div>
                <div>
                  <p className="mb-2 text-xs font-medium text-text-muted">
                    Caption
                  </p>
                  <div
                    role="radiogroup"
                    aria-label="Caption style"
                    className="flex flex-col gap-2"
                  >
                    {CAPTIONS.map((style) => (
                      <button
                        key={style}
                        type="button"
                        role="radio"
                        aria-checked={settings.captions === style}
                        onClick={() =>
                          persist({ ...settings, captions: style })
                        }
                        className={
                          settings.captions === style
                            ? "rounded-lg border border-accent bg-accent/10 px-3 py-2.5 text-left"
                            : "rounded-lg border border-border-strong bg-bg-app px-3 py-2.5 text-left transition hover:bg-bg-panel-raised"
                        }
                      >
                        <span className="block text-sm font-semibold text-text">
                          {style}
                        </span>
                        <span className="block text-xs text-text-muted">
                          {style === "Bold"
                            ? "Big blocks, highlighted keyword"
                            : style === "Karaoke"
                              ? "Word-by-word colour sweep"
                              : "Small, clean lower third"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-medium text-text-muted">
                    Language
                  </p>
                  <SegmentedControl
                    options={LANGUAGES}
                    value={settings.language}
                    onChange={(language) => persist({ ...settings, language })}
                  />
                </div>
              </div>
              <div className="relative flex h-64 w-36 items-center justify-center overflow-hidden rounded-xl border border-border-strong bg-bg-stage">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/preview-scene.jpg"
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-90"
                />
                <span className="absolute right-2 top-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {settings.framing}
                </span>
                <div className="absolute inset-x-2 bottom-4 text-center">
                  <span className="inline-block rounded bg-accent px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-accent-ink uppercase">
                    {settings.captions === "Minimal" ? "hook" : "MOST"}
                  </span>
                </div>
              </div>
            </div>
          </Panel>

          <button
            type="button"
            className={`${btnPrimary} py-3.5 text-base`}
            onClick={() => {
              if (!rules) runParse();
              goScenes(
                url.trim() ? "youtube" : "file",
                url.trim() || fileName || "local-source.mp4",
              );
            }}
          >
            Continue to scenes →
          </button>
        </div>
      </div>
    </div>
  );
}
