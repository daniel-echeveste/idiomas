import { useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/storage.js";
import SpeakButton from "./SpeakButton.jsx";

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function Flashcards({ words, lang, known, toggleKnown }) {
  const [order, setOrder] = useState(() => shuffle(words));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reverse, setReverse] = useState(false);

  if (order.length === 0) {
    return <p className="text-center text-slate-400 py-10">🎉 ¡Ya sabes todas las palabras de este filtro!</p>;
  }

  const [word, es, reading] = order[index % order.length];
  const front = reverse ? es : word;
  const next = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % order.length);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="flex justify-between text-sm text-slate-400 mb-3">
        <span>
          {(index % order.length) + 1} / {order.length}
        </span>
        <div className="flex gap-3">
          <button className="hover:text-white" onClick={() => setReverse((r) => !r)}>
            ⇄ {reverse ? "Español → idioma" : "Idioma → español"}
          </button>
          <button
            className="hover:text-white"
            onClick={() => {
              setOrder(shuffle(words));
              setIndex(0);
              setFlipped(false);
            }}
          >
            🔀 Mezclar
          </button>
        </div>
      </div>

      <div className="card-3d h-56 cursor-pointer" onClick={() => setFlipped((f) => !f)}>
        <div className={`card-inner relative w-full h-full ${flipped ? "flipped" : ""}`}>
          <div className="card-face absolute inset-0 rounded-2xl border border-white/10 bg-white/5 flex flex-col items-center justify-center p-6 text-center">
            <p className="text-3xl font-bold">{front}</p>
            {!reverse && reading && <p className="mt-2 text-slate-400">{reading}</p>}
            <p className="absolute bottom-3 text-xs text-slate-500">Toca para girar</p>
          </div>
          <div className="card-face card-back absolute inset-0 rounded-2xl border border-white/10 bg-white/10 flex flex-col items-center justify-center p-6 text-center">
            <p className="text-3xl font-bold">{reverse ? word : es}</p>
            {reverse && reading && <p className="mt-2 text-slate-300">{reading}</p>}
            <SpeakButton text={word} lang={lang.speech} className="mt-4" />
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button onClick={next} className="rounded-xl py-3 bg-white/5 hover:bg-white/10">
          Repasar otra vez
        </button>
        <button
          onClick={() => {
            if (!known.includes(word)) toggleKnown(word);
            next();
          }}
          className="rounded-xl py-3 bg-emerald-600/80 hover:bg-emerald-600"
        >
          ✓ La sé
        </button>
      </div>
    </div>
  );
}

export default function Vocabulary({ lang, level, data }) {
  const [known, setKnown] = useLocalStorage(`known:${lang.code}:${level}`, []);
  const [mode, setMode] = useState("lista");
  const [hideKnown, setHideKnown] = useState(false);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(null);
  const topics = data.vocabTopics ?? [];
  const pool = topic === null ? data.vocab : topics[topic]?.words ?? data.vocab;
  const allWords = useMemo(() => new Set(data.vocab.map(([w]) => w)), [data.vocab]);
  const knownCount = known.filter((w) => allWords.has(w)).length;

  const toggleKnown = (word) =>
    setKnown((list) => (list.includes(word) ? list.filter((w) => w !== word) : [...list, word]));

  const words = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pool.filter(([w, es, r]) => {
      if (hideKnown && known.includes(w)) return false;
      if (!q) return true;
      return [w, es, r].some((s) => s?.toLowerCase().includes(q));
    });
  }, [pool, hideKnown, known, query]);

  const pct = Math.round((knownCount / data.vocab.length) * 100);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex rounded-full bg-white/5 p-1">
          {["lista", "tarjetas"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-1.5 rounded-full text-sm capitalize ${mode === m ? `${lang.theme.accent} text-white` : "text-slate-300"}`}
            >
              {m}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" checked={hideKnown} onChange={(e) => setHideKnown(e.target.checked)} />
          Ocultar las que ya sé
        </label>
        <span className="ml-auto text-sm text-slate-400">
          Aprendidas: {knownCount}/{data.vocab.length} ({pct}%)
        </span>
      </div>

      {topics.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {[{ topic: "Todos", words: data.vocab }, ...topics].map((t, i) => {
            const value = i === 0 ? null : i - 1;
            const active = topic === value;
            const done = t.words.filter(([w]) => known.includes(w)).length;
            return (
              <button
                key={t.topic}
                onClick={() => setTopic(value)}
                aria-pressed={active}
                className={`px-3 py-1 rounded-full text-xs border ${
                  active ? `${lang.theme.accent} text-white border-transparent` : "border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                {t.topic} <span className="opacity-70">{done}/{t.words.length}</span>
              </button>
            );
          })}
        </div>
      )}

      {mode === "lista" ? (
        <>
          <input
            type="search"
            placeholder="Buscar…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full mb-4 rounded-xl bg-white/5 border border-white/10 px-4 py-2 outline-none focus:border-white/30"
          />
          <ul className="grid gap-2 sm:grid-cols-2">
            {words.map(([w, es, reading]) => {
              const isKnown = known.includes(w);
              return (
                <li
                  key={w}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 border ${
                    isKnown ? "border-emerald-500/40 bg-emerald-500/10" : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <SpeakButton text={w} lang={lang.speech} className="shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold">
                      {w} {reading && <span className="font-normal text-slate-400 text-sm">· {reading}</span>}
                    </p>
                    <p className="text-sm text-slate-300">{es}</p>
                  </div>
                  <button
                    onClick={() => toggleKnown(w)}
                    className={`ml-auto shrink-0 text-xs px-2 py-1 rounded-full ${
                      isKnown ? "bg-emerald-600 text-white" : "bg-white/10 text-slate-300 hover:bg-white/20"
                    }`}
                    aria-pressed={isKnown}
                  >
                    {isKnown ? "✓ La sé" : "Marcar"}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <Flashcards key={`${hideKnown ? "h" : "a"}-${topic}`} words={words} lang={lang} known={known} toggleKnown={toggleKnown} />
      )}
    </div>
  );
}
