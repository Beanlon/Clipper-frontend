"use client";

import { useEffect, useMemo, useState } from "react";
import { AuthGate } from "@/components/AuthGate";
import { AppShell } from "@/components/AppShell";
import { AssetPanel } from "@/components/editor/AssetPanel";
import { InspectorPanel } from "@/components/editor/InspectorPanel";
import { PreviewPlayer } from "@/components/editor/PreviewPlayer";
import { Timeline } from "@/components/editor/Timeline";
import { TopBar } from "@/components/editor/TopBar";
import {
  type AspectRatio,
  DETECTED_CLIPS,
  type DetectedClip,
  TIMELINE_CLIPS,
} from "@/lib/editor-demo";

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
  const [moments, setMoments] = useState<DetectedClip[]>(DETECTED_CLIPS);
  const [activeMomentId, setActiveMomentId] = useState(DETECTED_CLIPS[0]!.id);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [playhead, setPlayhead] = useState(0.4);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [zoom, setZoom] = useState(48);
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [selectedClipId, setSelectedClipId] = useState<string | null>("v1");

  const activeMoment = useMemo(
    () => moments.find((m) => m.id === activeMomentId) ?? moments[0]!,
    [moments, activeMomentId],
  );

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setPlayhead((prev) => {
        const next = Number((prev + 0.1).toFixed(2));
        if (next >= activeMoment.durationSec) {
          setIsPlaying(false);
          return activeMoment.durationSec;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [isPlaying, activeMoment.durationSec]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "Space") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const updateMoment = (patch: Partial<DetectedClip>) => {
    setMoments((prev) =>
      prev.map((m) => (m.id === activeMoment.id ? { ...m, ...patch } : m)),
    );
  };

  const selectMoment = (id: string) => {
    setActiveMomentId(id);
    setPlayhead(0.2);
    setIsPlaying(false);
    setSelectedClipId("v1");
  };

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-editor-bg text-text">
      <TopBar
        title="Founder_Podcast_Ep42"
        aspectRatio={aspectRatio}
        totalDuration={activeMoment.durationSec}
        onAspectRatioChange={setAspectRatio}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <AssetPanel
          moments={moments}
          activeMomentId={activeMoment.id}
          onSelectMoment={selectMoment}
        />
        <PreviewPlayer
          aspectRatio={aspectRatio}
          activeMoment={activeMoment}
          playhead={playhead}
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onSeek={setPlayhead}
          onToggleMute={() => setIsMuted((m) => !m)}
          onUpdateMoment={updateMoment}
        />
        <InspectorPanel
          activeMoment={activeMoment}
          aspectRatio={aspectRatio}
          playhead={playhead}
          clipCount={TIMELINE_CLIPS.length}
          onSeek={setPlayhead}
          onUpdateMoment={updateMoment}
        />
      </div>

      <Timeline
        clips={TIMELINE_CLIPS}
        playhead={Math.min(playhead, activeMoment.durationSec)}
        totalDuration={activeMoment.durationSec}
        zoom={zoom}
        snapEnabled={snapEnabled}
        selectedClipId={selectedClipId}
        onSelectClip={setSelectedClipId}
        onSeek={setPlayhead}
        onZoomChange={setZoom}
        onToggleSnap={() => setSnapEnabled((s) => !s)}
      />
    </div>
  );
}
