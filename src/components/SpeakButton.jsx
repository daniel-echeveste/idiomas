import { useEffect, useState } from "react";
import { hasVoice, speak } from "../hooks/storage.js";

/** 🔊 button using the browser voice for the language. Hidden if no voice is installed. */
export default function SpeakButton({ text, lang, className = "" }) {
  const [available, setAvailable] = useState(() => hasVoice(lang));

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const update = () => setAvailable(hasVoice(lang));
    update();
    window.speechSynthesis.addEventListener("voiceschanged", update);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", update);
  }, [lang]);

  if (!available) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak(text, lang);
      }}
      className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 transition ${className}`}
      aria-label={`Escuchar: ${text}`}
      title="Escuchar"
    >
      🔊
    </button>
  );
}
