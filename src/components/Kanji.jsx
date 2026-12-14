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

function Detail({ entry, lang, isKnown, onToggle }) {
  const [kanji, meaning, on, kun, [word, reading, wordEs]] = entry;
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col sm:flex-row gap-5 items-center sm:items-start">
      <div className="text-8xl leading-none">{kanji}</div>
      <div className="flex-1 space-y-2 w-full">
        <p className="text-xl font-semibold">{meaning}</p>
        <p className="text-sm">
          <span className="text-slate-400">On: </span>
          {on}
        </p>
        <p className="text-sm">
          <span className="text-slate-400">Kun: </span>
          {kun}
        </p>
        <div className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2">
          <SpeakButton text={reading} lang={lang.speech} />
          <div>
            <p className="font-medium">
              {word} <span className="text-slate-400 text-sm">· {reading}</span>
            </p>
            <p className="text-sm text-slate-300">{wordEs}</p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className={`text-sm px-3 py-1.5 rounded-full ${isKnown ? "bg-emerald-600 text-white" : "bg-white/10 hover:bg-white/20"}`}
        >
          {isKnown ? "✓ Lo sé" : "Marcar como sabido"}
        </button>
      </div>
    </div>
  );
}

function KanjiCards({ list, lang, known, markKnown }) {
  const [order, setOrder] = useState(() => shuffle(list));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (order.length === 0) return <p className="text-center text-slate-400 py-10">🎉 ¡Ya sabes todos los kanji de este filtro!</p>;

  const entry = order[index % order.length];
  const [kanji, meaning, on, kun, [word, reading, wordEs]] = entry;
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
        <button
          className="hover:text-white"
          onClick={() => {
            setOrder(shuffle(list));
            setIndex(0);
            setFlipped(false);
          }}
        >
          🔀 Mezclar
        </button>
      </div>
      <div className="card-3d h-72 cursor-pointer" onClick={() => setFlipped((f) => !f)}>
        <div className={`card-inner relative w-full h-full ${flipped ? "flipped" : ""}`}>
          <div className="card-face absolute inset-0 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
            <span className="text-9xl">{kanji}</span>
            <span className="absolute bottom-3 text-xs text-slate-500">Toca para girar</span>
          </div>
          <div className="card-face card-back absolute inset-0 rounded-2xl border border-white/10 bg-white/10 flex flex-col items-center justify-center p-6 text-center gap-1">
            <p className="text-2xl font-bold">{meaning}</p>
            <p className="text-sm text-slate-300">On: {on} · Kun: {kun}</p>
            <p className="mt-3 text-lg">
              {word} <span className="text-slate-400">({reading})</span>
            </p>
            <p className="text-sm text-slate-300">{wordEs}</p>
            <SpeakButton text={reading} lang={lang.speech} className="mt-2" />
          </div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button onClick={next} className="rounded-xl py-3 bg-white/5 hover:bg-white/10">
          Repasar otra vez
        </button>
        <button
          onClick={() => {
            if (!known.includes(kanji)) markKnown(kanji);
            next();
          }}
          className="rounded-xl py-3 bg-emerald-600/80 hover:bg-emerald-600"
        >
          ✓ Lo sé
        </button>
      </div>
    </div>
  );
}

export default function Kanji({ lang, level, data }) {
  const list = data.kanji;
  const [known, setKnown] = useLocalStorage(`kanji:${lang.code}:${level}`, []);
  const [mode, setMode] = useState("tabla");
  const [selected, setSelected] = useState(list[0]?.[0]);
  const [query, setQuery] = useState("");
  const [hideKnown, setHideKnown] = useState(false);

  const toggleKnown = (k) => setKnown((l) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter((e) => {
      if (hideKnown && known.includes(e[0])) return false;
      if (!q) return true;
      return [e[0], e[1], e[2], e[3], ...e[4]].some((s) => s.toLowerCase().includes(q));
    });
  }, [list, query, hideKnown, known]);

  const selectedEntry = list.find((e) => e[0] === selected);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex rounded-full bg-white/5 p-1">
          {[
            ["tabla", "Tabla"],
            ["tarjetas", "Tarjetas"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={`px-4 py-1.5 rounded-full text-sm ${mode === id ? "bg-rose-600 text-white" : "text-slate-300"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" checked={hideKnown} onChange={(e) => setHideKnown(e.target.checked)} />
          Ocultar los que ya sé
        </label>
        <span className="ml-auto text-sm text-slate-400">
          {lang.levelNotes?.[level]} · Sabidos: {known.length}/{list.length}
        </span>
      </div>

      {mode === "tabla" ? (
        <div className="space-y-5">
          {selectedEntry && (
            <Detail entry={selectedEntry} lang={lang} isKnown={known.includes(selectedEntry[0])} onToggle={() => toggleKnown(selectedEntry[0])} />
          )}
          <input
            type="search"
            placeholder="Buscar por kanji, significado o lectura…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 outline-none focus:border-white/30"
          />
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {filtered.map((e) => (
              <button
                key={e[0]}
                onClick={() => {
                  setSelected(e[0]);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`rounded-xl border py-2 flex flex-col items-center ${
                  selected === e[0]
                    ? "border-rose-400 bg-rose-500/15"
                    : known.includes(e[0])
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-white/10 bg-white/[0.03] hover:bg-white/10"
                }`}
              >
                <span className="text-3xl">{e[0]}</span>
                <span className="text-[11px] text-slate-400 truncate max-w-full px-1">{e[1]}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <KanjiCards key={hideKnown ? "h" : "a"} list={filtered} lang={lang} known={known} markKnown={toggleKnown} />
      )}
    </div>
  );
}
