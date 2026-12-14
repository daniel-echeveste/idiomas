import { useState } from "react";

/**
 * Multiple-choice quiz.
 * questions: [{ q, options: [...], answer: index, explain? }]
 */
export default function Quiz({ questions, accent, onFinish }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const allAnswered = Object.keys(answers).length === questions.length;

  const submit = () => {
    setSubmitted(true);
    onFinish?.(score, questions.length);
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-5">
      {questions.map((q, i) => (
        <fieldset key={i} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <legend className="sr-only">Pregunta {i + 1}</legend>
          <p className="font-medium mb-3">
            <span className="text-slate-400 mr-2">{i + 1}.</span>
            {q.q}
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, j) => {
              const chosen = answers[i] === j;
              let style = chosen ? "border-white/50 bg-white/10" : "border-white/10 hover:bg-white/5";
              if (submitted) {
                if (j === q.answer) style = "border-emerald-500 bg-emerald-500/15";
                else if (chosen) style = "border-red-500 bg-red-500/15";
                else style = "border-white/10 opacity-60";
              }
              return (
                <label key={j} className={`flex items-center gap-2 rounded-lg border px-3 py-2 cursor-pointer ${style}`}>
                  <input
                    type="radio"
                    name={`q-${i}`}
                    checked={chosen}
                    disabled={submitted}
                    onChange={() => setAnswers((a) => ({ ...a, [i]: j }))}
                  />
                  {opt}
                </label>
              );
            })}
          </div>
          {submitted && q.explain && <p className="mt-3 text-sm text-slate-300">ℹ️ {q.explain}</p>}
        </fieldset>
      ))}

      <div className="flex items-center gap-4">
        {!submitted ? (
          <button
            onClick={submit}
            disabled={!allAnswered}
            className={`px-6 py-2.5 rounded-xl font-semibold text-white disabled:opacity-40 ${accent}`}
          >
            Corregir
          </button>
        ) : (
          <>
            <p className="text-lg font-semibold">
              Resultado: {score}/{questions.length}{" "}
              {score === questions.length ? "🏆" : score / questions.length >= 0.6 ? "👍" : "💪"}
            </p>
            <button onClick={reset} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20">
              Repetir
            </button>
          </>
        )}
        {!submitted && !allAnswered && (
          <span className="text-sm text-slate-400">
            Responde todas ({Object.keys(answers).length}/{questions.length})
          </span>
        )}
      </div>
    </div>
  );
}
