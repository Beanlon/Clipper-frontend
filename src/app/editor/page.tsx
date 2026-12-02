"use client";

import { AppShell } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { ClipEditor } from "@/components/editor/ClipEditor";

export default function ClipEditorPage() {
  return (
    <AuthGate>
      <AppShell>
        <ClipEditor />
      </AppShell>
    </AuthGate>
  );
}
