import { track } from "@vercel/analytics";

/**
 * Lightweight event logging. Sends to Vercel Analytics when available and
 * always mirrors to the console so it works locally with zero setup.
 */
export function logEvent(name: string, data: Record<string, string | number>) {
  if (typeof window !== "undefined") {
    // eslint-disable-next-line no-console
    console.log(`[analytics] ${name}`, data);
  }
  try {
    track(name, data);
  } catch {
    // Analytics is optional — never let it break the quiz.
  }
}

export function logChoice(sceneId: number, choiceId: string, label: string) {
  logEvent("scene_choice", { scene: sceneId, choice: choiceId, label });
}

export function logResult(result: string) {
  logEvent("quiz_result", { result });
}
