import { motion } from 'framer-motion';
import { CheckCircle2, PiggyBank, Sparkles } from 'lucide-react';
import { SavedGoal } from '../types';
import { PREDEFINED_SAVINGS_GOALS } from '../data/exhibitionData';
import { SafeImage } from '../components/SafeImage';

interface SimpleSavingsPageProps {
  goal: SavedGoal;
  onSaveGoal: (goal: SavedGoal) => void;
}

export function SimpleSavingsPage({ goal, onSaveGoal }: SimpleSavingsPageProps) {
  const target = Math.max(0, goal.targetAmount);
  const monthly = Math.max(0, goal.monthlySavings);
  const monthsNeeded = target > 0 && monthly > 0 ? Math.ceil(target / monthly) : null;
  const oneMonthPct = target > 0 && monthly > 0 ? Math.min(100, Math.round((monthly / target) * 100)) : 0;

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div>
        <p className="text-xs font-bold text-[#065F46] mb-1">Green Box · Savings</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B]">
          Savings Goal Calculator
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">
          Pick a dream goal and see how many months of steady saving it takes to get there — simple math, no tricky formulas!
        </p>
      </div>

      {/* Predefined Quick Goals */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-500 mr-1">Try a goal:</span>
        {PREDEFINED_SAVINGS_GOALS.map((preset) => {
          const active = goal.name === preset.name && goal.targetAmount === preset.targetAmount;
          return (
            <button
              key={preset.name}
              type="button"
              onClick={() => onSaveGoal(preset)}
              className={`px-4 py-2 rounded-2xl border-2 text-xs font-bold transition-all whitespace-nowrap ${
                active
                  ? 'bg-[#DCFCE7] border-[#34D399] text-[#065F46]'
                  : 'bg-white border-slate-200 hover:border-[#34D399] text-[#1E293B]'
              }`}
            >
              {preset.name} (₹{preset.targetAmount.toLocaleString('en-IN')})
            </button>
          );
        })}
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Form & Live Answer */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <label htmlFor="goal-name" className="block text-sm font-bold text-[#1E293B] mb-1.5">
                What are you saving for?
              </label>
              <input
                id="goal-name"
                type="text"
                value={goal.name}
                onChange={(e) => onSaveGoal({ ...goal, name: e.target.value })}
                placeholder="e.g., Buy a laptop"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#34D399] focus:outline-none text-base font-semibold text-[#1E293B]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="goal-target" className="block text-sm font-bold text-[#1E293B] mb-1.5">
                  Target Amount (₹)
                </label>
                <input
                  id="goal-target"
                  type="number"
                  min={100}
                  step={500}
                  value={goal.targetAmount}
                  onChange={(e) =>
                    onSaveGoal({ ...goal, targetAmount: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#34D399] focus:outline-none font-mono text-lg font-bold text-[#1E293B]"
                />
              </div>

              <div>
                <label htmlFor="goal-monthly" className="block text-sm font-bold text-[#1E293B] mb-1.5">
                  Amount Saved per Month (₹)
                </label>
                <input
                  id="goal-monthly"
                  type="number"
                  min={50}
                  step={100}
                  value={goal.monthlySavings}
                  onChange={(e) =>
                    onSaveGoal({ ...goal, monthlySavings: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#34D399] focus:outline-none font-mono text-lg font-bold text-[#065F46]"
                />
              </div>
            </div>
          </div>

          {/* Big Friendly Result */}
          <motion.div
            key={`${monthsNeeded}-${goal.name}`}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-[#DCFCE7] border-2 border-[#34D399] p-6 space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-[#065F46] shrink-0 shadow-xs">
                <PiggyBank className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#065F46]">Your Simple Savings Plan</p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#065F46] mt-0.5">
                  {monthsNeeded !== null
                    ? `You can reach your goal in ${monthsNeeded} ${monthsNeeded === 1 ? 'month' : 'months'}.`
                    : 'Enter a target amount and monthly saving to see your plan!'}
                </h2>
              </div>
            </div>

            {monthsNeeded !== null && (
              <>
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#065F46] mb-1">
                    <span>One month fills your piggy bank by:</span>
                    <span className="font-mono tabular-nums">{oneMonthPct}%</span>
                  </div>
                  <div className="h-3.5 rounded-full bg-white/80 overflow-hidden p-0.5">
                    <motion.div
                      className="h-full rounded-full bg-[#10B981]"
                      animate={{ width: `${oneMonthPct}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>

                <p className="text-xs font-semibold text-[#065F46] flex items-start gap-2">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {monthsNeeded <= 3
                      ? 'So close! Keep saving steadily and you will reach this super soon.'
                      : monthsNeeded <= 12
                        ? 'Awesome goal! Every single month brings you one big step closer.'
                        : 'Big dreams take patience — even saving a little extra each month speeds it up!'}
                  </span>
                </p>

                <p className="text-[11px] font-mono text-[#065F46]/80">
                  Simple math: ₹{target.toLocaleString('en-IN')} ÷ ₹{monthly.toLocaleString('en-IN')} per month = {monthsNeeded} {monthsNeeded === 1 ? 'month' : 'months'}
                </p>
              </>
            )}
          </motion.div>
        </div>

        {/* Cute Piggy Bank Illustration */}
        <div className="lg:col-span-5 bg-[#DCFCE7]/50 border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col justify-between">
          <SafeImage
            src="/src/assets/images/student_piggy_bank_1798551026800.jpg"
            alt="Smiling pink piggy bank next to stacked golden rupee coins, coin jar, and a small sprouting green plant"
            className="w-full h-full object-cover aspect-[4/3]"
            fallbackLabel="Save steadily in your Green Savings Box"
          />
          <div className="p-5 bg-[#F0FDF4] border-t border-emerald-200/70 space-y-2 text-xs text-[#065F46]">
            <p className="font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Easy Saving Rule for Students
            </p>
            <p className="leading-relaxed">
              Whenever you get pocket money or gift money, drop your Green Savings share into your piggy bank or savings jar FIRST — before spending on snacks or games!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
