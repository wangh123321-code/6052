export interface AnimationFrame {
  svgData: string;
  duration: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface PracticePath {
  points: Point[];
  tolerance: number;
}

export interface Step {
  id: string;
  order: number;
  title: string;
  instruction: string;
  animationFrames: AnimationFrame[];
  practicePath?: PracticePath;
}

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Course {
  id: string;
  name: string;
  difficulty: Difficulty;
  description: string;
  coverImage: string;
  steps: Step[];
}

export interface StepProgress {
  stepId: string;
  completed: boolean;
  practiceScore?: number;
}

export interface CourseProgress {
  courseId: string;
  currentStepIndex: number;
  steps: StepProgress[];
  lastVisited: number;
}

export type PracticeResult = "perfect" | "good" | "needs_correction";

export interface GestureEvaluation {
  result: PracticeResult;
  deviation: number;
  deviationPoints: Point[];
}
