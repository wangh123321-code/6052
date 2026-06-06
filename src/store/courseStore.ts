import { create } from "zustand";
import type { Course, CourseProgress, GestureEvaluation, Difficulty } from "@/types/course";
import part1 from "@/data/courses-part1.json";
import part2 from "@/data/courses-part2.json";
import part3 from "@/data/courses-part3.json";
import {
  loadAllProgress,
  initCourseProgress,
  updateStepProgress,
  setCurrentStep,
  getCourseCompletionPercent,
  isStepUnlocked,
  getCourseEstimatedDuration,
  getCompletedDuration,
  getRemainingDuration,
  formatDurationMinutes
} from "@/lib/courseUtils";

interface CourseState {
  courses: Course[];
  allProgress: Record<string, CourseProgress>;
  currentCourseId: string | null;
  currentStepIndex: number;
  isPlaying: boolean;
  gestureResult: GestureEvaluation | null;
  setCurrentCourse: (courseId: string) => void;
  setCurrentStepIndex: (index: number) => void;
  togglePlaying: (playing: boolean) => void;
  setGestureResult: (result: GestureEvaluation | null) => void;
  getCourseById: (id: string) => Course | undefined;
  getCourseByIdSafe: (id: string) => Course;
  getCourseProgress: (courseId: string) => CourseProgress;
  completeStep: (stepId: string, practiceScore?: number) => void;
  getCoursePercent: (courseId: string) => number;
  isCurrentStepUnlocked: (course: Course, stepIndex: number) => boolean;
  canGoToNextStep: () => boolean;
  loadProgress: () => void;
  getCourseEstimatedMinutes: (courseId: string) => number;
  getCompletedMinutes: (courseId: string) => number;
  getRemainingMinutes: (courseId: string) => number;
  getTotalCompletedMinutes: () => number;
  getTotalRemainingMinutes: () => number;
  getTotalEstimatedMinutes: () => number;
}

const allCourses: Course[] = [...part1, ...part2, ...part3] as Course[];

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: allCourses,
  allProgress: loadAllProgress(),
  currentCourseId: null,
  currentStepIndex: 0,
  isPlaying: false,
  gestureResult: null,

  setCurrentCourse: (courseId: string) => {
    const course = get().courses.find(c => c.id === courseId);
    if (!course) {
      console.warn(`Course with id "${courseId}" not found`);
      return;
    }
    const progress = initCourseProgress(course);
    set({
      currentCourseId: courseId,
      currentStepIndex: progress.currentStepIndex
    });
  },

  setCurrentStepIndex: (index: number) => {
    const { currentCourseId, courses } = get();
    if (!currentCourseId) {
      console.warn("No course selected, cannot set step index");
      return;
    }
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) {
      console.warn(`Course with id "${currentCourseId}" not found`);
      return;
    }
    if (index < 0 || index >= course.steps.length) {
      console.warn(`Step index ${index} out of bounds for course "${currentCourseId}"`);
      return;
    }
    setCurrentStep(currentCourseId, index);
    set({ currentStepIndex: index, gestureResult: null });
  },

  togglePlaying: (playing: boolean) => {
    set({ isPlaying: playing });
  },

  setGestureResult: (result: GestureEvaluation | null) => {
    set({ gestureResult: result });
  },

  getCourseById: (id: string) => {
    return get().courses.find(c => c.id === id);
  },

  getCourseByIdSafe: (id: string) => {
    const course = get().courses.find(c => c.id === id);
    if (!course) {
      console.warn(`Course with id "${id}" not found, returning empty course`);
      return {
        id,
        name: "未知课程",
        difficulty: "beginner" as Difficulty,
        description: "课程信息不存在",
        coverImage: "",
        steps: []
      };
    }
    return course;
  },

  getCourseProgress: (courseId: string) => {
    const course = get().courses.find(c => c.id === courseId);
    if (!course) {
      return {
        courseId,
        currentStepIndex: 0,
        steps: [],
        lastVisited: Date.now()
      };
    }
    return initCourseProgress(course);
  },

  completeStep: (stepId: string, practiceScore?: number) => {
    const { currentCourseId } = get();
    if (currentCourseId) {
      updateStepProgress(currentCourseId, stepId, true, practiceScore);
      const course = get().courses.find(c => c.id === currentCourseId);
      if (course) {
        const stepIndex = course.steps.findIndex(s => s.id === stepId);
        if (stepIndex >= 0 && stepIndex < course.steps.length - 1) {
          setCurrentStep(currentCourseId, stepIndex + 1);
          set({
            currentStepIndex: stepIndex + 1,
            allProgress: loadAllProgress(),
            gestureResult: null
          });
        } else {
          set({ allProgress: loadAllProgress() });
        }
      }
    }
  },

  getCoursePercent: (courseId: string) => {
    const course = get().courses.find(c => c.id === courseId);
    const progress = get().allProgress[courseId];
    if (!course || !progress) return 0;
    return getCourseCompletionPercent(course, progress);
  },

  isCurrentStepUnlocked: (course: Course, stepIndex: number) => {
    const progress = get().getCourseProgress(course.id);
    return isStepUnlocked(course, stepIndex, progress);
  },

  canGoToNextStep: () => {
    const { currentCourseId, currentStepIndex, allProgress } = get();
    if (!currentCourseId) return false;
    const course = get().courses.find(c => c.id === currentCourseId);
    if (!course) return false;
    if (currentStepIndex >= course.steps.length - 1) return false;
    const currentStep = course.steps[currentStepIndex];
    const stepProgress = allProgress[currentCourseId]?.steps.find(s => s.stepId === currentStep.id);
    return stepProgress?.completed || false;
  },

  loadProgress: () => {
    set({ allProgress: loadAllProgress() });
  },

  getCourseEstimatedMinutes: (courseId: string) => {
    const course = get().courses.find(c => c.id === courseId);
    if (!course) return 0;
    return formatDurationMinutes(getCourseEstimatedDuration(course));
  },

  getCompletedMinutes: (courseId: string) => {
    const course = get().courses.find(c => c.id === courseId);
    const progress = get().allProgress[courseId];
    if (!course || !progress) return 0;
    return formatDurationMinutes(getCompletedDuration(course, progress));
  },

  getRemainingMinutes: (courseId: string) => {
    const course = get().courses.find(c => c.id === courseId);
    const progress = get().allProgress[courseId];
    if (!course || !progress) return 0;
    return formatDurationMinutes(getRemainingDuration(course, progress));
  },

  getTotalCompletedMinutes: () => {
    const { courses, allProgress } = get();
    return courses.reduce((total, course) => {
      const progress = allProgress[course.id];
      if (!progress) return total;
      return total + getCompletedDuration(course, progress);
    }, 0) / 60000;
  },

  getTotalRemainingMinutes: () => {
    const { courses, allProgress } = get();
    return courses.reduce((total, course) => {
      const progress = allProgress[course.id];
      if (!progress) return total + getCourseEstimatedDuration(course);
      return total + getRemainingDuration(course, progress);
    }, 0) / 60000;
  },

  getTotalEstimatedMinutes: () => {
    const { courses } = get();
    return courses.reduce((total, course) => {
      return total + getCourseEstimatedDuration(course);
    }, 0) / 60000;
  }
}));
