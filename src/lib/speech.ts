export function speakRussian(text: string): void {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;

  // Uppercase Cyrillic causes TTS to spell out letters individually.
  // Lowercase is read phonetically, which is correct for syllables and words.
  const input = text.trim();
  const speech = /^[А-ЯЁ]+$/u.test(input) ? input.toLowerCase() : input;

  const utterance = new SpeechSynthesisUtterance(speech);
  utterance.lang = "ru-RU";
  utterance.rate = 0.75;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
