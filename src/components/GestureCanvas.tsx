import { useState, useRef, useEffect, useCallback } from "react";
import { RotateCcw, Check, AlertTriangle, Sparkles } from "lucide-react";
import type { Point, PracticePath, GestureEvaluation } from "@/types/course";
import { evaluateGesture, getResultLabel } from "@/lib/courseUtils";
import { cn } from "@/lib/utils";

interface GestureCanvasProps {
  practicePath: PracticePath;
  onComplete?: (evaluation: GestureEvaluation) => void;
  disabled?: boolean;
  className?: string;
}

export function GestureCanvas({ practicePath, onComplete, disabled = false, className }: GestureCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [userPath, setUserPath] = useState<Point[]>([]);
  const [evaluation, setEvaluation] = useState<GestureEvaluation | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 400, height: 400 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const size = Math.min(rect.width, 400);
        setCanvasSize({ width: size, height: size });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const drawTargetPath = useCallback((ctx: CanvasRenderingContext2D) => {
    const { width, height } = canvasSize;
    const points = practicePath.points;
    
    if (points.length < 2) return;

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "rgba(239, 68, 68, 0.3)";
    ctx.lineWidth = Math.max(12, width * 0.03);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    
    const firstPoint = points[0];
    ctx.moveTo(firstPoint.x * width, firstPoint.y * height);
    
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x * width, points[i].y * height);
    }
    ctx.stroke();
    
    ctx.beginPath();
    ctx.strokeStyle = "rgba(239, 68, 68, 0.6)";
    ctx.lineWidth = Math.max(4, width * 0.01);
    ctx.setLineDash([8, 8]);
    
    ctx.moveTo(firstPoint.x * width, firstPoint.y * height);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x * width, points[i].y * height);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    
    const startX = firstPoint.x * width;
    const startY = firstPoint.y * height;
    ctx.beginPath();
    ctx.fillStyle = "#22c55e";
    ctx.arc(startX, startY, Math.max(8, width * 0.02), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
    
    const lastPoint = points[points.length - 1];
    const endX = lastPoint.x * width;
    const endY = lastPoint.y * height;
    ctx.beginPath();
    ctx.fillStyle = "#ef4444";
    ctx.arc(endX, endY, Math.max(8, width * 0.02), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.restore();
  }, [practicePath, canvasSize]);

  const drawUserPath = useCallback((ctx: CanvasRenderingContext2D, path: Point[]) => {
    const { width, height } = canvasSize;
    if (path.length < 2) return;

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = Math.max(5, width * 0.012);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    
    ctx.moveTo(path[0].x, path[0].y);
    for (let i = 1; i < path.length; i++) {
      ctx.lineTo(path[i].x, path[i].y);
    }
    ctx.stroke();
    ctx.restore();
  }, [canvasSize]);

  const drawDeviationPoints = useCallback((ctx: CanvasRenderingContext2D, points: Point[]) => {
    ctx.save();
    points.forEach(point => {
      ctx.beginPath();
      ctx.fillStyle = "rgba(239, 68, 68, 0.8)";
      ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }, []);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = "#fef2f2";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = "rgba(239, 68, 68, 0.1)";
    ctx.lineWidth = 1;
    const gridSize = canvas.width / 10;
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(i * gridSize, 0);
      ctx.lineTo(i * gridSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * gridSize);
      ctx.lineTo(canvas.width, i * gridSize);
      ctx.stroke();
    }

    drawTargetPath(ctx);
    drawUserPath(ctx, userPath);
    
    if (evaluation?.deviationPoints) {
      drawDeviationPoints(ctx, evaluation.deviationPoints);
    }
  }, [drawTargetPath, drawUserPath, drawDeviationPoints, userPath, evaluation]);

  useEffect(() => {
    redraw();
  }, [redraw, canvasSize]);

  const getCanvasPoint = (e: React.MouseEvent | React.TouchEvent): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    
    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;
    
    if ("touches" in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (disabled || evaluation) return;
    e.preventDefault();
    
    const point = getCanvasPoint(e);
    if (!point) return;
    
    setIsDrawing(true);
    setUserPath([point]);
    setEvaluation(null);
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || disabled) return;
    e.preventDefault();
    
    const point = getCanvasPoint(e);
    if (!point) return;
    
    setUserPath(prev => {
      const last = prev[prev.length - 1];
      if (last && Math.abs(point.x - last.x) < 2 && Math.abs(point.y - last.y) < 2) {
        return prev;
      }
      return [...prev, point];
    });
  };

  const handleEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || disabled) return;
    e.preventDefault();
    setIsDrawing(false);
    
    if (userPath.length < 3) {
      return;
    }
    
    const result = evaluateGesture(userPath, practicePath, canvasSize.width, canvasSize.height);
    setEvaluation(result);
    onComplete?.(result);
  };

  const reset = () => {
    setUserPath([]);
    setEvaluation(null);
    setIsDrawing(false);
  };

  const resultColors: Record<string, string> = {
    perfect: "bg-green-500",
    good: "bg-blue-500",
    needs_correction: "bg-orange-500"
  };

  const resultIcons: Record<string, typeof Sparkles> = {
    perfect: Sparkles,
    good: Check,
    needs_correction: AlertTriangle
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="text-center mb-2">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          沿虚线轨迹滑动，从 <span className="text-green-500 font-semibold">绿色起点</span> 到 <span className="text-red-500 font-semibold">红色终点</span>
        </p>
      </div>

      <div
        ref={containerRef}
        className={cn(
          "relative mx-auto aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-red-200 dark:border-red-900/50 touch-none select-none",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        style={{ maxWidth: "400px" }}
      >
        <canvas
          ref={canvasRef}
          width={canvasSize.width}
          height={canvasSize.height}
          className="w-full h-full cursor-crosshair"
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        />

        {isDrawing && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-black/60 text-white text-xs rounded-full animate-pulse">
            绘制中...
          </div>
        )}

        {evaluation && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 mx-4 shadow-2xl text-center max-w-xs">
              <div className={cn("w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center text-white", resultColors[evaluation.result])}>
                {(() => {
                  const Icon = resultIcons[evaluation.result];
                  return <Icon size={32} />;
                })()}
              </div>
              <h3 className="text-xl font-bold mb-2">{getResultLabel(evaluation.result)}</h3>
              <div className="text-3xl font-bold mb-2">
                <span className={evaluation.result === "perfect" ? "text-green-500" : evaluation.result === "good" ? "text-blue-500" : "text-orange-500"}>
                  {Math.round(100 - evaluation.deviation)}分
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                偏差率: {evaluation.deviation.toFixed(1)}%
                {evaluation.deviationPoints.length > 0 && (
                  <span className="block mt-1 text-orange-500">
                    发现 {evaluation.deviationPoints.length} 处偏移（红点标记）
                  </span>
                )}
              </p>
              <div className="flex gap-2 justify-center">
                <button
                  onClick={reset}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <RotateCcw size={18} className="inline mr-1" />
                  重试
                </button>
                {evaluation.result !== "needs_correction" && (
                  <button
                    onClick={() => onComplete?.(evaluation)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    继续下一步
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={reset}
          disabled={disabled || userPath.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw size={18} />
          清除重画
        </button>
      </div>

      {evaluation && evaluation.deviationPoints.length > 0 && (
        <div className="p-3 bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg">
          <p className="text-sm text-orange-700 dark:text-orange-300">
            <AlertTriangle size={16} className="inline mr-1" />
            提示：红点标记处为路径偏差较大的位置，请尝试更贴近虚线轨迹
          </p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <div className="font-semibold text-green-500">≤10%</div>
          <div className="text-gray-500">完美</div>
        </div>
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <div className="font-semibold text-blue-500">11%-25%</div>
          <div className="text-gray-500">良好</div>
        </div>
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <div className="font-semibold text-orange-500">{">"}25%</div>
          <div className="text-gray-500">需纠正</div>
        </div>
      </div>
    </div>
  );
}
