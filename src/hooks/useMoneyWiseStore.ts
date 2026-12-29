import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityEntry,
  BudgetExpense,
  LearnerRole,
  SavingsGoal,
  UserProfile,
} from '../types';
import { QUIZ_CATEGORIES } from '../data/quizChallengeData';

interface PersistedState {
  profile: UserProfile | null;
  completedLessons: string[];
  quizScores: Record<string, { bestScore: number; total: number; attempts: number }>;
  monthlyIncome: number;
  expenses: BudgetExpense[];
  goals: SavingsGoal[];
  challengeProgress: Record<string, string[]>;
  activities: ActivityEntry[];
}

const STORAGE_KEY = 'moneywise_state_v1';

const DEFAULT_EXPENSES: BudgetExpense[] = [
  { id: 'exp-rent', name: 'Rent & Accommodation', amount: 5500, bucket: 'Needs', isDefault: true },
  { id: 'exp-food', name: 'Food & Groceries', amount: 3200, bucket: 'Needs', isDefault: true },
  { id: 'exp-transport', name: 'Transportation', amount: 1200, bucket: 'Needs', isDefault: true },
  { id: 'exp-education', name: 'Education & Books', amount: 800, bucket: 'Needs', isDefault: true },
  { id: 'exp-entertainment', name: 'Entertainment', amount: 1500, bucket: 'Wants', isDefault: true },
  { id: 'exp-shopping', name: 'Shopping', amount: 1800, bucket: 'Wants', isDefault: true },
  { id: 'exp-other', name: 'Other Expenses', amount: 1000, bucket: 'Wants', isDefault: true },
];

function defaultFutureDate(monthsAhead: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsAhead);
  return d.toISOString().split('T')[0];
}

const DEFAULT_GOALS: SavingsGoal[] = [
  {
    id: 'goal-bicycle',
    name: 'Buy a Bicycle',
    targetAmount: 8000,
    currentSavings: 2500,
    monthlyContribution: 500,
    targetDate: defaultFutureDate(11),
  },
  {
    id: 'goal-laptop',
    name: 'Buy a Laptop',
    targetAmount: 60000,
    currentSavings: 15000,
    monthlyContribution: 5000,
    targetDate: defaultFutureDate(9),
  },
  {
    id: 'goal-emergency',
    name: 'Starter Emergency Cushion',
    targetAmount: 30000,
    currentSavings: 8000,
    monthlyContribution: 2500,
    targetDate: defaultFutureDate(10),
  },
];

