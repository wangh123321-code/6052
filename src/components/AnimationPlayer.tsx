import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, RotateCcw, ChevronRight } from "lucide-react";
import type { AnimationFrame } from "@/types/course";
import { cn } from "@/lib/utils";

interface AnimationPlayerProps {
  frames: AnimationFrame[];
  autoPlay?: boolean;
  onComplete?: () => void;
  className?: string;
}

export function AnimationPlayer({ frames, autoPlay = false, onComplete, className }: AnimationPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  const buildKeyframes = useCallback(() => {
    return frames.map((frame, index) => ({
      innerHTML: frame.svgData,
      offset: index === 0 ? 0 : frames.slice(0, index).reduce((sum, f) => sum + f.duration, 0) / 
        frames.reduce((sum, f) => sum + f.duration, 0)
    }));
  }, [frames]);

  const buildTiming = useCallback(() => {
    const totalDuration = frames.reduce((sum, f) => sum + f.duration, 0);
    return {
      duration: totalDuration,
      easing: "steps(1, end)",
      fill: "forwards" as const
    };
  }, [frames]);

  const play = useCallback(() => {
    if (!containerRef.current || frames.length === 0) return;

    const keyframes = buildKeyframes();
    const timing = buildTiming();

    containerRef.current.innerHTML = frames[0].svgData;
    setCurrentFrameIndex(0);
    setHasCompleted(false);

    const animation = containerRef.current.animate(keyframes, timing);
    animationRef.current = animation;
    setIsPlaying(true);

    let elapsed = 0;
    const updateInterval = setInterval(() => {
      if (animation.playState !== "running") {
        clearInterval(updateInterval);
        return;
      }
      elapsed += 100;
      let cumulative = 0;
      for (let i = 0; i < frames.length; i++) {
        cumulative += frames[i].duration;
        if (elapsed < cumulative) {
          setCurrentFrameIndex(i);
          break;
        }
        if (i === frames.length - 1) {
          setCurrentFrameIndex(i);
        }
      }
    }, 100);

    animation.onfinish = () => {
      setIsPlaying(false);
      setHasCompleted(true);
      clearInterval(updateInterval);
      onComplete?.();
    };
  }, [frames, buildKeyframes, buildTiming, onComplete]);

  const pause = useCallback(() => {
    if (animationRef.current) {
      animationRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const reset = useCallback(() => {
    if (animationRef.current) {
      animationRef.current.cancel();
      animationRef.current = null;
    }
    if (containerRef.current && frames.length > 0) {
      containerRef.current.innerHTML = frames[0].svgData;
    }
    setCurrentFrameIndex(0);
    setIsPlaying(false);
    setHasCompleted(false);
  }, [frames]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else if (hasCompleted) {
      reset();
      setTimeout(play, 50);
    } else {
      play();
    }
  }, [isPlaying, hasCompleted, play, pause, reset]);

  useEffect(() => {
    if (autoPlay && frames.length > 0) {
      const timer = setTimeout(play, 500);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, frames, play]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        animationRef.current.cancel();
      }
    };
  }, []);

  useEffect(() => {
    reset();
    if (autoPlay) {
      const timer = setTimeout(play, 500);
      return () => clearTimeout(timer);
    }
  }, [frames, reset, play, autoPlay]);

  if (frames.length === 0) {
    return (
      <div className={cn("aspect-square flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-xl", className)}>
        <p className="text-gray-500">暂无动画</p>
      </div>
    );
  }

  const progress = ((currentFrameIndex + 1) / frames.length) * 100;

  return (
    <div className={cn("space-y-4", className)}>
      <div className="relative aspect-square bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/20 rounded-2xl overflow-hidden shadow-inner">
        <div
          ref={containerRef}
          className="w-full h-full flex items-center justify-center p-4"
          dangerouslySetInnerHTML={{ __html: frames[0].svgData }}
        />
        {hasCompleted && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="text-center text-white">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-green-500 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-semibold text-lg">动画播放完成</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={togglePlay}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200 dark:shadow-red-900/50 transition-all active:scale-95"
        >
          {isPlaying ? <Pause size={28} /> : hasCompleted ? <RotateCcw size={28} /> : <Play size={28} className="ml-1" />}
        </button>

        <div className="flex-1 space-y-2">
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>第 {currentFrameIndex + 1} / {frames.length} 帧</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        <button
          onClick={reset}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-all"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {frames.map((frame, index) => (
          <button
            key={index}
            onClick={() => {
              if (containerRef.current) {
                containerRef.current.innerHTML = frame.svgData;
                setCurrentFrameIndex(index);
                if (animationRef.current) {
                  animationRef.current.cancel();
                  animationRef.current = null;
                }
                setIsPlaying(false);
                setHasCompleted(index === frames.length - 1);
              }
            }}
            className={cn(
              "flex-shrink-0 w-16 h-16 rounded-lg border-2 overflow-hidden transition-all",
              index === currentFrameIndex
                ? "border-red-500 shadow-md"
                : "border-gray-200 dark:border-gray-700 hover:border-gray-400"
            )}
            dangerouslySetInnerHTML={{ __html: frame.svgData }}
          />
        ))}
      </div>
    </div>
  );
}
