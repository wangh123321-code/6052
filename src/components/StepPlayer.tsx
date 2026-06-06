import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Lock, Check, BookOpen, Scissors } from "lucide-react";
import { AnimationPlayer } from "@/components/AnimationPlayer";
import { GestureCanvas } from "@/components/GestureCanvas";
import { useCourseStore } from "@/store/courseStore";
import { cn } from "@/lib/utils";
import { getDifficultyLabel, getResultLabel } from "@/lib/courseUtils";
import type { Course, Step, GestureEvaluation } from "@/types/course";

interface StepPlayerProps {
  course: Course;
}

export function StepPlayer({ course }: StepPlayerProps) {
  const {
    currentStepIndex,
    setCurrentStepIndex,
    completeStep,
    isCurrentStepUnlocked,
    getCourseProgress,
    getCoursePercent
  } = useCourseStore();

  const [localEvaluation, setLocalEvaluation] = useState<GestureEvaluation | null>(null);
  const [animationCompleted, setAnimationCompleted] = useState(false);
  const [showPractice, setShowPractice] = useState(false);

  const progress = getCourseProgress(course.id);
  const completionPercent = getCoursePercent(course.id);
  const currentStep = course.steps[currentStepIndex];
  const isUnlocked = isCurrentStepUnlocked(course, currentStepIndex);
  const isCompleted = progress.steps.find(s => s.stepId === currentStep?.id)?.completed || false;
  const hasPractice = !!currentStep?.practicePath;

  useEffect(() => {
    setLocalEvaluation(null);
    setAnimationCompleted(false);
    setShowPractice(false);
  }, [currentStepIndex]);

  const canGoNext = () => {
    if (currentStepIndex >= course.steps.length - 1) return false;
    if (!isCompleted && hasPractice && !localEvaluation) return false;
    if (!isCompleted && !animationCompleted) return false;
    return true;
  };

  const canGoPrev = currentStepIndex > 0;

  const goToStep = (index: number) => {
    if (index < 0 || index >= course.steps.length) return;
    if (!isCurrentStepUnlocked(course, index)) return;
    setCurrentStepIndex(index);
  };

  const handleAnimationComplete = () => {
    setAnimationCompleted(true);
    if (!hasPractice && !isCompleted) {
      completeStep(currentStep.id);
    }
  };

  const handleGestureComplete = (evaluation: GestureEvaluation) => {
    setLocalEvaluation(evaluation);
    if (evaluation.result !== "needs_correction" && !isCompleted) {
      const score = Math.round(100 - evaluation.deviation);
      completeStep(currentStep.id, score);
    }
  };

  const handleMarkComplete = () => {
    if (!isCompleted) {
      completeStep(currentStep.id, 100);
    }
  };

  if (!currentStep) return null;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{course.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className={cn(
                "px-2 py-0.5 rounded-full text-xs font-medium",
                course.difficulty === "beginner" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                course.difficulty === "intermediate" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              )}>
                {getDifficultyLabel(course.difficulty)}
              </span>
              <span className="text-sm text-gray-500">总进度 {completionPercent}%</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-red-600">
              {currentStepIndex + 1}<span className="text-gray-400 text-lg">/{course.steps.length}</span>
            </div>
            <div className="text-xs text-gray-500">当前步骤</div>
          </div>
        </div>

        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full transition-all duration-500"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {course.steps.map((step: Step, index: number) => {
          const stepProgress = progress.steps.find(s => s.stepId === step.id);
          const stepUnlocked = isCurrentStepUnlocked(course, index);
          const stepCompleted = stepProgress?.completed;

          return (
            <button
              key={step.id}
              onClick={() => goToStep(index)}
              disabled={!stepUnlocked}
              className={cn(
                "flex-shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-xl transition-all min-w-[80px]",
                index === currentStepIndex
                  ? "bg-red-600 text-white shadow-lg shadow-red-200 dark:shadow-red-900/50"
                  : stepCompleted
                  ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                  : stepUnlocked
                  ? "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
              )}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                {stepCompleted ? <Check size={18} /> : stepUnlocked ? index + 1 : <Lock size={16} />}
              </div>
              <span className="text-xs truncate max-w-[70px]">{step.title}</span>
            </button>
          );
        })}
      </div>

      {!isUnlocked ? (
        <div className="aspect-square flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-2xl">
          <Lock size={48} className="text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">步骤已锁定</h3>
          <p className="text-sm text-gray-500 mt-1">请先完成上一步的学习</p>
        </div>
      ) : (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                {hasPractice ? <Scissors className="text-red-600" size={20} /> : <BookOpen className="text-red-600" size={20} />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  步骤 {currentStep.order}: {currentStep.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{currentStep.instruction}</p>
              </div>
            </div>

            {isCompleted && (
              <div className="mb-4 p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span className="text-green-700 dark:text-green-400 font-medium">
                  此步骤已完成 {progress.steps.find(s => s.stepId === currentStep.id)?.practiceScore && 
                    `(得分: ${progress.steps.find(s => s.stepId === currentStep.id)?.practiceScore}分)`}
                </span>
              </div>
            )}

            {hasPractice && !showPractice && !isCompleted && (
              <div className="mb-4 flex gap-2">
                <button
                  onClick={() => setShowPractice(false)}
                  className={cn(
                    "flex-1 py-2 px-4 rounded-lg font-medium transition-all",
                    !showPractice ? "bg-red-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                  )}
                >
                  <BookOpen size={18} className="inline mr-2" />
                  观看动画
                </button>
                <button
                  onClick={() => setShowPractice(true)}
                  className={cn(
                    "flex-1 py-2 px-4 rounded-lg font-medium transition-all",
                    showPractice ? "bg-red-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                  )}
                >
                  <Scissors size={18} className="inline mr-2" />
                  跟练模式
                </button>
              </div>
            )}

            {(!hasPractice || !showPractice) && (
              <AnimationPlayer
                frames={currentStep.animationFrames}
                autoPlay={!isCompleted}
                onComplete={handleAnimationComplete}
              />
            )}

            {hasPractice && showPractice && !isCompleted && (
              <GestureCanvas
                practicePath={currentStep.practicePath!}
                onComplete={handleGestureComplete}
              />
            )}

            {localEvaluation && (
              <div className={cn(
                "mt-4 p-4 rounded-xl",
                localEvaluation.result === "perfect" ? "bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800" :
                localEvaluation.result === "good" ? "bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800" :
                "bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800"
              )}>
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-white",
                    localEvaluation.result === "perfect" ? "bg-green-500" :
                    localEvaluation.result === "good" ? "bg-blue-500" : "bg-orange-500"
                  )}>
                    {localEvaluation.result === "perfect" ? <span className="text-2xl">✨</span> :
                     localEvaluation.result === "good" ? <Check size={24} /> : <span className="text-2xl">⚠️</span>}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{getResultLabel(localEvaluation.result)}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      得分: {Math.round(100 - localEvaluation.deviation)} 分 (偏差 {localEvaluation.deviation.toFixed(1)}%)
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!hasPractice && animationCompleted && !isCompleted && (
              <div className="mt-4">
                <button
                  onClick={handleMarkComplete}
                  className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all"
                >
                  <Check size={20} className="inline mr-2" />
                  标记此步骤为已完成
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => goToStep(currentStepIndex - 1)}
              disabled={!canGoPrev}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all",
                canGoPrev
                  ? "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
              )}
            >
              <ChevronLeft size={20} />
              上一步
            </button>
            <button
              onClick={() => goToStep(currentStepIndex + 1)}
              disabled={!canGoNext()}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all",
                canGoNext()
                  ? "bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-200 dark:shadow-red-900/50"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
              )}
            >
              下一步
              <ChevronRight size={20} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
