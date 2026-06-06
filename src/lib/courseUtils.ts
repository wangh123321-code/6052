import type { Point, PracticePath, CourseProgress, Course, Step, GestureEvaluation, PracticeResult } from "@/types/course";

export function euclideanDistance(p1: Point, p2: Point): number {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}

export function frechetDistance(P: Point[], Q: Point[]): number {
  const pLen = P.length;
  const qLen = Q.length;
  
  if (pLen === 0 || qLen === 0) return 1;
  
  const ca: number[][] = Array(pLen).fill(null).map(() => Array(qLen).fill(-1));
  
  function c(i: number, j: number): number {
    if (ca[i][j] > -1) return ca[i][j];
    const d = euclideanDistance(P[i], Q[j]);
    if (i === 0 && j === 0) {
      ca[i][j] = d;
    } else if (i > 0 && j === 0) {
      ca[i][j] = Math.max(c(i - 1, 0), d);
    } else if (i === 0 && j > 0) {
      ca[i][j] = Math.max(c(0, j - 1), d);
    } else if (i > 0 && j > 0) {
      ca[i][j] = Math.max(Math.min(Math.min(c(i - 1, j), c(i - 1, j - 1)), c(i, j - 1)), d);
    } else {
      ca[i][j] = Infinity;
    }
    return ca[i][j];
  }
  
  return c(pLen - 1, qLen - 1);
}

export function normalizePoints(points: Point[], width: number, height: number): Point[] {
  return points.map(p => ({
    x: p.x / width,
    y: p.y / height
  }));
}

export function resamplePath(points: Point[], targetLength: number = 50): Point[] {
  if (points.length < 2) return points;
  
  const result: Point[] = [points[0]];
  let totalLength = 0;
  const segmentLengths: number[] = [];
  
  for (let i = 1; i < points.length; i++) {
    const d = euclideanDistance(points[i - 1], points[i]);
    segmentLengths.push(d);
    totalLength += d;
  }
  
  if (totalLength === 0) return points;
  
  const interval = totalLength / (targetLength - 1);
  let currentPos = 0;
  let currentSegment = 0;
  let accumulatedLength = 0;
  
  while (result.length < targetLength && currentSegment < segmentLengths.length) {
    const segmentEnd = accumulatedLength + segmentLengths[currentSegment];
    
    while (currentPos <= segmentEnd && result.length < targetLength) {
      const t = (currentPos - accumulatedLength) / segmentLengths[currentSegment];
      const p1 = points[currentSegment];
      const p2 = points[currentSegment + 1];
      result.push({
        x: p1.x + t * (p2.x - p1.x),
        y: p1.y + t * (p2.y - p1.y)
      });
      currentPos += interval;
    }
    
    accumulatedLength = segmentEnd;
    currentSegment++;
  }
  
  while (result.length < targetLength) {
    result.push({ ...points[points.length - 1] });
  }
  
  return result;
}

export function evaluateGesture(
  userPath: Point[],
  practicePath: PracticePath,
  canvasWidth: number,
  canvasHeight: number
): GestureEvaluation {
  const normalizedUser = normalizePoints(userPath, canvasWidth, canvasHeight);
  const resampledUser = resamplePath(normalizedUser);
  const resampledTarget = resamplePath(practicePath.points);
  
  const distance = frechetDistance(resampledUser, resampledTarget);
  const maxPossibleDistance = Math.sqrt(2);
  const deviationPercent = Math.min(100, (distance / maxPossibleDistance) * 100);
  
  const deviationPoints: Point[] = [];
  const threshold = practicePath.tolerance;
  
  for (let i = 0; i < resampledUser.length; i++) {
    const minDist = Math.min(
      ...resampledTarget.map(tp => euclideanDistance(resampledUser[i], tp))
    );
    if (minDist > threshold) {
      deviationPoints.push({
        x: resampledUser[i].x * canvasWidth,
        y: resampledUser[i].y * canvasHeight
      });
    }
  }
  
  let result: PracticeResult;
  if (deviationPercent <= 10) {
    result = "perfect";
  } else if (deviationPercent <= 25) {
    result = "good";
  } else {
    result = "needs_correction";
  }
  
  return {
    result,
    deviation: deviationPercent,
    deviationPoints
  };
}

