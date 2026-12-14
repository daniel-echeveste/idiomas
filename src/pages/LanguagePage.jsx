import { useEffect } from "react";
import { Link, Navigate, NavLink, useParams } from "react-router-dom";
import { getLanguage, LEVELS, TABS } from "../data/index.js";
import Lessons from "../components/Lessons.jsx";
import Vocabulary from "../components/Vocabulary.jsx";
import Readings from "../components/Readings.jsx";
import Tests from "../components/Tests.jsx";
import Kana from "../components/Kana.jsx";
import Kanji from "../components/Kanji.jsx";

const TAB_COMPONENTS = {
  lecciones: Lessons,
  vocabulario: Vocabulary,
  lecturas: Readings,
  tests: Tests,
  kana: Kana,
  kanji: Kanji,
};

export default function LanguagePage() {
  const { lang: code, level, tab } = useParams();
  const lang = getLanguage(code);
  const tabs = lang ? [...TABS, ...(lang.extraTabs ?? [])] : TABS;
  const validTab = tabs.some((t) => t.id === tab);

  useEffect(() => {
    if (lang) localStorage.setItem("idiomas:last", JSON.stringify(lang.code));
  }, [lang]);

  if (!lang) return <Navigate to="/" replace />;
  if (!LEVELS.includes(level) || !validTab) {
    return <Navigate to={`/${lang.code}/${LEVELS.includes(level) ? level : "A1"}/${validTab ? tab : "lecciones"}`} replace />;
  }

  const data = lang.levels[level];
  const TabComponent = TAB_COMPONENTS[tab];

  return (
    <div>
      <header className={`border-b border-white/10 ${lang.theme.header}`}>
        <div className="max-w-5xl mx-auto px-4 pt-5 pb-3">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-slate-300 hover:text-white text-sm" aria-label="Volver a idiomas">
              ← Idiomas
            </Link>
            <span className="text-3xl" aria-hidden="true">
              {lang.flag}
            </span>
            <h1 className="text-2xl font-bold">{lang.name}</h1>
            <span className="text-slate-400 hidden sm:inline">· {lang.native}</span>
          </div>

          {/* Levels */}
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Nivel">
            {LEVELS.map((lv) => (
              <NavLink
                key={lv}
                to={`/${lang.code}/${lv}/${tab}`}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                    isActive ? `${lang.theme.accent} text-white` : "bg-white/5 hover:bg-white/10 text-slate-300"
                  }`
                }
              >
                {lv}
                {lang.levelNotes?.[lv] && (
                  <span className="ml-1 font-normal opacity-70">({lang.levelNotes[lv]})</span>
                )}
              </NavLink>
            ))}
          </div>

          {/* Tabs */}
          <nav className="mt-4 flex gap-1 overflow-x-auto" aria-label="Secciones">
            {tabs.map((t) => (
              <NavLink
                key={t.id}
                to={`/${lang.code}/${level}/${t.id}`}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-t-lg whitespace-nowrap text-sm md:text-base transition ${
                    isActive ? "bg-slate-950 text-white font-semibold" : "text-slate-300 hover:text-white"
                  }`
                }
              >
                <span aria-hidden="true">{t.icon}</span> {t.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <TabComponent key={`${lang.code}-${level}`} lang={lang} level={level} data={data} />
      </main>
    </div>
  );
}
