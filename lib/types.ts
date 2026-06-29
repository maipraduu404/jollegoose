export type Trait =
  | "accountant"
  | "visionary"
  | "chill"
  | "kind"
  | "hustler"
  | "pro";

export type Scores = Record<Trait, number>;

export interface Choice {
  /** Stable id used for analytics */
  id: string;
  label: string;
  /** Points added to each trait when this choice is picked */
  effects: Partial<Scores>;
}

export interface Scene {
  id: number;
  /** Short title shown above the story */
  title: string;
  /**
   * Big centered headline shown on its own before the scene opens.
   * Each string is one line. Omit to skip the headline screen (e.g. for a
   * scene that is a direct continuation of the previous moment).
   */
  heading?: string[];
  /** Each string is one line, faded in one after another */
  story: string[];
  /** The decision prompt shown above the choices */
  question: string;
  choices: Choice[];
}

export interface DuckResult {
  key: Trait;
  name: string;
  tagline: string;
  description: string;
  /** The JelloDucks product hook tied to this personality */
  hook: string;
  color: string;
}
