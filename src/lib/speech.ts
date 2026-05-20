export function speakRussian(text: string): void {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;

  // Single uppercase Cyrillic → TTS announces "capital letter X".
  // Lowercase single-char vowels like "а", "и", "о" are real Russian words
  // and are read phonetically by the engine.
  const input = text.trim();
  const speech = /^[А-ЯЁ]$/u.test(input) ? input.toLowerCase() : input;

  const utterance = new SpeechSynthesisUtterance(speech);
  utterance.lang = "ru-RU";
  utterance.rate = 0.75;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
