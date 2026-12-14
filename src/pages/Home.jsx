import { Link } from "react-router-dom";
import { LANGUAGES, LEVELS } from "../data/index.js";
import { readStored } from "../hooks/storage.js";

function progressFor(lang) {
  let known = 0;
  let total = 0;
  for (const level of LEVELS) {
    const vocab = lang.levels[level]?.vocab ?? [];
    const words = new Set(vocab.map(([w]) => w));
    total += vocab.length;
    known += readStored(`known:${lang.code}:${level}`, []).filter((w) => words.has(w)).length;
  }
  return { known, total };
}

export default function Home() {
  const lastLang = readStored("last", null);

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <header className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Idiomas</h1>
        <p className="mt-3 text-slate-400">Elige un idioma · niveles A1 → B2</p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {LANGUAGES.map((lang) => {
          const { known, total } = progressFor(lang);
          const pct = total ? Math.round((known / total) * 100) : 0;
          return (
            <Link
              key={lang.code}
              to={`/${lang.code}`}
              className={`group rounded-2xl p-6 border transition hover:-translate-y-1 hover:shadow-xl ${lang.theme.card}`}
            >
              <div className="flex items-center gap-4">
                <span className="text-5xl" aria-hidden="true">
                  {lang.flag}
                </span>
                <div>
                  <h2 className="text-2xl font-bold">{lang.name}</h2>
                  <p className="text-slate-300">{lang.native}</p>
                </div>
                {lastLang === lang.code && (
                  <span className="ml-auto text-xs px-2 py-1 rounded-full bg-white/10">Último</span>
                )}
              </div>
              <div className="mt-5">
                <div className="flex justify-between text-sm text-slate-300 mb-1">
                  <span>Vocabulario aprendido</span>
                  <span>
                    {known}/{total}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full ${lang.theme.bar}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="mt-10 text-center text-xs text-slate-500">
        El progreso se guarda en este navegador.
      </p>
    </main>
  );
}
