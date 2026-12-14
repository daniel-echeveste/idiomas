import { useEffect, useState } from "react";

const PREFIX = "idiomas:";

/** useState that persists in localStorage (progress stays in this browser). */
export function useLocalStorage(key, initialValue) {
  const fullKey = PREFIX + key;
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(fullKey);
      return raw === null ? initialValue : JSON.parse(raw);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(fullKey, JSON.stringify(value));
  }, [fullKey, value]);

  return [value, setValue];
}

/** Read a stored value without subscribing (for summaries). */
export function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/** Speak a text with the browser's speech synthesis, if a voice exists for the language. */
export function speak(text, lang) {
  if (!("speechSynthesis" in window)) return false;
  const voices = window.speechSynthesis.getVoices();
  const base = lang.split("-")[0];
  const voice =
    voices.find((v) => v.lang === lang) || voices.find((v) => v.lang.startsWith(base));
  if (!voice && voices.length > 0) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
  return true;
}

export function hasVoice(lang) {
  if (!("speechSynthesis" in window)) return false;
  const base = lang.split("-")[0];
  return window.speechSynthesis.getVoices().some((v) => v.lang.startsWith(base));
}
