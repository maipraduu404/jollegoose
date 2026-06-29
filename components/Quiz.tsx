"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Choice, Scores, Trait } from "@/lib/types";
import { STORY } from "@/lib/story";
import {
  RESULTS,
  emptyScores,
  isTrait,
  resolveResult,
} from "@/lib/results";
import { logChoice, logResult } from "@/lib/analytics";
import ProgressDots from "./ProgressDots";
import SceneView from "./SceneView";
import ResultView from "./ResultView";
import Epilogue from "./Epilogue";

interface QuizProps {
  /** When present (from ?result=), jump straight to that result */
  initialResult?: Trait;
}

type Stage =
  | { kind: "intro" }
  | { kind: "scene"; index: number }
  | { kind: "epilogue"; trait: Trait }
  | { kind: "result"; trait: Trait };

export default function Quiz({ initialResult }: QuizProps) {
  const [stage, setStage] = useState<Stage>(
    initialResult
      ? { kind: "result", trait: initialResult }
      : { kind: "intro" }
  );
  const [scores, setScores] = useState<Scores>(emptyScores);

  // Keep the URL in sync so a shared/result state survives a refresh.
  const syncUrl = useCallback((trait: Trait | null) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (trait) url.searchParams.set("result", trait);
    else url.searchParams.delete("result");
    window.history.replaceState({}, "", url.toString());
  }, []);

  // If the browser back/forward changes ?result=, reflect it.
  useEffect(() => {
    function onPop() {
      const param = new URLSearchParams(window.location.search).get("result");
      if (isTrait(param)) setStage({ kind: "result", trait: param });
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const handleChoose = useCallback(
    (sceneIndex: number, choice: Choice) => {
      logChoice(STORY[sceneIndex].id, choice.id, choice.label);

      setScores((prev) => {
        const next = { ...prev };
        for (const [trait, value] of Object.entries(choice.effects)) {
          next[trait as Trait] += value ?? 0;
        }

        const isLast = sceneIndex === STORY.length - 1;
        if (isLast) {
          const trait = resolveResult(next);
          logResult(trait);
          // Hold on the epilogue beat before revealing the result.
          setStage({ kind: "epilogue", trait });
          window.scrollTo({ top: 0 });
        } else {
          setStage({ kind: "scene", index: sceneIndex + 1 });
        }
        return next;
      });
    },
    []
  );

  const revealResult = useCallback(
    (trait: Trait) => {
      syncUrl(trait);
      setStage({ kind: "result", trait });
      window.scrollTo({ top: 0 });
    },
    [syncUrl]
  );

  const restart = useCallback(() => {
    setScores(emptyScores());
    syncUrl(null);
    setStage({ kind: "scene", index: 0 });
    window.scrollTo({ top: 0 });
  }, [syncUrl]);

  const currentIndex = stage.kind === "scene" ? stage.index : 0;

  const content = useMemo(() => {
    if (stage.kind === "intro") {
      return (
        <Intro onStart={() => setStage({ kind: "scene", index: 0 })} />
      );
    }
    if (stage.kind === "epilogue") {
      return <Epilogue onReveal={() => revealResult(stage.trait)} />;
    }
    if (stage.kind === "result") {
      return (
        <ResultView result={RESULTS[stage.trait]} onReplay={restart} />
      );
    }
    return (
      <SceneView
        key={stage.index}
        scene={STORY[stage.index]}
        onChoose={(choice) => handleChoose(stage.index, choice)}
      />
    );
  }, [stage, handleChoose, restart, revealResult]);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-16 pt-8">
      {stage.kind === "scene" && (
        <div className="mb-10">
          <ProgressDots total={STORY.length} current={currentIndex} />
        </div>
      )}
      <div className="flex flex-1 flex-col justify-center">{content}</div>
    </main>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center text-center animate-fade-in-up">
      <p className="text-xs font-medium uppercase tracking-widest text-brand">
        JelloDucks
      </p>
      <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-slate-900">
        บ้านที่รอคุณอยู่
      </h1>
      <p className="mt-5 font-serif text-lg leading-relaxed text-slate-600">
        ปู่จากไป เหลือไว้แค่กุญแจร้านเก่าหนึ่งดอก
        <br />
        เรื่องสั้นที่ทุกทางเลือกเป็นของคุณ
        <br />
        และตอนจบ จะบอกว่าคุณเป็นคนแบบไหน
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-10 rounded-2xl bg-brand px-10 py-4 font-semibold text-white shadow-md transition-transform hover:bg-brand-dark active:scale-[0.99]"
      >
        เริ่มเรื่อง
      </button>
      <p className="mt-6 text-xs text-slate-400">ใช้เวลาประมาณ 2 นาที</p>
    </div>
  );
}
