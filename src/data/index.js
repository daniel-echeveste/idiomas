import eu from "./eu.js";
import it from "./it.js";
import de from "./de.js";
import ja from "./ja.js";

export const LANGUAGES = [eu, it, de, ja];
export const LEVELS = ["A1", "A2", "B1", "B2"];
export const TABS = [
  { id: "lecciones", label: "Lecciones", icon: "📘" },
  { id: "vocabulario", label: "Vocabulario", icon: "🗂️" },
  { id: "lecturas", label: "Lecturas", icon: "📖" },
  { id: "tests", label: "Tests", icon: "✅" },
];

export function getLanguage(code) {
  return LANGUAGES.find((l) => l.code === code);
}
