import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import CourseDetail from "@/pages/CourseDetail";
import ProgressPage from "@/pages/ProgressPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course/:courseId" element={<CourseDetail />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*" element={<div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900"><div className="text-center"><div className="text-6xl mb-4">🔍</div><h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">页面未找到</h2><p className="text-gray-500">请检查您访问的地址是否正确</p></div></div>} />
      </Routes>
    </Router>
  );
}
