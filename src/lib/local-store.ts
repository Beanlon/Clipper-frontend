/**
 * Local-file UX stubs — IndexedDB / localStorage for media metadata.
 * No cloud media uploads in MVP.
 */

export type ClipStatus = "ready" | "processing" | "draft";

export type CaptionStyle = "Bold" | "Karaoke" | "Minimal";

export type LibraryItem = {
  id: string;
  title: string;
  filename: string;
  captionOverlay: string;
  offer: string;
  status: ClipStatus;
  scenes: number;
  captionStyle: CaptionStyle;
  framing: "9:16" | "16:9" | "1:1";
  language: string;
  durationLabel: string;
  sizeLabel: string;
  editedLabel: string;
  progress?: number;
  progressLabel?: string;
  local: true;
};

export type CreateSettings = {
  captions: CaptionStyle;
  framing: "9:16" | "16:9" | "1:1";
  language: "English" | "Filipino";
  scenesMode: "Manual slider";
  projectName: string;
  exportPath: string;
};

export type SceneRange = {
  id: string;
  label: string;
  inSec: number;
  outSec: number;
  suggested?: boolean;
};

const AUTH_KEY = "clipper.auth";
const AUTH_EMAIL_KEY = "clipper.auth.email";
const SETTINGS_KEY = "clipper.createSettings";
const SCENES_KEY = "clipper.scenes";
const SOURCE_KEY = "clipper.source";
const BRIEF_KEY = "clipper.brief";

export const DEFAULT_SETTINGS: CreateSettings = {
  captions: "Bold",
  framing: "9:16",
  language: "English",
  scenesMode: "Manual slider",
  projectName: "A little further",
  exportPath: "~/Downloads/Clipper",
};

export const MOCK_LIBRARY: LibraryItem[] = [
  {
    id: "1",
    title: "Why most traders quit in week 2",
    filename: "tradeflow-qna-full.mp4",
    captionOverlay: "MOST TRADERS QUIT.",
    offer: "TradeFlow Academy",
    status: "ready",
    scenes: 3,
    captionStyle: "Bold",
    framing: "9:16",
    language: "EN",
    durationLabel: "00:42",
    sizeLabel: "3 clips",
    editedLabel: "2h ago",
    local: true,
  },
  {
    id: "2",
    title: "Paano kumita sa reselling",
    filename: "resell-kings.mp4",
    captionOverlay: "RESELL KINGS.",
    offer: "Resell Kings PH",
    status: "ready",
    scenes: 2,
    captionStyle: "Bold",
    framing: "9:16",
    language: "FIL",
    durationLabel: "00:31",
    sizeLabel: "2 clips",
    editedLabel: "Yesterday",
    local: true,
  },
  {
    id: "3",
    title: "3 AI tools nobody talks about",
    filename: "ai-creator-lab.mp4",
    captionOverlay: "AI TOOLS.",
    offer: "AI Creator Lab",
    status: "processing",
    scenes: 4,
    captionStyle: "Karaoke",
    framing: "9:16",
    language: "EN",
    durationLabel: "00:55",
    sizeLabel: "—",
    editedLabel: "Just now",
    progress: 64,
    progressLabel: "Captioning 2 of 4",
    local: true,
  },
  {
    id: "4",
    title: "Gym split that actually works",
    filename: "iron-protocol.mp4",
    captionOverlay: "WAIT FOR IT.",
    offer: "Iron Protocol",
    status: "draft",
    scenes: 0,
    captionStyle: "Minimal",
    framing: "9:16",
    language: "EN",
    durationLabel: "—",
    sizeLabel: "Brief parsed · no scenes yet",
    editedLabel: "3d ago",
    local: true,
  },
];

export const DEFAULT_SCENES: SceneRange[] = [
  { id: "s1", label: "01 A little further", inSec: 8, outSec: 40 },
  {
    id: "s2",
    label: "02 The ridge walk",
    inSec: 64,
    outSec: 88,
    suggested: true,
  },
  {
    id: "s3",
    label: "03 Above the clouds",
    inSec: 120,
    outSec: 150,
    suggested: true,
  },
];

export const SOURCE_DURATION_SEC = 3 * 60 + 42;

export function isSignedIn(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(AUTH_KEY) === "1";
  } catch {
    return false;
  }
}

export function getSignedInEmail(): string {
  if (typeof window === "undefined") return "alex@studio.com";
  try {
    return localStorage.getItem(AUTH_EMAIL_KEY) || "alex@studio.com";
  } catch {
    return "alex@studio.com";
  }
}

export function signInMock(email?: string): void {
  localStorage.setItem(AUTH_KEY, "1");
  if (email) localStorage.setItem(AUTH_EMAIL_KEY, email);
}

export function signOutMock(): void {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(AUTH_EMAIL_KEY);
}

export function loadSettings(): CreateSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: CreateSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadScenes(): SceneRange[] {
  if (typeof window === "undefined") return DEFAULT_SCENES;
  try {
    const raw = localStorage.getItem(SCENES_KEY);
    if (!raw) return DEFAULT_SCENES;
    return JSON.parse(raw) as SceneRange[];
  } catch {
    return DEFAULT_SCENES;
  }
}

export function saveScenes(scenes: SceneRange[]): void {
  localStorage.setItem(SCENES_KEY, JSON.stringify(scenes));
}

export function saveSourceStub(payload: {
  kind: "youtube" | "file";
  label: string;
}): void {
  localStorage.setItem(
    SOURCE_KEY,
    JSON.stringify({ ...payload, at: Date.now() }),
  );
}

export function loadSourceStub(): { kind: string; label: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SOURCE_KEY);
    return raw ? (JSON.parse(raw) as { kind: string; label: string }) : null;
  } catch {
    return null;
  }
}

export function saveBriefStub(payload: {
  text: string;
  parsed: boolean;
}): void {
  localStorage.setItem(BRIEF_KEY, JSON.stringify({ ...payload, at: Date.now() }));
}

export function loadBriefStub(): { text: string; parsed: boolean } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(BRIEF_KEY);
    return raw
      ? (JSON.parse(raw) as { text: string; parsed: boolean })
      : null;
  } catch {
    return null;
  }
}

/** Stub: "save to device" creates a local download of a placeholder text file. */
export function saveClipToDevice(filename = "clipper-export.txt"): void {
  const blob = new Blob(
    [
      "Clipper local export stub\n",
      "Media stays on this device — no cloud upload.\n",
      `Generated: ${new Date().toISOString()}\n`,
    ],
    { type: "text/plain" },
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
