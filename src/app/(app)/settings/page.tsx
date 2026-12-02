"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PageHeader,
  SegmentedControl,
} from "@/components/WorkspaceChrome";
import { btnPrimary, btnSecondary, fieldClass, Panel } from "@/components/ui-bits";
import {
  DEFAULT_SETTINGS,
  getSignedInEmail,
  loadSettings,
  saveSettings,
  signOutMock,
  type CaptionStyle,
  type CreateSettings,
} from "@/lib/local-store";

const CAPTIONS: CaptionStyle[] = ["Bold", "Karaoke", "Minimal"];
const FRAMINGS = ["9:16", "16:9", "1:1"] as const;
const LANGUAGES = ["English", "Filipino"] as const;

export default function SettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<CreateSettings>(DEFAULT_SETTINGS);
  const [email, setEmail] = useState("alex@studio.com");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setSettings(loadSettings());
    setEmail(getSignedInEmail());
  }, []);

  const persistLocal = (next: CreateSettings) => {
    setSettings(next);
    setDirty(true);
  };

  const save = () => {
    saveSettings(settings);
    setDirty(false);
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-5 py-8 sm:px-8">
      <PageHeader
        title="Settings"
        subtitle="Account, defaults, and local storage."
      />

      <Panel title="Account">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent">
              AR
            </div>
            <div>
              <p className="text-sm font-semibold text-text">Alex Reyes</p>
              <p className="text-xs text-text-muted">{email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              signOutMock();
              router.replace("/login");
            }}
            className={btnSecondary}
          >
            Sign out
          </button>
        </div>
      </Panel>

      <Panel title="Defaults" hint="Used when you start a new clip.">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-text">Default framing</p>
            </div>
            <SegmentedControl
              options={FRAMINGS}
              value={settings.framing}
              onChange={(framing) => persistLocal({ ...settings, framing })}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <div>
              <p className="text-sm font-medium text-text">Caption style</p>
            </div>
            <SegmentedControl
              options={CAPTIONS}
              value={settings.captions}
              onChange={(captions) => persistLocal({ ...settings, captions })}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <div>
              <p className="text-sm font-medium text-text">ASR language</p>
              <p className="text-xs text-text-muted">
                Language Clipper listens for when transcribing.
              </p>
            </div>
            <SegmentedControl
              options={LANGUAGES}
              value={settings.language}
              onChange={(language) => persistLocal({ ...settings, language })}
            />
          </div>
        </div>
      </Panel>

      <Panel title="Storage">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
            ▣
          </span>
          <p className="text-sm leading-relaxed text-text-muted">
            <span className="font-semibold text-text">Local-first.</span> Source
            videos and generated clips stay on this device and are never
            uploaded. Clearing browser data removes them.
          </p>
        </div>
        <label className="mt-4 mb-1.5 block text-xs font-medium text-text-muted">
          Export location
        </label>
        <input
          value={settings.exportPath}
          onChange={(e) =>
            persistLocal({ ...settings, exportPath: e.target.value })
          }
          className={fieldClass}
        />
      </Panel>

      <div className="flex justify-end gap-2.5">
        <button
          type="button"
          onClick={() => {
            setSettings(loadSettings());
            setDirty(false);
          }}
          className={btnSecondary}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={save}
          className={btnPrimary}
          disabled={!dirty}
        >
          Save settings
        </button>
      </div>
    </div>
  );
}
