import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Landmark,
  PiggyBank,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Trophy,
  Wallet,
} from 'lucide-react';
import { BoxKey, LearnSubTab, NavTab } from '../types';
import { MONEY_BOX_META } from '../data/exhibitionData';
import { ExhibitionProgress } from '../hooks/useExhibitionStore';
import { MoneyJourneyFlow } from '../components/MoneyJourneyFlow';
import { SafeImage } from '../components/SafeImage';

interface SmartHomePageProps {
  onNavigate: (tab: NavTab) => void;
  onOpenLearnSection: (sub: LearnSubTab, box?: BoxKey) => void;
  progress: ExhibitionProgress;
  overallPercent: number;
  earnedBadges: { id: string; title: string; colorClass: string }[];
  onResetProgress: () => void;
}

const BOX_CARDS: { key: BoxKey; icon: typeof Wallet; actionLabel: string }[] = [
  { key: 'needs', icon: Wallet, actionLabel: 'Explore Needs' },
  { key: 'wants', icon: ShoppingBag, actionLabel: 'Explore Wants' },
  { key: 'savings', icon: PiggyBank, actionLabel: 'Explore Savings' },
  { key: 'tax', icon: Landmark, actionLabel: 'Explore Tax' },
];

export function SmartHomePage({
  onNavigate,
  onOpenLearnSection,
  progress,
  overallPercent,
  earnedBadges,
  onResetProgress,
}: SmartHomePageProps) {
  const goBox = (key: BoxKey) => {
    if (key === 'savings') {
      onNavigate('savings');
    } else if (key === 'tax') {
      onNavigate('tax');
    } else {
      onOpenLearnSection('boxes', key);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Hero Section */}
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center"
          >
            <p className="text-xs font-bold text-[#0C4A6E] tracking-wide mb-2">
              Smart Money Choices · Interactive Exhibition Model (₹)
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#1E293B] leading-[1.12] tracking-tight">
              Personal Finance and Tax Basics for Youth
            </h1>
            <p className="mt-4 text-base sm:text-lg font-semibold text-slate-600">
              Earn. Manage. Save. Spend Wisely. Understand Tax.
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              Explore four colourful money boxes — <strong className="text-[#713F12]">Needs</strong>,{' '}
              <strong className="text-[#831843]">Wants</strong>,{' '}
              <strong className="text-[#065F46]">Savings</strong>, and{' '}
              <strong className="text-[#0C4A6E]">Tax</strong> — through fun games, drag-and-drop budgets, savings goals, and quizzes!
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onOpenLearnSection('boxes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1E293B] hover:bg-slate-800 text-white font-bold text-sm shadow-sm transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Start Learning
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('budget');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FACC15] hover:bg-[#eab308] text-[#713F12] font-extrabold text-sm shadow-sm transition-colors"
              >
                <Gamepad2 className="w-4 h-4" />
                Play Budget Game
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-6 bg-[#FFFDF7] border-t lg:border-t-0 lg:border-l border-slate-200/80 flex items-center">
            <SafeImage
              src="/src/assets/images/exhibition_hero_boxes_1798551026865.jpg"
              alt="Smiling student holding a golden rupee coin in front of four colourful money-saving boxes in yellow, pink, green, and blue with a piggy bank, shopping cart, and school building"
              className="w-full h-full object-cover aspect-[4/3]"
              fallbackLabel="Four Colourful Money Boxes"
            />
          </div>
        </div>
      </section>

      {/* Four Colourful Money Boxes */}
      <section>
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p className="text-xs font-bold text-[#831843] mb-1">The Four Money Boxes</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
            Where Should Every ₹1,000 Go?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Click any colourful box below to see how it helps you make smart money choices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BOX_CARDS.map((card, i) => {
            const meta = MONEY_BOX_META[card.key];
            const Icon = card.icon;
            return (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.35 }}
                whileHover={{ y: -5 }}
                className={`rounded-3xl border-2 p-6 shadow-sm flex flex-col justify-between ${meta.bgSoft} ${meta.border}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/85 flex items-center justify-center shadow-xs">
                      <Icon className={`w-6 h-6 ${meta.ink}`} />
                    </div>
                    <span className={`font-mono text-sm font-bold tabular-nums ${meta.ink}`}>
                      {meta.suggestedPct} · ₹{meta.suggested}
                    </span>
                  </div>
                  <h3 className={`text-2xl font-extrabold ${meta.ink}`}>{meta.label}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${meta.ink} opacity-90`}>
                    {meta.shortDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => goBox(card.key)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white hover:bg-white/90 text-[#1E293B] font-bold text-sm shadow-xs transition-colors"
                >
                  {card.actionLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Quick Fun Activities Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          type="button"
          onClick={() => {
            onOpenLearnSection('sorter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-left rounded-3xl bg-[#FCE7F3] border-2 border-[#F472B6] p-6 hover:shadow-md transition-all"
        >
          <p className="text-xs font-bold text-[#831843]">Sorting Game</p>
          <h3 className="text-xl font-extrabold text-[#831843] mt-1">Needs vs Wants Game</h3>
          <p className="text-sm text-[#831843]/85 mt-1.5">
            Sort 10 everyday items like pizza, books, rice, and movie tickets!
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#831843]">
            Play Now <ArrowRight className="w-4 h-4" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenLearnSection('scenarios');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-left rounded-3xl bg-[#FEF9C3] border-2 border-[#FACC15] p-6 hover:shadow-md transition-all"
        >
          <p className="text-xs font-bold text-[#713F12]">Story Decisions</p>
          <h3 className="text-xl font-extrabold text-[#713F12] mt-1">Real-Life Money Challenge</h3>
          <p className="text-sm text-[#713F12]/85 mt-1.5">
            Decide between school books &amp; movies, birthday cash, and canteen snacks!
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#713F12]">
            Try Stories <ArrowRight className="w-4 h-4" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            onNavigate('quiz');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-left rounded-3xl bg-[#E0F2FE] border-2 border-[#38BDF8] p-6 hover:shadow-md transition-all"
        >
          <p className="text-xs font-bold text-[#0C4A6E]">10 Questions</p>
          <h3 className="text-xl font-extrabold text-[#0C4A6E] mt-1">Financial Literacy Quiz</h3>
          <p className="text-sm text-[#0C4A6E]/85 mt-1.5">
            Earn Money Explorer, Smart Saver, or Money Master badges!
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#0C4A6E]">
            Start Quiz <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </section>

      {/* Animated Money Journey Flow */}
      <MoneyJourneyFlow />

      {/* Student Progress Dashboard (No Login Required) */}
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#065F46] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#34D399]" />
              Saved Automatically in Your Browser (No Login Needed)
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E293B] mt-1">
              Your Learning Dashboard
            </h2>
          </div>
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Progress
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div>
          <div className="flex justify-between text-sm font-bold mb-1.5">
            <span className="text-[#1E293B]">Overall Learning Progress</span>
            <span className="font-mono text-[#065F46] tabular-nums">{overallPercent}%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#FACC15] via-[#F472B6] via-[#34D399] to-[#38BDF8]"
              initial={{ width: 0 }}
              animate={{ width: `${overallPercent}%` }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#FEF9C3] border border-[#FACC15] p-4">
            <p className="text-xs font-bold text-[#713F12]">Lessons Completed</p>
            <p className="text-2xl font-extrabold font-mono text-[#713F12] tabular-nums mt-1">
              {progress.completedLessons.length} / 4
            </p>
            <p className="text-xs text-[#713F12]/80 mt-0.5">Four Money Boxes</p>
          </div>
          <div className="rounded-2xl bg-[#DCFCE7] border border-[#34D399] p-4">
            <p className="text-xs font-bold text-[#065F46]">Budget Game</p>
            <p className="text-lg font-extrabold text-[#065F46] mt-1 flex items-center gap-1.5">
              {progress.budgetCompleted ? (
                <>
                  <CheckCircle2 className="w-5 h-5" /> Completed
                </>
              ) : (
                'Not played yet'
              )}
            </p>
            <p className="text-xs text-[#065F46]/80 mt-0.5">₹1,000 Box Challenge</p>
          </div>
          <div className="rounded-2xl bg-[#E0F2FE] border border-[#38BDF8] p-4">
            <p className="text-xs font-bold text-[#0C4A6E]">Quiz Best Score</p>
            <p className="text-2xl font-extrabold font-mono text-[#0C4A6E] tabular-nums mt-1 flex items-center gap-1.5">
              <Trophy className="w-5 h-5" />
              {progress.quizBestScore !== null ? `${progress.quizBestScore} / 10` : '—'}
            </p>
            <p className="text-xs text-[#0C4A6E]/80 mt-0.5">
              {progress.sorterBestScore !== null ? `Sorter best: ${progress.sorterBestScore}/10` : 'Play quiz to earn badge'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FCE7F3] border border-[#F472B6] p-4">
            <p className="text-xs font-bold text-[#831843]">Active Savings Goal</p>
            <p className="text-base font-extrabold text-[#831843] mt-1 truncate">
              {progress.savingsGoal.name}
            </p>
            <p className="text-xs text-[#831843]/80 font-mono tabular-nums mt-0.5">
              ₹{progress.savingsGoal.targetAmount.toLocaleString('en-IN')} goal
            </p>
          </div>
        </div>

        {/* Earned Badges */}
        <div className="pt-2 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-600 mb-2.5 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#F59E0B]" />
            Achievement Badges ({earnedBadges.length})
          </p>
          {earnedBadges.length === 0 ? (
            <p className="text-xs text-slate-500">
              Complete a lesson, finish the Budget Game, sort Needs vs Wants, or take the Quiz to unlock your first badge!
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {earnedBadges.map((b) => (
                <span
                  key={b.id}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold ${b.colorClass}`}
                >
                  <Award className="w-3.5 h-3.5" />
                  {b.title}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
