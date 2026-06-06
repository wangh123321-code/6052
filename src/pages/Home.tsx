import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, ChevronRight, Trophy, Clock, Star, BookOpen } from "lucide-react";
import { useCourseStore } from "@/store/courseStore";
import { cn } from "@/lib/utils";
import { getDifficultyLabel } from "@/lib/courseUtils";
import type { Difficulty } from "@/types/course";

export default function Home() {
  const { courses, getCoursePercent, allProgress, getCourseEstimatedMinutes } = useCourseStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<Difficulty | "all">("all");

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === "all" || course.difficulty === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [courses, searchQuery, activeFilter]);

  const stats = useMemo(() => {
    const total = courses.length;
    const completed = Object.values(allProgress).filter(p => {
      const course = courses.find(c => c.id === p.courseId);
      if (!course) return false;
      return p.steps.every(s => s.completed);
    }).length;
    const inProgress = Object.values(allProgress).filter(p => {
      const hasCompleted = p.steps.some(s => s.completed);
      const allCompleted = p.steps.every(s => s.completed);
      return hasCompleted && !allCompleted;
    }).length;
    const totalSteps = courses.reduce((sum, c) => sum + c.steps.length, 0);
    const completedSteps = Object.values(allProgress).reduce(
      (sum, p) => sum + p.steps.filter(s => s.completed).length, 0
    );
    return { total, completed, inProgress, totalSteps, completedSteps };
  }, [courses, allProgress]);

  const difficultyColors: Record<string, string> = {
    beginner: "from-green-400 to-emerald-600",
    intermediate: "from-yellow-400 to-orange-500",
    advanced: "from-red-400 to-rose-600"
  };

  const difficultyBgColors: Record<string, string> = {
    beginner: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    intermediate: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
  };

  const filters: { value: Difficulty | "all"; label: string; count: number }[] = [
    { value: "all", label: "全部", count: courses.length },
    { value: "beginner", label: "入门", count: courses.filter(c => c.difficulty === "beginner").length },
    { value: "intermediate", label: "中级", count: courses.filter(c => c.difficulty === "intermediate").length },
    { value: "advanced", label: "高级", count: courses.filter(c => c.difficulty === "advanced").length }
  ];

  const recentCourses = useMemo(() => {
    return Object.values(allProgress)
      .sort((a, b) => b.lastVisited - a.lastVisited)
      .slice(0, 3)
      .map(p => courses.find(c => c.id === p.courseId))
      .filter(Boolean);
  }, [allProgress, courses]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      <header className="bg-gradient-to-r from-red-600 to-rose-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <span className="text-4xl">✂️</span>
                非遗剪纸学堂
              </h1>
              <p className="mt-2 text-red-100">传承千年技艺，剪出精彩人生</p>
            </div>
            <Link
              to="/progress"
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl transition-all"
            >
              <Trophy size={20} />
              我的进度
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.total}</div>
              <div className="text-sm text-red-100">总课程数</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.completed}</div>
              <div className="text-sm text-red-100">已完成</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.inProgress}</div>
              <div className="text-sm text-red-100">学习中</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.completedSteps}/{stats.totalSteps}</div>
              <div className="text-sm text-red-100">完成步骤</div>
            </div>
          </div>
        </div>
      </header>

      {recentCourses.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 -mt-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock size={20} className="text-red-500" />
              继续学习
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {recentCourses.map(course => {
                if (!course) return null;
                const percent = getCoursePercent(course.id);
                return (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all group"
                  >
                    <img
                      src={course.coverImage}
                      alt={course.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate">{course.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn("text-xs px-2 py-0.5 rounded-full", difficultyBgColors[course.difficulty])}>
                          {getDifficultyLabel(course.difficulty)}
                        </span>
                        <span className="text-xs text-gray-500">{percent}% 完成</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full mt-2 overflow-hidden">
                        <div
                          className={cn("h-full rounded-full bg-gradient-to-r", difficultyColors[course.difficulty])}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-400 group-hover:text-red-500 transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索剪纸教程..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-400"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            <Filter size={20} className="text-gray-400 flex-shrink-0 mt-2" />
            {filters.map(filter => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={cn(
                  "flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all",
                  activeFilter === filter.value
                    ? "bg-red-600 text-white shadow-lg shadow-red-200 dark:shadow-red-900/50"
                    : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
                )}
              >
                {filter.label}
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-xs",
                  activeFilter === filter.value ? "bg-white/20" : "bg-gray-100 dark:bg-gray-700"
                )}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {activeFilter === "all" ? (
            <>
              {(["beginner", "intermediate", "advanced"] as Difficulty[]).map(difficulty => {
                const difficultyCourses = filteredCourses.filter(c => c.difficulty === difficulty);
                if (difficultyCourses.length === 0) return null;

                return (
                  <section key={difficulty} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        {difficulty === "beginner" ? "🌟" : difficulty === "intermediate" ? "⭐" : "💎"}
                        {getDifficultyLabel(difficulty)}教程
                      </h2>
                      <span className="text-sm text-gray-500">{difficultyCourses.length} 个课程</span>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {difficultyCourses.map(course => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          percent={getCoursePercent(course.id)}
                          estimatedMinutes={getCourseEstimatedMinutes(course.id)}
                          difficultyColors={difficultyColors}
                          difficultyBgColors={difficultyBgColors}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  percent={getCoursePercent(course.id)}
                  estimatedMinutes={getCourseEstimatedMinutes(course.id)}
                  difficultyColors={difficultyColors}
                  difficultyBgColors={difficultyBgColors}
                />
              ))}
            </div>
          )}

          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <BookOpen size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">没有找到相关课程</h3>
              <p className="text-gray-500 mt-1">试试其他关键词或筛选条件</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function CourseCard({
  course,
  percent,
  estimatedMinutes,
  difficultyColors,
  difficultyBgColors
}: {
  course: any;
  percent: number;
  estimatedMinutes: number;
  difficultyColors: Record<string, string>;
  difficultyBgColors: Record<string, string>;
}) {
  const isCompleted = percent === 100;
  const isInProgress = percent > 0 && percent < 100;

  return (
    <Link
      to={`/course/${course.id}`}
      className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.coverImage}
          alt={course.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className={cn(
          "absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold",
          difficultyBgColors[course.difficulty]
        )}>
          {getDifficultyLabel(course.difficulty)}
        </span>
        <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-200 backdrop-blur-sm shadow-md">
          约 {estimatedMinutes} 分钟
        </span>
        {isCompleted && (
          <div className="absolute top-12 right-3 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg">
            <Star size={16} fill="currentColor" />
          </div>
        )}
        {isInProgress && (
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full bg-gradient-to-r", difficultyColors[course.difficulty])}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-red-600 transition-colors line-clamp-1">
          {course.name}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 h-10">
          {course.description}
        </p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <BookOpen size={16} />
            <span>{course.steps.length} 个步骤</span>
          </div>
          {isCompleted ? (
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">已完成</span>
          ) : isInProgress ? (
            <span className="text-sm text-red-600 dark:text-red-400 font-medium">{percent}% 完成</span>
          ) : (
            <span className="text-sm text-gray-400">未开始</span>
          )}
        </div>
      </div>
    </Link>
  );
}
