"use client";

import { useEffect, useState } from "react";
import type { Choice, Scene } from "@/lib/types";
import StoryLines from "./StoryLines";

interface SceneViewProps {
  scene: Scene;
  onChoose: (choice: Choice) => void;
}

type Phase = "heading" | "story";

export default function SceneView({ scene, onChoose }: SceneViewProps) {
  const hasHeading = !!scene.heading?.length;
  const [phase, setPhase] = useState<Phase>(hasHeading ? "heading" : "story");
  const [showChoices, setShowChoices] = useState(false);

  // Reset everything whenever we move to a new scene.
  useEffect(() => {
    setPhase(scene.heading?.length ? "heading" : "story");
    setShowChoices(false);
  }, [scene.id, scene.heading]);

  // Auto-advance the headline after a beat (longer for longer headings),
  // while still letting the user tap to continue immediately.
  useEffect(() => {
    if (phase !== "heading") return;
    const lines = scene.heading?.length ?? 1;
    const timer = setTimeout(() => setPhase("story"), 1600 + lines * 700);
    return () => clearTimeout(timer);
  }, [phase, scene.heading]);

  if (phase === "heading" && scene.heading) {
    return (
      <button
        type="button"
        onClick={() => setPhase("story")}
        className="flex min-h-[60vh] w-full flex-col items-center justify-center text-center focus:outline-none"
        aria-label="แตะเพื่อไปต่อ"
      >
        <div className="space-y-2">
          {scene.heading.map((line, i) => (
            <p
              key={i}
              className="animate-fade-in-up font-serif text-3xl font-bold leading-snug text-slate-900"
              style={{ animationDelay: `${i * 350}ms` }}
            >
              {line}
            </p>
          ))}
        </div>
        <span className="mt-10 animate-fade-in-up text-xs text-slate-400 [animation-delay:1000ms]">
          แตะเพื่อไปต่อ
        </span>
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center text-center">
      <p className="mb-5 text-xs font-medium uppercase tracking-widest text-brand">
        {scene.title}
      </p>

      <StoryLines lines={scene.story} onComplete={() => setShowChoices(true)} />

      {!showChoices && (
        <button
          type="button"
          onClick={() => setShowChoices(true)}
          className="mt-8 text-sm text-slate-400 underline-offset-4 hover:underline"
        >
          ข้ามไปเลือกเลย
        </button>
      )}

      {showChoices && (
        <div className="mt-10 w-full">
          <p className="animate-fade-in-up text-base font-semibold text-slate-900">
            {scene.question}
          </p>

          <div className="mt-4 flex flex-col gap-3">
            {scene.choices.map((choice, i) => (
              <button
                key={choice.id}
                type="button"
                onClick={() => onChoose(choice)}
                style={{ animationDelay: `${250 + i * 180}ms` }}
                className="group animate-fade-in-up rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-[15px] leading-relaxed text-slate-700 shadow-sm transition-all hover:border-brand hover:bg-brand/5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand active:scale-[0.99]"
              >
                {choice.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
