import { ExamAnswerRecord, FlashcardItem, BaremoMerits } from '../types/domain';

export interface ScoreCalculationResult {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  netHits: number;
  score100: number;
  score10: number;
  falseHitsCount: number;
  riskBalancePoints100: number;
}

export function calculateExamScore(
  answers: ExamAnswerRecord[],
  penaltyRatio: number
): ScoreCalculationResult {
  const totalQuestions = answers.length;
  if (totalQuestions === 0) {
    return {
      totalQuestions: 0,
      correctCount: 0,
      wrongCount: 0,
      blankCount: 0,
      netHits: 0,
      score100: 0,
      score10: 0,
      falseHitsCount: 0,
      riskBalancePoints100: 0,
    };
  }

  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;
  let falseHitsCount = 0;
  let riskyNet = 0;

  for (const ans of answers) {
    if (ans.selectedIndex === null) {
      blankCount++;
    } else if (ans.selectedIndex === ans.correctIndex) {
      correctCount++;
      if (ans.confidence === 'azar' || ans.confidence === 'duda') {
        falseHitsCount++;
        riskyNet += 1;
      }
    } else {
      wrongCount++;
      if (ans.confidence === 'azar' || ans.confidence === 'duda') {
        riskyNet -= penaltyRatio;
      }
    }
  }

  const rawNet = Math.max(0, correctCount - wrongCount * penaltyRatio);
  const score100 = Number(((rawNet / totalQuestions) * 100).toFixed(2));
  const score10 = Number(((rawNet / totalQuestions) * 10).toFixed(2));
  const riskBalancePoints100 = Number(((riskyNet / totalQuestions) * 100).toFixed(2));

  return {
    totalQuestions,
    correctCount,
    wrongCount,
    blankCount,
    netHits: Number(rawNet.toFixed(2)),
    score100,
    score10,
    falseHitsCount,
    riskBalancePoints100,
  };
}

export function reviewFlashcardSM2(
  card: FlashcardItem,
  rating: 'no_recordada' | 'dificil' | 'facil',
  now: Date = new Date()
): FlashcardItem {
  let { intervalDays, easeFactor, repetitions } = card;

  if (rating === 'no_recordada') {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  } else if (rating === 'dificil') {
    repetitions += 1;
    intervalDays = repetitions === 1 ? 1 : repetitions === 2 ? 3 : Math.round(intervalDays * 1.4);
    easeFactor = Math.max(1.3, easeFactor - 0.08);
  } else {
    repetitions += 1;
    intervalDays = repetitions === 1 ? 3 : repetitions === 2 ? 7 : Math.round(intervalDays * easeFactor);
    easeFactor = Math.min(2.8, easeFactor + 0.1);
  }

  const next = new Date(now);
  next.setDate(next.getDate() + intervalDays);

  return {
    ...card,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    repetitions,
    nextReviewDate: next.toISOString(),
  };
}

export function calculateBaremoSAS(merits: BaremoMerits): {
  experienceScore: number;
  formationScore: number;
  otherScore: number;
  totalConcurso100: number;
} {
  // Orientative SAS TCAE Concurso simulation capped at 100 pts phase
  const expSAS = merits.monthsSAS * 0.3;
  const expOther = merits.monthsOtherPublic * 0.15;
  const experienceScore = Math.min(45, Number((expSAS + expOther).toFixed(2)));

  const cfcScore = Math.min(25, merits.cfcCredits * 0.25);
  const titlesScore = Math.min(10, merits.officialTitles * 4);
  const formationScore = Math.min(35, Number((cfcScore + titlesScore).toFixed(2)));

  const otherScore = Math.min(20, Number((merits.examsPassedPrevOEP * 5).toFixed(2)));
  const totalConcurso100 = Number(Math.min(100, experienceScore + formationScore + otherScore).toFixed(2));

  return { experienceScore, formationScore, otherScore, totalConcurso100 };
}
