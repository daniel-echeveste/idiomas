import { useMemo, useRef, useState } from "react";
import { KANA, KANA_GROUPS, KANA_TIPS } from "../data/ja-kana.js";
import { speak } from "../hooks/storage.js";

function groupsFor(script) {
  return KANA_GROUPS.filter((g) => !g.katakanaOnly || script === "katakana");
}

function KanaTable({ script, lang }) {
  return (
    <div className="space-y-8">
      <ul className="grid gap-2 sm:grid-cols-2 text-sm text-slate-300">
        {KANA_TIPS[script].map((tip) => (
          <li key={tip} className="rounded-lg bg-white/5 px-3 py-2">
            💡 {tip}
          </li>
        ))}
      </ul>
      {groupsFor(script).map((group) => (
        <section key={group.id}>
          <h3 className="font-semibold mb-3">{group.label}</h3>
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${group.columns}, minmax(0, 1fr))` }}>
            {KANA[script][group.id].flat().map((cell, i) =>
              cell ? (
                <button
                  key={cell[0]}
                  onClick={() => speak(cell[0], lang.speech)}
                  className="rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/10 py-3 flex flex-col items-center"
                  title="Escuchar"
                >
                  <span className="text-3xl">{cell[0]}</span>
                  <span className="text-xs text-slate-400 mt-1">{cell[1]}</span>
                </button>
              ) : (
                <div key={`gap-${i}`} />
              )
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

function KanaPractice({ script }) {
  const available = groupsFor(script);
  const [selected, setSelected] = useState(["basic"]);
  const pool = useMemo(
    () => selected.flatMap((id) => (KANA[script][id] ?? []).flat().filter(Boolean)),
    [script, selected]
  );
  const pick = () => pool[Math.floor(Math.random() * pool.length)];
  const [current, setCurrent] = useState(() => pick());
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const [mistakes, setMistakes] = useState([]);
  const inputRef = useRef(null);

  const next = () => {
    let n = pick();
    if (pool.length > 1) while (n[0] === current?.[0]) n = pick();
    setCurrent(n);
    setAnswer("");
    setFeedback(null);
    inputRef.current?.focus();
  };

  const toggleGroup = (id) => {
    const nextSel = selected.includes(id) ? selected.filter((g) => g !== id) : [...selected, id];
    if (nextSel.length === 0) return;
    setSelected(nextSel);
    const nextPool = nextSel.flatMap((g) => (KANA[script][g] ?? []).flat().filter(Boolean));
    setCurrent(nextPool[Math.floor(Math.random() * nextPool.length)]);
    setFeedback(null);
    setAnswer("");
  };

  const check = (e) => {
    e.preventDefault();
    if (feedback) return next();
    if (!current || !answer.trim()) return;
    const ok = current.slice(1).includes(answer.trim().toLowerCase());
    setFeedback(ok ? "ok" : "bad");
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), total: s.total + 1 }));
    if (!ok) setMistakes((m) => (m.some((x) => x[0] === current[0]) ? m : [...m, current]));
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex flex-wrap gap-2 mb-6">
        {available.map((g) => (
          <label key={g.id} className="flex items-center gap-2 text-sm rounded-full bg-white/5 px-3 py-1.5">
            <input type="checkbox" checked={selected.includes(g.id)} onChange={() => toggleGroup(g.id)} />
            {g.label}
          </label>
        ))}
      </div>

      {current && (
        <form onSubmit={check} className="text-center">
          <div
            className={`rounded-2xl border py-10 text-7xl transition ${
              feedback === "ok" ? "border-emerald-500 bg-emerald-500/10" : feedback === "bad" ? "border-red-500 bg-red-500/10" : "border-white/10 bg-white/5"
            }`}
          >
            {current[0]}
          </div>
          <input
            ref={inputRef}
            autoFocus
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Escribe el romaji y pulsa Enter"
            className="mt-5 w-full text-center text-xl rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
          />
          <p className="h-7 mt-3">
            {feedback === "ok" && <span className="text-emerald-400">✓ ¡Correcto!</span>}
            {feedback === "bad" && (
              <span className="text-red-300">
                ✗ Es «{current[1]}»
              </span>
            )}
          </p>
          <button type="submit" className="mt-2 px-6 py-2.5 rounded-xl bg-rose-600 font-semibold">
            {feedback ? "Siguiente →" : "Comprobar"}
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-slate-300">
        Aciertos: {score.ok}/{score.total}
        {score.total > 0 && ` (${Math.round((score.ok / score.total) * 100)}%)`}
      </p>
      {mistakes.length > 0 && (
        <div className="mt-4">
          <p className="text-sm text-slate-400 mb-2">Para repasar:</p>
          <div className="flex flex-wrap gap-2">
            {mistakes.map(([k, r]) => (
              <span key={k} className="rounded-lg bg-red-500/10 border border-red-500/30 px-2 py-1">
                {k} <span className="text-xs text-slate-400">{r}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Kana({ lang }) {
  const [script, setScript] = useState("hiragana");
  const [mode, setMode] = useState("tabla");

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex rounded-full bg-white/5 p-1">
          {[
            ["hiragana", "ひらがな Hiragana"],
            ["katakana", "カタカナ Katakana"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setScript(id)}
              className={`px-4 py-1.5 rounded-full text-sm ${script === id ? "bg-rose-600 text-white" : "text-slate-300"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex rounded-full bg-white/5 p-1">
          {[
            ["tabla", "Tabla"],
            ["practica", "Práctica"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={`px-4 py-1.5 rounded-full text-sm ${mode === id ? "bg-white/20 text-white" : "text-slate-300"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-sm text-slate-400">El kana es igual en todos los niveles.</span>
      </div>

      {mode === "tabla" ? <KanaTable script={script} lang={lang} /> : <KanaPractice key={script} script={script} />}
    </div>
  );
}
