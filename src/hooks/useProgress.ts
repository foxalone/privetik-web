import { useState, useEffect, useMemo } from "react";
import { ALPHABET, type AlphabetLetter } from "@/lib/alphabet";
import { useAuth } from "@/contexts/AuthContext";
import { saveProgress, loadCompletedLessonIds, type LessonProgressData } from "@/lib/userProgress";

const STORAGE_KEY = "privetik-completed-v1";

export interface Progress {
  letters: AlphabetLetter[];
  completedCount: number;
  markLetterComplete: (letterId: string, data?: LessonProgressData) => void;
  resetProgress: () => void;
}

export function useProgress(): Progress {
  const { user, loading: authLoading } = useAuth();
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set<string>());

  // Load from localStorage once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCompletedIds(new Set<string>(JSON.parse(raw) as string[]));
    } catch {}
  }, []);

  // When auth resolves and user is logged in, merge Firestore progress into local state
  useEffect(() => {
    if (authLoading || !user) return;
    void loadCompletedLessonIds(user.uid).then((ids) => {
      if (ids.length === 0) return;
      setCompletedIds((prev) => {
        const merged = new Set<string>([...prev, ...ids]);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(merged)));
        } catch {}
        return merged;
      });
    });
  }, [user, authLoading]);

  function markLetterComplete(letterId: string, data?: LessonProgressData) {
    setCompletedIds((prev) => {
      if (prev.has(letterId)) return prev;
      const next = new Set<string>(prev);
      next.add(letterId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });

    if (user) {
      void saveProgress(user.uid, letterId, data ?? {});
    }
  }

  function resetProgress() {
    setCompletedIds(new Set<string>());
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  // Completing letter N unlocks letter N+1
  const unlockedIds = useMemo<Set<string>>(() => {
    const result = new Set<string>(ALPHABET.filter((l) => l.unlocked).map((l) => l.id));
    Array.from(completedIds).forEach((id) => {
      const letter = ALPHABET.find((l) => l.id === id);
      if (letter) {
        const next = ALPHABET.find((l) => l.order === letter.order + 1);
        if (next) result.add(next.id);
      }
    });
    return result;
  }, [completedIds]);

  const letters = useMemo<AlphabetLetter[]>(
    () =>
      ALPHABET.map((l) => ({
        ...l,
        isCompleted: completedIds.has(l.id),
        unlocked: unlockedIds.has(l.id),
      })),
    [completedIds, unlockedIds]
  );

  return { letters, completedCount: completedIds.size, markLetterComplete, resetProgress };
}
