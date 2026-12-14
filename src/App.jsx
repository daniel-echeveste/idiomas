import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import LanguagePage from "./pages/LanguagePage.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:lang" element={<LanguagePage />} />
        <Route path="/:lang/:level" element={<LanguagePage />} />
        <Route path="/:lang/:level/:tab" element={<LanguagePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
