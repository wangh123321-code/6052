import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Trophy, Star, Clock, Target, TrendingUp, Award, BookOpen } from "lucide-react";
import { useCourseStore } from "@/store/courseStore";
import { cn } from "@/lib/utils";
import { getDifficultyLabel } from "@/lib/courseUtils";

export default function ProgressPage() {
  const { courses, allProgress, getCoursePercent, getCompletedMinutes, getRemainingMinutes, getCourseEstimatedMinutes, getTotalCompletedMinutes, getTotalRemainingMinutes } = useCourseStore();

  const stats = useMemo(() => {
    const totalCourses = courses.length;
    const completedCourses = Object.values(allProgress).filter(p => {
      const course = courses.find(c => c.id === p.courseId);
      if (!course) return false;
      return p.steps.every(s => s.completed);
    }).length;
    const inProgressCourses = Object.values(allProgress).filter(p => {
      const hasCompleted = p.steps.some(s => s.completed);
      const allCompleted = p.steps.every(s => s.completed);
      return hasCompleted && !allCompleted;
    }).length;
    const totalSteps = courses.reduce((sum, c) => sum + c.steps.length, 0);
    const completedSteps = Object.values(allProgress).reduce(
      (sum, p) => sum + p.steps.filter(s => s.completed).length, 0
    );
    const totalScore = Object.values(allProgress).reduce(
      (sum, p) => sum + p.steps.filter(s => s.practiceScore !== undefined).reduce((s, step) => s + (step.practiceScore || 0), 0), 0
    );
    const scoredSteps = Object.values(allProgress).reduce(
      (sum, p) => sum + p.steps.filter(s => s.practiceScore !== undefined).length, 0
    );
    const avgScore = scoredSteps > 0 ? Math.round(totalScore / scoredSteps) : 0;

    const totalCompletedMinutes = Math.floor(getTotalCompletedMinutes());
    const totalRemainingMinutes = Math.ceil(getTotalRemainingMinutes());

    return {
      totalCourses,
      completedCourses,
      inProgressCourses,
      notStarted: totalCourses - completedCourses - inProgressCourses,
      totalSteps,
      completedSteps,
      avgScore,
      completionRate: totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0,
      totalCompletedMinutes,
      totalRemainingMinutes
    };
  }, [courses, allProgress, getTotalCompletedMinutes, getTotalRemainingMinutes]);

  const courseProgressList = useMemo(() => {
    return courses.map(course => {
      const progress = allProgress[course.id];
      const percent = getCoursePercent(course.id);
      const lastVisited = progress?.lastVisited || 0;
      return { course, progress, percent, lastVisited };
    }).sort((a, b) => b.lastVisited - a.lastVisited);
  }, [courses, allProgress, getCoursePercent]);

  const getLevel = (completedSteps: number) => {
    if (completedSteps >= 100) return { name: "剪纸大师", icon: "👑", color: "text-yellow-500" };
    if (completedSteps >= 50) return { name: "剪纸高手", icon: "⭐", color: "text-purple-500" };
    if (completedSteps >= 20) return { name: "剪纸能手", icon: "✨", color: "text-blue-500" };
    if (completedSteps >= 5) return { name: "剪纸学徒", icon: "📝", color: "text-green-500" };
    return { name: "剪纸新手", icon: "🌱", color: "text-gray-500" };
  };

  const level = getLevel(stats.completedSteps);

  const completedList = courseProgressList.filter(c => c.percent === 100);
  const inProgressList = courseProgressList.filter(c => c.percent > 0 && c.percent < 100);
  const notStartedList = courseProgressList.filter(c => c.percent === 0);

  const formatDate = (timestamp: number) => {
    if (timestamp === 0) return "未开始";
    const date = new Date(timestamp);
    return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
              返回首页
            </Link>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Trophy size={24} />
              学习进度
            </h1>
            <div className="w-20" />
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl">{level.icon}</div>
              <div>
                <div className={cn("text-lg font-bold", level.color)}>
                  当前等级: {level.name}
                </div>
                <div className="text-white/70 text-sm">
                  再完成 {Math.max(0, 5 - (stats.completedSteps % 5))} 个步骤即可升级
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <Target size={24} className="mx-auto mb-2 text-white/80" />
                <div className="text-2xl font-bold">{stats.completionRate}%</div>
                <div className="text-xs text-white/70">总完成率</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <BookOpen size={24} className="mx-auto mb-2 text-white/80" />
                <div className="text-2xl font-bold">{stats.completedSteps}/{stats.totalSteps}</div>
                <div className="text-xs text-white/70">完成步骤</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <Award size={24} className="mx-auto mb-2 text-white/80" />
                <div className="text-2xl font-bold">{stats.avgScore}</div>
                <div className="text-xs text-white/70">平均得分</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <TrendingUp size={24} className="mx-auto mb-2 text-white/80" />
                <div className="text-2xl font-bold">{stats.completedCourses}</div>
                <div className="text-xs text-white/70">完成课程</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <Clock size={24} className="mx-auto mb-2 text-white/80" />
                <div className="text-2xl font-bold">{stats.totalCompletedMinutes}</div>
                <div className="text-xs text-white/70">已学分钟</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <Clock size={24} className="mx-auto mb-2 text-white/80" />
                <div className="text-2xl font-bold">{stats.totalRemainingMinutes}</div>
                <div className="text-xs text-white/70">剩余分钟</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {inProgressList.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock size={20} className="text-blue-500" />
              正在学习 ({inProgressList.length})
            </h2>
            <div className="space-y-3">
              {inProgressList.map(({ course, progress, percent, lastVisited }) => {
                const completedMinutes = getCompletedMinutes(course.id);
                const remainingMinutes = getRemainingMinutes(course.id);
                return (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="block bg-white dark:bg-gray-800 rounded-xl p-4 hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={course.coverImage}
                        alt={course.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white truncate">{course.name}</h3>
                          <span className={cn(
                            "text-xs px-2 py-0.5 rounded-full flex-shrink-0 ml-2",
                            course.difficulty === "beginner" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                            course.difficulty === "intermediate" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                            "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          )}>
                            {getDifficultyLabel(course.difficulty)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
                          <span>上次学习: {formatDate(lastVisited)}</span>
                          <span>•</span>
                          <span>{progress?.steps.filter(s => s.completed).length || 0}/{course.steps.length} 步骤</span>
                          <span>•</span>
                          <span className="text-green-600 dark:text-green-400">已学 {completedMinutes} 分钟</span>
                          <span>•</span>
                          <span className="text-orange-600 dark:text-orange-400">剩余 {remainingMinutes} 分钟</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex-shrink-0">
                            {percent}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {completedList.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Star size={20} className="text-yellow-500" fill="currentColor" />
              已完成 ({completedList.length})
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {completedList.map(({ course, lastVisited }) => {
                const totalMinutes = getCourseEstimatedMinutes(course.id);
                return (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="block bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-xl p-4 hover:shadow-lg transition-all border border-green-200 dark:border-green-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={course.coverImage}
                          alt={course.name}
                          className="w-14 h-14 rounded-lg object-cover"
                        />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg">
                          <Star size={12} fill="currentColor" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">{course.name}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          完成于 {formatDate(lastVisited)} • 共 {totalMinutes} 分钟
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-green-600 dark:text-green-400 text-sm font-semibold">100% 完成</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {notStartedList.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-gray-400" />
              未开始 ({notStartedList.length})
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {notStartedList.map(({ course }) => {
                const estimatedMinutes = getCourseEstimatedMinutes(course.id);
                return (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="block bg-white dark:bg-gray-800 rounded-xl p-3 hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 opacity-80 hover:opacity-100"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={course.coverImage}
                        alt={course.name}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 dark:text-white text-sm truncate">{course.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={cn(
                            "text-xs px-2 py-0.5 rounded-full",
                            course.difficulty === "beginner" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                            course.difficulty === "intermediate" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                            "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          )}>
                            {getDifficultyLabel(course.difficulty)}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            约 {estimatedMinutes} 分钟
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Trophy size={20} className="text-yellow-500" />
            成就系统
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "初出茅庐", desc: "完成第一个步骤", unlocked: stats.completedSteps >= 1, icon: "🌱" },
              { name: "小试牛刀", desc: "完成5个步骤", unlocked: stats.completedSteps >= 5, icon: "✂️" },
              { name: "渐入佳境", desc: "完成20个步骤", unlocked: stats.completedSteps >= 20, icon: "📜" },
              { name: "炉火纯青", desc: "完成50个步骤", unlocked: stats.completedSteps >= 50, icon: "🎨" },
              { name: "登峰造极", desc: "完成100个步骤", unlocked: stats.completedSteps >= 100, icon: "👑" },
              { name: "完美主义", desc: "获得3次完美评价", unlocked: stats.avgScore >= 90, icon: "✨" },
              { name: "课程达人", desc: "完成3门课程", unlocked: stats.completedCourses >= 3, icon: "🏆" },
              { name: "非遗传承人", desc: "完成10门课程", unlocked: stats.completedCourses >= 10, icon: "🎖️" }
            ].map((achievement, index) => (
              <div
                key={index}
                className={cn(
                  "text-center p-4 rounded-xl transition-all",
                  achievement.unlocked
                    ? "bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 border border-yellow-200 dark:border-yellow-800"
                    : "bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 opacity-50"
                )}
              >
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <div className="font-semibold text-sm text-gray-900 dark:text-white">{achievement.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{achievement.desc}</div>
                {achievement.unlocked && (
                  <div className="text-xs text-green-600 dark:text-green-400 mt-2 font-medium">✓ 已解锁</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
