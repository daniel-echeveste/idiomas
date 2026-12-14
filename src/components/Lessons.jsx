import { useState } from "react";
import SpeakButton from "./SpeakButton.jsx";

function Block({ block, lang }) {
  switch (block.type) {
    case "text":
      return <p className="leading-relaxed text-slate-200">{block.text}</p>;
    case "tip":
      return (
        <p className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-amber-100 text-sm">
          💡 {block.text}
        </p>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} className="text-left px-3 py-2 bg-white/5 font-semibold border-b border-white/10">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="odd:bg-white/[0.02]">
                  {row.map((cell, j) => (
                    <td key={j} className="px-3 py-2 border-b border-white/5">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "examples":
      return (
        <ul className="space-y-2">
          {block.items.map(([target, es]) => (
            <li key={target} className="flex items-start gap-3 rounded-lg bg-white/5 px-3 py-2">
              <SpeakButton text={target} lang={lang.speech} className="shrink-0" />
              <div>
                <p className="font-medium">{target}</p>
                <p className="text-sm text-slate-400">{es}</p>
              </div>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

export default function Lessons({ lang, data }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        {data.lessons.map((lesson, i) => {
          const isOpen = open === i;
          return (
            <article key={lesson.title} className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/5"
                aria-expanded={isOpen}
              >
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Lección {i + 1}</p>
                  <h2 className="text-lg font-semibold">{lesson.title}</h2>
                  <p className="text-sm text-slate-400">{lesson.summary}</p>
                </div>
                <span className={`transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  ▾
                </span>
              </button>
              {isOpen && (
                <div className="px-5 pb-6 space-y-4">
                  {lesson.blocks.map((block, j) => (
                    <Block key={j} block={block} lang={lang} />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">📄 Material oficial gratuito (PDF y web)</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {data.resources.map((r) => (
            <li key={r.url}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 hover:bg-white/10 transition"
              >
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded ${
                    r.type === "PDF" ? "bg-red-500/20 text-red-200" : "bg-sky-500/20 text-sky-200"
                  }`}
                >
                  {r.type}
                </span>
                <p className="mt-2 font-medium">{r.title}</p>
                {r.note && <p className="text-sm text-slate-400">{r.note}</p>}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
