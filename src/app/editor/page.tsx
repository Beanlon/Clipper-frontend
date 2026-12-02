"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { AssetPanel } from "@/components/editor/AssetPanel";
import { EditorTimeline } from "@/components/editor/EditorTimeline";
import { EditorTopBar } from "@/components/editor/EditorTopBar";
import { InspectorPanel } from "@/components/editor/InspectorPanel";
import { PreviewStage } from "@/components/editor/PreviewStage";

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
  const [ratio, setRatio] = useState<(typeof RATIOS)[number]>("9:16");
  const [activeClip, setActiveClip] = useState("m1");
  const [playing, setPlaying] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const playhead = 2.4;
  const duration = 32;

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-editor-bg text-text">
      <EditorTopBar
        title="Founder_Podcast_Ep42"
        ratio={ratio}
        onRatioChange={setRatio}
      />

      <div className="flex min-h-0 flex-1">
        <AssetPanel activeId={activeClip} onSelect={setActiveClip} />
        <PreviewStage
          ratio={ratio}
          playing={playing}
          onTogglePlay={() => setPlaying((p) => !p)}
          playhead={playhead}
          duration={duration}
          captionsOn={captionsOn}
          onToggleCaptions={() => setCaptionsOn((c) => !c)}
          activeWord="Publishing"
        />
        <InspectorPanel
          playhead={playhead}
          captionsOn={captionsOn}
          onCaptionsChange={setCaptionsOn}
        />
      </div>

      <EditorTimeline playhead={playhead} />
    </div>
  );
}
