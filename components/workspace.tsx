"use client";

import type { Workspace } from "@/lib/generated/prisma/client";

interface WorkspaceClientProps {
  initialPrompt: string | null;
  workspace: Workspace | null;
  userCredits: number;
  userId: string;
  userPlan: string;
}

export function WorkspaceClient({
  initialPrompt,
  workspace,
  userCredits,
  userId,
  userPlan,
}: WorkspaceClientProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 pt-24 text-white">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#111111] p-6">
        <h1 className="font-serif text-2xl text-white/90">
          {workspace?.title ?? "New Workspace"}
        </h1>
        {initialPrompt && (
          <p className="mt-2 text-sm text-white/60">Prompt: {initialPrompt}</p>
        )}
        <p className="mt-4 text-xs text-white/40">
          Plan: {userPlan} · Credits: {userCredits} · User: {userId}
        </p>
      </div>
    </div>
  );
}
