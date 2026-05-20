import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  serverTimestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "./firebase";

export interface LessonProgressData {
  xp?: number;
  stars?: number;
  score?: number;
}

export async function saveProgress(
  uid: string,
  lessonId: string,
  data: LessonProgressData = {}
): Promise<void> {
  const ref = doc(getFirebaseDb(), "users", uid, "progress", lessonId);
  const snap = await getDoc(ref);

  const payload: Record<string, unknown> = {
    lessonId,
    completed: true,
    score: data.score ?? 100,
    xp: data.xp ?? 10,
    stars: data.stars ?? 3,
    updatedAt: serverTimestamp(),
  };

  // Only set completedAt on first completion
  if (!snap.exists()) {
    payload.completedAt = serverTimestamp();
  }

  await setDoc(ref, payload, { merge: true });
}

export async function loadCompletedLessonIds(uid: string): Promise<string[]> {
  const snap = await getDocs(collection(getFirebaseDb(), "users", uid, "progress"));
  return snap.docs
    .filter((d) => (d.data() as { completed: boolean }).completed)
    .map((d) => d.id);
}
