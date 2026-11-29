"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  SegmentedControl,
  WorkspaceTopBar,
} from "@/components/WorkspaceChrome";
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
    <>
      <WorkspaceTopBar crumb="Settings" />
      <div className="flex-1 px-8 py-7">
        <div className="mb-7">
          <h1 className="font-brand text-[30px] font-bold text-text">
            Make it your workspace.
          </h1>
          <p className="mt-1.5 text-[14px] text-text-muted">
            A few defaults. Less setup between good ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <section className="rounded-2xl border border-border bg-bg-panel p-5">
              <p className="mb-4 text-[13px] font-semibold text-text">Account</p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-bg-accent-soft text-sm font-bold text-accent">
                    AR
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-text">
                      Alex Reyes
                    </p>
                    <p className="text-[12px] text-text-muted">{email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    signOutMock();
                    router.replace("/login");
                  }}
                  className="rounded-xl border border-border-strong px-4 py-2.5 text-[13px] text-text"
                >
                  Sign out
                </button>
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-bg-panel p-5">
              <p className="mb-4 text-[13px] font-semibold text-text">
                Your creative defaults
              </p>

              <p className="mb-1.5 text-[12px] text-text-muted">Framing</p>
              <SegmentedControl
                options={FRAMINGS}
                value={settings.framing}
                onChange={(framing) => persistLocal({ ...settings, framing })}
              />

              <p className="mt-5 mb-1.5 text-[12px] text-text-muted">
                Caption style
              </p>
              <SegmentedControl
                options={CAPTIONS}
                value={settings.captions}
                onChange={(captions) => persistLocal({ ...settings, captions })}
              />

              <p className="mt-5 mb-1.5 text-[12px] text-text-muted">
                ASR language
              </p>
              <SegmentedControl
                options={LANGUAGES}
                value={settings.language}
                onChange={(language) => persistLocal({ ...settings, language })}
              />
            </section>

            <section className="rounded-2xl border border-border bg-bg-panel p-5">
              <p className="mb-4 text-[13px] font-semibold text-text">
                Local storage
              </p>
              <label className="mb-1.5 block text-[12px] text-text-muted">
                Export location
              </label>
              <div className="mb-4 flex gap-2">
                <input
                  value={settings.exportPath}
                  onChange={(e) =>
                    persistLocal({ ...settings, exportPath: e.target.value })
                  }
                  className="min-w-0 flex-1 rounded-xl border border-border-strong bg-bg-app px-3.5 py-3 text-[13px] text-text outline-none focus:border-accent"
                />
                <button
                  type="button"
                  className="rounded-xl border border-border-strong px-4 py-3 text-[13px] text-text"
                >
                  Change
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-bg-sidebar px-3.5 py-3">
                <div>
                  <p className="text-[13px] font-medium text-text">
                    1.2 GB used
                  </p>
                  <p className="text-[11px] text-text-muted">
                    Thumbnails, waveforms &amp; previews
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-xl border border-border-strong px-3 py-2 text-[12px] text-text-muted"
                >
                  Clear cache
                </button>
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-bg-panel p-5">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
              Local by design
            </p>
            <h2 className="mt-2 text-[22px] font-bold text-text">
              Your files. Your device.
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-text-muted">
              Clipper keeps creative work local. Identity and project metadata
              can sync; media never leaves this machine in MVP.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] text-text-faint uppercase">
                  What syncs
                </p>
                <ul className="mt-2 space-y-1.5 text-[12px] text-text-muted">
                  <li>• Project names &amp; metadata</li>
                  <li>• Scene markers</li>
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] text-text-faint uppercase">
                  What stays here
                </p>
                <ul className="mt-2 space-y-1.5 text-[12px] text-text-muted">
                  <li>• Source video &amp; audio</li>
                  <li>• Exports &amp; cache</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSettings(loadSettings());
              setDirty(false);
            }}
            className="rounded-xl border border-border-strong px-4 py-2.5 text-[13px] text-text"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            className="rounded-xl bg-accent px-4 py-2.5 text-[13px] font-semibold text-accent-ink disabled:opacity-60"
            disabled={!dirty}
          >
            Save settings
          </button>
        </div>
      </div>
    </>
  );
}
