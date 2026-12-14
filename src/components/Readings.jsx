import { useState } from "react";
import SpeakButton from "./SpeakButton.jsx";
import Quiz from "./Quiz.jsx";

function Reading({ reading, lang }) {
  const [showTranslation, setShowTranslation] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-xl font-bold">{reading.title}</h2>
          {reading.subtitle && <p className="text-sm text-slate-400">{reading.subtitle}</p>}
        </div>
        <SpeakButton text={reading.text.join(" ")} lang={lang.speech} className="shrink-0" />
      </div>

      <div className="space-y-3 text-lg leading-relaxed">
        {reading.text.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button onClick={() => setShowTranslation((s) => !s)} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm">
          {showTranslation ? "Ocultar traducción" : "Ver traducción"}
        </button>
        {reading.questions?.length > 0 && (
          <button onClick={() => setShowQuiz((s) => !s)} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm">
            {showQuiz ? "Ocultar preguntas" : "Preguntas de comprensión"}
          </button>
        )}
      </div>

      {showTranslation && (
        <div className="mt-4 space-y-2 rounded-xl bg-white/5 p-4 text-slate-300">
          {reading.translation.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      {reading.glossary?.length > 0 && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm text-slate-300">Glosario ({reading.glossary.length})</summary>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2 text-sm">
            {reading.glossary.map(([w, es]) => (
              <li key={w}>
                <span className="font-semibold">{w}</span> — <span className="text-slate-400">{es}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      {showQuiz && (
        <div className="mt-5">
          <Quiz questions={reading.questions} accent={lang.theme.accent} />
        </div>
      )}
    </article>
  );
}

export default function Readings({ lang, data }) {
  return (
    <div className="space-y-6">
      {data.readings.map((r) => (
        <Reading key={r.title} reading={r} lang={lang} />
      ))}
    </div>
  );
}
