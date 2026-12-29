import {
  ArrowRight,
  Award,
  BookOpen,
  Flame,
  PiggyBank,
  RotateCcw,
  Trophy,
  UserPlus,
  Wallet,
} from 'lucide-react';
import {
  ActivityEntry,
  BudgetExpense,
  PageId,
  SavingsGoal,
  UserProfile,
} from '../types';
import { BADGES, MONEY_CHALLENGES, QUIZ_CATEGORIES } from '../data/quizChallengeData';
import { LEARNING_MODULES } from '../data/learningData';
import { formatINR, formatPercent, formatRelativeDate } from '../utils/format';

interface DashboardPageProps {
  profile: UserProfile | null;
  completedLessons: string[];
  quizScores: Record<string, { bestScore: number; total: number; attempts: number }>;
  monthlyIncome: number;
  expenses: BudgetExpense[];
  goals: SavingsGoal[];
  earnedBadges: string[];
  challengeProgress: Record<string, string[]>;
  activities: ActivityEntry[];
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onNavigate: (page: PageId) => void;
  onResetAll: () => void;
}

export function DashboardPage({
  profile,
  completedLessons,
  quizScores,
  monthlyIncome,
  expenses,
  goals,
  earnedBadges,
  challengeProgress,
  activities,
  onOpenAuth,
  onNavigate,
  onResetAll,
}: DashboardPageProps) {
  const totalLessons = LEARNING_MODULES.reduce((sum, m) => sum + m.lessons.length, 0);
  const learnPct = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = monthlyIncome - totalExpenses;
  const savingsRate = monthlyIncome > 0 ? (balance / monthlyIncome) * 100 : 0;
  const quizzesDone = Object.keys(quizScores).length;
  const activeChallengesCount = MONEY_CHALLENGES.filter(
    (c) => (challengeProgress[c.id]?.length || 0) > 0
  ).length;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-[#142B4A] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#38BDF8] mb-1">
            {profile ? profile.role : 'Personal Progress Tracker'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {profile ? `Welcome back, ${profile.name}!` : 'Your MoneyWise Dashboard'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-300 max-w-xl">
            {profile
              ? 'Everything you learn, plan, and complete is automatically saved locally in your browser.'
              : 'Track lessons, quizzes, budget balance, savings goals, and badges — create a local profile anytime.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          {!profile && (
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              Create Profile
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
          >
            Continue Learning
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
            <span>Lessons Completed</span>
            <BookOpen className="w-4 h-4 text-[#0284C7]" />
          </div>
          <p className="text-2xl font-bold font-mono text-[#142B4A] tabular-nums">
            {completedLessons.length}/{totalLessons}
          </p>
          <p className="text-xs text-[#059669] mt-0.5">{learnPct}% complete</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
            <span>Quizzes Attempted</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-[#142B4A] tabular-nums">
            {quizzesDone}/{QUIZ_CATEGORIES.length}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">{earnedBadges.length} badges earned</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
            <span>Monthly Savings</span>
            <Wallet className="w-4 h-4 text-[#10B981]" />
          </div>
          <p className={`text-2xl font-bold font-mono tabular-nums ${balance >= 0 ? 'text-[#059669]' : 'text-red-600'}`}>
            {formatINR(balance)}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">{formatPercent(savingsRate)} of income</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
            <span>Active Challenges</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-[#142B4A] tabular-nums">
            {activeChallengesCount}/{MONEY_CHALLENGES.length}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">{goals.length} savings goals tracked</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Savings Goals Overview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
                <PiggyBank className="w-4.5 h-4.5 text-[#10B981]" />
                Savings Goals
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('savings')}
                className="text-xs font-semibold text-[#0284C7] hover:underline"
              >
                Manage Goals
              </button>
            </div>
            {goals.length === 0 ? (
              <p className="text-sm text-slate-500">No savings goals added yet.</p>
            ) : (
              <div className="space-y-4">
                {goals.map((g) => {
                  const pct = g.targetAmount > 0 ? Math.min(100, (g.currentSavings / g.targetAmount) * 100) : 0;
                  return (
                    <div key={g.id}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-[#1E293B]">{g.name}</span>
                        <span className="font-mono text-xs text-slate-600 tabular-nums">
                          {formatINR(g.currentSavings)} / {formatINR(g.targetAmount)} ({Math.round(pct)}%)
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-[#10B981]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quiz Scores */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#142B4A]">Quiz Performance</h2>
              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="text-xs font-semibold text-[#0284C7] hover:underline"
              >
                Take a Quiz
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {QUIZ_CATEGORIES.map((cat) => {
                const rec = quizScores[cat.id];
                return (
                  <div key={cat.id} className="py-2.5 flex items-center justify-between text-sm">
                    <span className="text-[#1E293B] font-medium">{cat.title}</span>
                    {rec ? (
                      <span className="font-mono text-xs font-semibold text-[#059669] tabular-nums">
                        {rec.bestScore}/{rec.total} best · {rec.attempts} {rec.attempts === 1 ? 'try' : 'tries'}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Pending</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Earned Badges */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-base font-bold text-[#142B4A] mb-4 flex items-center gap-2">
              <Award className="w-4.5 h-4.5 text-amber-500" />
              Earned Badges
            </h2>
            <div className="space-y-2.5">
              {BADGES.map((b) => {
                const unlocked = earnedBadges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`flex items-center justify-between p-3 rounded-xl border text-sm ${
                      unlocked ? 'bg-emerald-50/60 border-emerald-200' : 'bg-[#F8FAFC] border-slate-200/70'
                    }`}
                  >
                    <span className={`font-medium ${unlocked ? 'text-[#142B4A]' : 'text-slate-400'}`}>
                      {b.title}
                    </span>
                    <span className={`text-xs font-semibold ${unlocked ? 'text-[#059669]' : 'text-slate-400'}`}>
                      {unlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-base font-bold text-[#142B4A] mb-4">Recent Activity</h2>
            {activities.length === 0 ? (
              <p className="text-xs text-slate-500">Your recent actions will appear here.</p>
            ) : (
              <ul className="space-y-3">
                {activities.slice(0, 6).map((act) => (
                  <li key={act.id} className="flex items-baseline justify-between gap-3 text-xs">
                    <span className="text-slate-700 leading-snug">{act.title}</span>
                    <span className="text-slate-400 shrink-0">{formatRelativeDate(act.timestamp)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Data Controls */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#142B4A]">Local Progress Data</p>
              <p className="text-[11px] text-slate-500">Stored only inside this browser.</p>
            </div>
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-xs font-medium text-slate-600 transition-colors shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
