import { useCallback, useEffect, useMemo, useState } from 'react';
import { BoxAllocation, BoxKey, SavedGoal } from '../types';

export interface ExhibitionProgress {
  completedLessons: BoxKey[];
  budgetCompleted: boolean;
  lastBudget: BoxAllocation;
  sorterBestScore: number | null;
  sorterPlayed: boolean;
  scenariosCompleted: string[];
  quizBestScore: number | null;
  quizAttempts: number;
  savingsGoal: SavedGoal;
  taxExplorerTried: boolean;
}

const STORAGE_KEY = 'smart_money_boxes_v1';

const INITIAL_PROGRESS: ExhibitionProgress = {
  completedLessons: [],
  budgetCompleted: false,
  lastBudget: { needs: 500, wants: 200, savings: 200, tax: 100 },
  sorterBestScore: null,
  sorterPlayed: false,
  scenariosCompleted: [],
  quizBestScore: null,
  quizAttempts: 0,
  savingsGoal: {
    name: 'Buy a laptop',
    targetAmount: 24000,
    monthlySavings: 2000,
  },
  taxExplorerTried: false,
};

function readStorage(): ExhibitionProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ExhibitionProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      scenariosCompleted: Array.isArray(parsed.scenariosCompleted) ? parsed.scenariosCompleted : [],
      lastBudget: parsed.lastBudget ?? INITIAL_PROGRESS.lastBudget,
      savingsGoal: parsed.savingsGoal ?? INITIAL_PROGRESS.savingsGoal,
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function getQuizBadge(score: number): { title: string; color: string; bg: string; desc: string } {
  if (score >= 8) {
    return {
      title: 'Money Master',
      color: 'text-[#065F46]',
      bg: 'bg-[#DCFCE7] border-[#34D399]',
      desc: 'Amazing! You make super smart choices with Needs, Wants, Savings, and Tax.',
    };
  }
  if (score >= 5) {
    return {
      title: 'Smart Saver',
      color: 'text-[#0C4A6E]',
      bg: 'bg-[#E0F2FE] border-[#38BDF8]',
      desc: 'Awesome job! You already know the key rules of smart money management.',
    };
  }
  return {
    title: 'Money Explorer',
    color: 'text-[#713F12]',
    bg: 'bg-[#FEF9C3] border-[#FACC15]',
    desc: 'Great start! Explore the four money boxes and try again to level up your badge.',
  };
}

export function useExhibitionStore() {
  const [progress, setProgress] = useState<ExhibitionProgress>(readStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const markLessonDone = useCallback((boxKey: BoxKey) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(boxKey)
        ? prev.completedLessons
        : [...prev.completedLessons, boxKey],
    }));
  }, []);

  const saveBudgetResult = useCallback((allocation: BoxAllocation, isComplete: boolean) => {
    setProgress((prev) => ({
      ...prev,
      lastBudget: allocation,
      budgetCompleted: prev.budgetCompleted || isComplete,
    }));
  }, []);

  const saveSorterScore = useCallback((score: number) => {
    setProgress((prev) => ({
      ...prev,
      sorterPlayed: true,
      sorterBestScore: prev.sorterBestScore === null ? score : Math.max(prev.sorterBestScore, score),
    }));
  }, []);

  const markScenarioDone = useCallback((scenarioId: string) => {
    setProgress((prev) => ({
      ...prev,
      scenariosCompleted: prev.scenariosCompleted.includes(scenarioId)
        ? prev.scenariosCompleted
        : [...prev.scenariosCompleted, scenarioId],
    }));
  }, []);

  const saveQuizScore = useCallback((score: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAttempts: prev.quizAttempts + 1,
      quizBestScore: prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score),
    }));
  }, []);

  const saveSavingsGoal = useCallback((goal: SavedGoal) => {
    setProgress((prev) => ({ ...prev, savingsGoal: goal }));
  }, []);

  const markTaxExplored = useCallback(() => {
    setProgress((prev) => (prev.taxExplorerTried ? prev : { ...prev, taxExplorerTried: true }));
  }, []);

  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setProgress(INITIAL_PROGRESS);
  }, []);

  const overallPercent = useMemo(() => {
    let score = 0;
    const total = 5;
    if (progress.completedLessons.length >= 4) score += 1;
    else score += progress.completedLessons.length / 4;
    if (progress.budgetCompleted) score += 1;
    if (progress.sorterPlayed) score += 1;
    if (progress.scenariosCompleted.length >= 3) score += 1;
    else score += progress.scenariosCompleted.length / 3;
    if (progress.quizAttempts > 0) score += 1;
    return Math.round((score / total) * 100);
  }, [progress]);

  const earnedBadges = useMemo(() => {
    const badges: { id: string; title: string; colorClass: string }[] = [];
    if (progress.completedLessons.length >= 1) {
      badges.push({ id: 'reader', title: 'Box Learner', colorClass: 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]' });
    }
    if (progress.budgetCompleted) {
      badges.push({ id: 'budget', title: 'Budget Builder', colorClass: 'bg-[#DCFCE7] border-[#34D399] text-[#065F46]' });
    }
    if (progress.sorterPlayed) {
      badges.push({ id: 'sorter', title: 'Smart Shopper', colorClass: 'bg-[#FCE7F3] border-[#F472B6] text-[#831843]' });
    }
    if (progress.taxExplorerTried) {
      badges.push({ id: 'tax', title: 'Tax Explorer', colorClass: 'bg-[#E0F2FE] border-[#38BDF8] text-[#0C4A6E]' });
    }
    if (progress.quizBestScore !== null) {
      const b = getQuizBadge(progress.quizBestScore);
      badges.push({ id: 'quiz', title: b.title, colorClass: `${b.bg} ${b.color}` });
    }
    return badges;
  }, [progress]);

  return {
    progress,
    overallPercent,
    earnedBadges,
    markLessonDone,
    saveBudgetResult,
    saveSorterScore,
    markScenarioDone,
    saveQuizScore,
    saveSavingsGoal,
    markTaxExplored,
    resetProgress,
  };
}
