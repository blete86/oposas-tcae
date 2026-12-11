import { db } from '../db/database';
import { SEED_FLASHCARDS } from '../data/seedFlashcards';
import { SEED_QUESTIONS } from '../data/seedQuestions';
import { useAppStore } from '../store/useAppStore';

export interface ResetProgressSummary {
  examsCleared: number;
  topicsCleared: number;
  highlightsCleared: number;
  flashcardsReset: number;
  factoryWiped: boolean;
}

export function generateRandomConfirmationCode(): string {
  // Generates a random 5-digit number between 10000 and 99999
  const num = Math.floor(10000 + Math.random() * 90000);
  return String(num);
}

export async function resetAllStudyProgress(options?: {
  factoryWipeCustomContent?: boolean;
}): Promise<ResetProgressSummary> {
  const factoryWipe = Boolean(options?.factoryWipeCustomContent);

  const [examsCleared, topicsCleared, highlightsCleared, existingCards] = await Promise.all([
    db.examAttempts.count(),
    db.topicProgress.count(),
    db.highlights.count(),
    db.flashcards.toArray(),
  ]);

  const nowIso = new Date().toISOString();

  await db.transaction(
    'rw',
    [db.examAttempts, db.topicProgress, db.highlights, db.flashcards, db.questions, db.documents],
    async () => {
      await db.examAttempts.clear();
      await db.topicProgress.clear();
      await db.highlights.clear();

      if (factoryWipe) {
        await db.documents.clear();
        await db.questions.clear();
        await db.questions.bulkPut(SEED_QUESTIONS);
        await db.flashcards.clear();
        await db.flashcards.bulkPut(
          SEED_FLASHCARDS.map((c) => ({ ...c, nextReviewDate: nowIso }))
        );
      } else {
        // Reset SM-2 intervals/repetitions on all flashcards (preserving any custom cards created by user)
        const resetCards = existingCards.map((card) => ({
          ...card,
          intervalDays: 1,
          easeFactor: 2.5,
          repetitions: 0,
          nextReviewDate: nowIso,
        }));
        if (resetCards.length > 0) {
          await db.flashcards.bulkPut(resetCards);
        } else {
          await db.flashcards.bulkPut(
            SEED_FLASHCARDS.map((c) => ({ ...c, nextReviewDate: nowIso }))
          );
        }
      }
    }
  );

  // Reset study streak in Zustand store
  useAppStore.getState().resetStudyStreak();

  return {
    examsCleared,
    topicsCleared,
    highlightsCleared,
    flashcardsReset: factoryWipe ? SEED_FLASHCARDS.length : existingCards.length || SEED_FLASHCARDS.length,
    factoryWiped: factoryWipe,
  };
}