const STORAGE_KEY = "paper-cutting-progress";

export function loadAllProgress(): Record<string, CourseProgress> {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function saveAllProgress(progress: Record<string, CourseProgress>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error("Failed to save progress:", e);
  }
}

export function getCourseProgress(courseId: string): CourseProgress | null {
  const all = loadAllProgress();
  return all[courseId] || null;
}

export function initCourseProgress(course: Course): CourseProgress {
  const existing = getCourseProgress(course.id);
  if (existing) return existing;
  
  const progress: CourseProgress = {
    courseId: course.id,
    currentStepIndex: 0,
    steps: course.steps.map(s => ({
      stepId: s.id,
      completed: false
    })),
    lastVisited: Date.now()
  };
  
  const all = loadAllProgress();
  all[course.id] = progress;
  saveAllProgress(all);
  return progress;
}

export function updateStepProgress(
  courseId: string,
  stepId: string,
  completed: boolean,
  practiceScore?: number
): void {
  const all = loadAllProgress();
  if (!all[courseId]) return;
  
  const stepProgress = all[courseId].steps.find(s => s.stepId === stepId);
  if (stepProgress) {
    stepProgress.completed = completed;
    if (practiceScore !== undefined) {
      stepProgress.practiceScore = practiceScore;
    }
  }
  
  if (completed) {
    const course = all[courseId];
    const currentStepIdx = course.steps.findIndex(s => s.stepId === stepId);
    if (currentStepIdx >= course.currentStepIndex) {
      course.currentStepIndex = Math.min(currentStepIdx + 1, course.steps.length - 1);
    }
  }
  
  all[courseId].lastVisited = Date.now();
  saveAllProgress(all);
}

export function setCurrentStep(courseId: string, stepIndex: number): void {
  const all = loadAllProgress();
  if (!all[courseId]) return;
  
  all[courseId].currentStepIndex = stepIndex;
  all[courseId].lastVisited = Date.now();
  saveAllProgress(all);
}

export function isStepUnlocked(course: Course, stepIndex: number, progress: CourseProgress): boolean {
  if (stepIndex === 0) return true;
  const prevStep = course.steps[stepIndex - 1];
  const prevProgress = progress.steps.find(s => s.stepId === prevStep.id);
  return prevProgress?.completed || false;
}

export function getCourseCompletionPercent(course: Course, progress: CourseProgress): number {
  if (!progress || progress.steps.length === 0) return 0;
  const completed = progress.steps.filter(s => s.completed).length;
  return Math.round((completed / progress.steps.length) * 100);
}

export function getDifficultyLabel(difficulty: string): string {
  const labels: Record<string, string> = {
    beginner: "入门",
    intermediate: "中级",
    advanced: "高级"
  };
  return labels[difficulty] || difficulty;
}

export function getResultLabel(result: PracticeResult): string {
  const labels: Record<PracticeResult, string> = {
    perfect: "完美",
    good: "良好",
    needs_correction: "需纠正"
  };
  return labels[result];
}

export function getStepEstimatedDuration(step: Step): number {
  const animationDuration = step.animationFrames.reduce((sum, frame) => sum + frame.duration, 0);
  return animationDuration + 30000;
}

export function getCourseEstimatedDuration(course: Course): number {
  return course.steps.reduce((sum, step) => sum + getStepEstimatedDuration(step), 0);
}

export function getCompletedDuration(course: Course, progress: CourseProgress): number {
  const completedStepIds = progress.steps.filter(s => s.completed).map(s => s.stepId);
  return course.steps
    .filter(step => completedStepIds.includes(step.id))
    .reduce((sum, step) => sum + getStepEstimatedDuration(step), 0);
}

export function getRemainingDuration(course: Course, progress: CourseProgress): number {
  const total = getCourseEstimatedDuration(course);
  const completed = getCompletedDuration(course, progress);
  return Math.max(0, total - completed);
}

export function formatDurationMinutes(ms: number): number {
  return Math.ceil(ms / 60000);
}
