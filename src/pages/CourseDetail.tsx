import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Home, Trophy } from "lucide-react";
import { StepPlayer } from "@/components/StepPlayer";
import { useCourseStore } from "@/store/courseStore";
import { cn } from "@/lib/utils";
import { getDifficultyLabel } from "@/lib/courseUtils";

export default function CourseDetail() {
  const { courseId } = useParams<{ courseId: string }>();
  const { getCourseById, setCurrentCourse, getCoursePercent, getCourseProgress } = useCourseStore();

  const course = courseId ? getCourseById(courseId) : undefined;

  useEffect(() => {
    if (courseId) {
      setCurrentCourse(courseId);
    }
  }, [courseId, setCurrentCourse]);

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📄</div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">课程不存在</h2>
          <p className="text-gray-500 mb-4">抱歉，您访问的课程不存在或已被删除</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-all"
          >
            <Home size={20} />
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const percent = getCoursePercent(course.id);
  const progress = getCourseProgress(course.id);
  const isCompleted = percent === 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>返回课程列表</span>
            </Link>
            <Link
              to="/progress"
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-colors text-gray-700 dark:text-gray-300"
            >
              <Trophy size={18} />
              我的进度
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-start gap-4">
            <img
              src={course.coverImage}
              alt={course.name}
              className="w-24 h-24 rounded-xl object-cover shadow-lg flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold",
                  course.difficulty === "beginner" ? "bg-green-400/30 text-green-100" :
                  course.difficulty === "intermediate" ? "bg-yellow-400/30 text-yellow-100" :
                  "bg-red-400/30 text-red-100"
                )}>
                  {getDifficultyLabel(course.difficulty)}
                </span>
                {isCompleted && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                    ✓ 已完成
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold mb-2">{course.name}</h1>
              <p className="text-red-100 text-sm line-clamp-2">{course.description}</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-red-100">
                <span>{course.steps.length} 个步骤</span>
                <span>{Math.round(course.steps.length * 0.5)} 分钟学习</span>
                <span>{progress.steps.filter(s => s.completed).length} 已完成</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>学习进度</span>
              <span className="font-semibold">{percent}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>

        {isCompleted && (
          <div className="mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-6 text-center">
            <div className="text-5xl mb-3">🎉</div>
            <h2 className="text-2xl font-bold text-yellow-800 dark:text-yellow-400 mb-2">
              恭喜完成本课程！
            </h2>
            <p className="text-yellow-700 dark:text-yellow-300 mb-4">
              您已掌握「{course.name}」的全部剪纸技法，太棒了！
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-medium transition-all"
            >
              继续学习其他课程
            </Link>
          </div>
        )}

        <StepPlayer course={course} />
      </div>
    </div>
  );
}
