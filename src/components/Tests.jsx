import { useState } from "react";
import { useLocalStorage } from "../hooks/storage.js";
import Quiz from "./Quiz.jsx";

export default function Tests({ lang, level, data }) {
  const [best, setBest] = useLocalStorage(`best:${lang.code}:${level}`, null);
  const [attempt, setAttempt] = useState(0);

  const onFinish = (score, total) => {
    if (best === null || score > best.score) setBest({ score, total, date: new Date().toISOString() });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold">Test de nivel {level}</h2>
          <p className="text-sm text-slate-400">{data.test.length} preguntas de gramática y vocabulario</p>
        </div>
        <div className="text-sm text-slate-300 flex items-center gap-3">
          {best ? (
            <span>
              🏅 Mejor resultado: {best.score}/{best.total}{" "}
              <span className="text-slate-500">({new Date(best.date).toLocaleDateString("es-ES")})</span>
            </span>
          ) : (
            <span className="text-slate-500">Aún no lo has hecho</span>
          )}
          <button onClick={() => setAttempt((a) => a + 1)} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">
            Reiniciar
          </button>
        </div>
      </div>
      <Quiz key={attempt} questions={data.test} accent={lang.theme.accent} onFinish={onFinish} />
    </div>
  );
}