const INITIAL_STATE: PersistedState = {
  profile: null,
  completedLessons: [],
  quizScores: {},
  monthlyIncome: 20000,
  expenses: DEFAULT_EXPENSES,
  goals: DEFAULT_GOALS,
  challengeProgress: {},
  activities: [
    {
      id: 'act-welcome',
      title: 'Explored MoneyWise starter budget (₹20,000 example)',
      category: 'budget',
      timestamp: new Date().toISOString(),
    },
  ],
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      expenses: Array.isArray(parsed.expenses) && parsed.expenses.length > 0 ? parsed.expenses : DEFAULT_EXPENSES,
      goals: Array.isArray(parsed.goals) ? parsed.goals : DEFAULT_GOALS,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizScores: parsed.quizScores ?? {},
      challengeProgress: parsed.challengeProgress ?? {},
      activities: Array.isArray(parsed.activities) ? parsed.activities : INITIAL_STATE.activities,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function useMoneyWiseStore() {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const logActivity = useCallback((title: string, category: ActivityEntry['category']) => {
    setState((prev) => ({
      ...prev,
      activities: [
        { id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title, category, timestamp: new Date().toISOString() },
        ...prev.activities.slice(0, 14),
      ],
    }));
  }, []);

  const signIn = useCallback((name: string, email: string, role: LearnerRole) => {
    const profile: UserProfile = {
      name: name.trim(),
      email: email.trim(),
      role,
      joinedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      profile,
      activities: [
        {
          id: `act-${Date.now()}`,
          title: `Created local learner profile for ${profile.name}`,
          category: 'account',
          timestamp: new Date().toISOString(),
        },
        ...prev.activities.slice(0, 14),
      ],
    }));
  }, []);

  const signOut = useCallback(() => {
    setState((prev) => ({
      ...prev,
      profile: null,
    }));
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string, lessonTitle: string) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const nextCompleted = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        completedLessons: nextCompleted,
        activities: exists
          ? prev.activities
          : [
              {
                id: `act-${Date.now()}`,
                title: `Completed lesson: ${lessonTitle}`,
                category: 'lesson',
                timestamp: new Date().toISOString(),
              },
              ...prev.activities.slice(0, 14),
            ],
      };
    });
  }, []);

  const recordQuizScore = useCallback((categoryId: string, categoryTitle: string, score: number, total: number) => {
    setState((prev) => {
      const existing = prev.quizScores[categoryId];
      const bestScore = existing ? Math.max(existing.bestScore, score) : score;
      const attempts = existing ? existing.attempts + 1 : 1;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [categoryId]: { bestScore, total, attempts },
        },
        activities: [
          {
            id: `act-${Date.now()}`,
            title: `Scored ${score}/${total} in ${categoryTitle} quiz`,
            category: 'quiz',
            timestamp: new Date().toISOString(),
          },
          ...prev.activities.slice(0, 14),
        ],
      };
    });
  }, []);

  const setMonthlyIncome = useCallback((income: number) => {
    setState((prev) => ({ ...prev, monthlyIncome: Math.max(0, income) }));
  }, []);

  const addExpense = useCallback((expense: Omit<BudgetExpense, 'id'>) => {
    setState((prev) => ({
      ...prev,
      expenses: [
        ...prev.expenses,
        { ...expense, id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` },
      ],
      activities: [
        {
          id: `act-${Date.now()}`,
          title: `Added budget item: ${expense.name}`,
          category: 'budget',
          timestamp: new Date().toISOString(),
        },
        ...prev.activities.slice(0, 14),
      ],
    }));
  }, []);

  const updateExpense = useCallback((id: string, patch: Partial<Omit<BudgetExpense, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  }, []);

  const applyBudgetPreset = useCallback((income: number, expenses: Omit<BudgetExpense, 'id'>[], label: string) => {
    setState((prev) => ({
      ...prev,
      monthlyIncome: income,
      expenses: expenses.map((e, idx) => ({ ...e, id: `preset-${Date.now()}-${idx}` })),
      activities: [
        {
          id: `act-${Date.now()}`,
          title: `Applied budget preset: ${label}`,
          category: 'budget',
          timestamp: new Date().toISOString(),
        },
        ...prev.activities.slice(0, 14),
      ],
    }));
  }, []);

  const addGoal = useCallback((goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: `goal-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    };
    setState((prev) => ({
      ...prev,
      goals: [...prev.goals, newGoal],
      activities: [
        {
          id: `act-${Date.now()}`,
          title: `Added savings goal: ${goal.name}`,
          category: 'savings',
          timestamp: new Date().toISOString(),
        },
        ...prev.activities.slice(0, 14),
      ],
    }));
    return newGoal.id;
  }, []);

  const updateGoal = useCallback((id: string, patch: Partial<Omit<SavingsGoal, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }));
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== id),
    }));
  }, []);

  const toggleChallengeTask = useCallback((challengeId: string, taskId: string, challengeTitle: string) => {
    setState((prev) => {
      const current = prev.challengeProgress[challengeId] ?? [];
      const exists = current.includes(taskId);
      const next = exists ? current.filter((t) => t !== taskId) : [...current, taskId];
      return {
        ...prev,
        challengeProgress: {
          ...prev.challengeProgress,
          [challengeId]: next,
        },
        activities: exists
          ? prev.activities
          : [
              {
                id: `act-${Date.now()}`,
                title: `Progress saved on ${challengeTitle}`,
                category: 'challenge',
                timestamp: new Date().toISOString(),
              },
              ...prev.activities.slice(0, 14),
            ],
      };
    });
  }, []);

  const earnedBadges = useMemo(() => {
    const earned = new Set<string>();
    const passed = (catId: string) => {
      const rec = state.quizScores[catId];
      return Boolean(rec && rec.total > 0 && rec.bestScore / rec.total >= 0.6);
    };
    if (state.completedLessons.length >= 1 || passed('personal-finance') || passed('banking')) {
      earned.add('money-beginner');
    }
    const anyChallengeStarted = Object.values(state.challengeProgress).some((arr) => arr.length > 0);
    if (passed('saving') || anyChallengeStarted || state.goals.some((g) => g.currentSavings >= g.targetAmount && g.targetAmount > 0)) {
      earned.add('smart-saver');
    }
    if (passed('budgeting')) earned.add('budget-master');
    if (passed('investments')) earned.add('investment-explorer');
    if (passed('taxation')) earned.add('tax-champion');
    return Array.from(earned);
  }, [state.completedLessons, state.quizScores, state.challengeProgress, state.goals]);

  const totalQuizAttempts = useMemo(
    () => Object.values(state.quizScores).reduce((sum, q) => sum + q.attempts, 0),
    [state.quizScores]
  );

  const avgQuizPercent = useMemo(() => {
    const entries = Object.values(state.quizScores);
    if (entries.length === 0) return 0;
    const sum = entries.reduce((acc, q) => acc + (q.total > 0 ? (q.bestScore / q.total) * 100 : 0), 0);
    return Math.round(sum / entries.length);
  }, [state.quizScores]);

  const resetAllProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
  }, []);

  return {
    ...state,
    earnedBadges,
    totalQuizAttempts,
    avgQuizPercent,
    totalQuizCategories: QUIZ_CATEGORIES.length,
    signIn,
    signOut,
    toggleLessonComplete,
    recordQuizScore,
    setMonthlyIncome,
    addExpense,
    updateExpense,
    deleteExpense,
    applyBudgetPreset,
    addGoal,
    updateGoal,
    deleteGoal,
    toggleChallengeTask,
    logActivity,
    resetAllProgress,
  };
}
