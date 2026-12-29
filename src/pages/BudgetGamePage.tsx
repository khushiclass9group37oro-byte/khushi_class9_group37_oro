import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Coins,
  Landmark,
  Minus,
  PiggyBank,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { BoxAllocation, BoxKey } from '../types';
import { MONEY_BOX_META } from '../data/exhibitionData';

interface BudgetGamePageProps {
  initialAllocation: BoxAllocation;
  onSaveBudget: (allocation: BoxAllocation, isComplete: boolean) => void;
}

const TOTAL_INCOME = 1000;
const BOX_ORDER: BoxKey[] = ['needs', 'wants', 'savings', 'tax'];
const BOX_ICONS: Record<BoxKey, typeof Wallet> = {
  needs: Wallet,
  wants: ShoppingBag,
  savings: PiggyBank,
  tax: Landmark,
};

export function BudgetGamePage({ initialAllocation, onSaveBudget }: BudgetGamePageProps) {
  const [alloc, setAlloc] = useState<BoxAllocation>(initialAllocation);
  const [dragAmount, setDragAmount] = useState<number | null>(null);
  const [hoverBox, setHoverBox] = useState<BoxKey | null>(null);

  const allocated = alloc.needs + alloc.wants + alloc.savings + alloc.tax;
  const remaining = TOTAL_INCOME - allocated;
  const progressPct = Math.min(100, Math.round((allocated / TOTAL_INCOME) * 100));

  const updateBox = (key: BoxKey, delta: number) => {
    setAlloc((prev) => {
      const currentVal = prev[key];
      const currentAllocated = prev.needs + prev.wants + prev.savings + prev.tax;
      const room = TOTAL_INCOME - currentAllocated;
      const clampedDelta = delta > 0 ? Math.min(delta, room) : Math.max(delta, -currentVal);
      if (clampedDelta === 0) return prev;
      const next = { ...prev, [key]: currentVal + clampedDelta };
      const nextTotal = next.needs + next.wants + next.savings + next.tax;
      onSaveBudget(next, nextTotal === TOTAL_INCOME);
      return next;
    });
  };

  const applyReset = () => {
    const empty = { needs: 0, wants: 0, savings: 0, tax: 0 };
    setAlloc(empty);
    onSaveBudget(empty, false);
  };

  const applySuggested = () => {
    const ideal = { needs: 500, wants: 200, savings: 200, tax: 100 };
    setAlloc(ideal);
    onSaveBudget(ideal, true);
  };

  const handleDrop = (e: React.DragEvent, key: BoxKey) => {
    e.preventDefault();
    setHoverBox(null);
    const val = Number(e.dataTransfer.getData('text/plain')) || dragAmount || 0;
    if (val > 0) updateBox(key, val);
    setDragAmount(null);
  };

  const pieData = useMemo(() => {
    const data = BOX_ORDER.map((k) => ({
      name: MONEY_BOX_META[k].label,
      value: alloc[k],
      color: MONEY_BOX_META[k].chartColor,
    })).filter((d) => d.value > 0);
    if (remaining > 0) {
      data.push({ name: 'Unallocated', value: remaining, color: '#E2E8F0' });
    }
    return data;
  }, [alloc, remaining]);

  const feedback = useMemo(() => {
    if (remaining > 0) {
      return `You still have ₹${remaining} left to place into your four boxes. Drag a coin or tap + to keep going!`;
    }
    const tips: string[] = [];
    if (alloc.needs < 400) {
      tips.push('Your Needs box is a bit low — make sure food, school items, and essentials are covered first.');
    }
    if (alloc.wants > 350) {
      tips.push('Your Wants box is quite big! Try shifting ₹50–₹100 into Savings or Needs for balance.');
    }
    if (alloc.savings === 0) {
      tips.push('Oops, Savings is ₹0! Even setting aside ₹100 helps you build a rainy-day cushion.');
    } else if (alloc.savings >= 200) {
      tips.push('Awesome job filling your Green Savings Box — your future self will cheer!');
    }
    if (alloc.tax === 0) {
      tips.push('Remember the example Blue Tax Box (₹100) shows how communities fund schools and roads.');
    }
    if (alloc.needs >= 400 && alloc.savings >= 150 && alloc.wants <= 300 && alloc.tax >= 50) {
      return 'Fantastic money balance! You covered essential Needs first, saved for tomorrow, enjoyed some Wants, and included the example Tax box.';
    }
    return tips.join(' ');
  }, [alloc, remaining]);

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-[#065F46] mb-1">Interactive Budget Simulator</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B]">
            Manage Your Money Challenge
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            You have a fictional monthly income of <strong className="font-mono text-[#1E293B]">₹1,000</strong>. Drag virtual coins into the four boxes or tap the <strong>+</strong> / <strong>−</strong> buttons!
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={applySuggested}
            className="px-4 py-2 rounded-xl bg-[#DCFCE7] hover:bg-[#bbf7d0] border border-[#34D399] text-[#065F46] text-xs font-bold transition-colors whitespace-nowrap"
          >
            Show Example Split
          </button>
          <button
            type="button"
            onClick={applyReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#1E293B] text-xs font-bold transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to ₹0
          </button>
        </div>
      </div>

      {/* Income Progress & Celebration */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs font-semibold text-slate-500">Monthly Income</p>
              <p className="text-2xl font-extrabold font-mono text-[#1E293B] tabular-nums">₹1,000</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Allocated</p>
              <p className="text-2xl font-extrabold font-mono text-[#065F46] tabular-nums">₹{allocated}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Remaining Balance</p>
              <p
                className={`text-2xl font-extrabold font-mono tabular-nums ${
                  remaining === 0 ? 'text-[#065F46]' : 'text-[#713F12]'
                }`}
              >
                ₹{remaining}
              </p>
            </div>
          </div>

          {/* Draggable Coin / Note Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">Drag money into a box:</span>
            {[50, 100].map((amt) => (
              <div
                key={amt}
                draggable={remaining >= amt}
                onDragStart={(e) => {
                  setDragAmount(amt);
                  e.dataTransfer.setData('text/plain', String(amt));
                }}
                onDragEnd={() => {
                  setDragAmount(null);
                  setHoverBox(null);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border-2 font-mono font-extrabold text-sm select-none shadow-xs transition-transform ${
                  remaining >= amt
                    ? 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12] cursor-grab active:cursor-grabbing hover:scale-105'
                    : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
                title={remaining >= amt ? `Drag ₹${amt} onto any box` : 'No remaining balance'}
              >
                <Coins className="w-4 h-4" />
                ₹{amt}
              </div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-4 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#FACC15] via-[#F472B6] via-[#34D399] to-[#38BDF8]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          />
        </div>

        {remaining === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl bg-[#DCFCE7] border-2 border-[#34D399] p-4 flex items-center gap-3 text-[#065F46]"
          >
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-extrabold text-base">Great job! You have allocated all your money.</p>
              <p className="text-xs sm:text-sm opacity-90 mt-0.5">{feedback}</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Main Split: 4 Boxes + Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 4 Virtual Money Boxes */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {BOX_ORDER.map((key) => {
            const meta = MONEY_BOX_META[key];
            const Icon = BOX_ICONS[key];
            const value = alloc[key];
            const pct = Math.round((value / TOTAL_INCOME) * 100);
            const isOver = hoverBox === key;

            return (
              <motion.div
                key={key}
                layout
                onDragOver={(e) => {
                  e.preventDefault();
                  setHoverBox(key);
                }}
                onDragLeave={() => setHoverBox(null)}
                onDrop={(e) => handleDrop(e, key)}
                className={`rounded-3xl border-2 p-6 shadow-sm transition-all ${meta.bgSoft} ${meta.border} ${
                  isOver ? 'scale-[1.03] ring-4 ring-slate-900/15' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center shadow-xs">
                      <Icon className={`w-5.5 h-5.5 ${meta.ink}`} />
                    </div>
                    <div>
                      <h2 className={`text-xl font-extrabold ${meta.ink}`}>{meta.label}</h2>
                      <p className={`text-[11px] font-bold ${meta.ink} opacity-80`}>
                        Suggested: ₹{meta.suggested} ({meta.suggestedPct})
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-extrabold font-mono tabular-nums ${meta.ink}`}>
                      ₹{value}
                    </p>
                    <p className={`text-xs font-bold font-mono tabular-nums ${meta.ink} opacity-80`}>
                      {pct}%
                    </p>
                  </div>
                </div>

                <p className={`mt-3 text-xs leading-relaxed ${meta.ink} opacity-90`}>
                  {meta.examples}
                </p>

                {/* Box fill indicator */}
                <div className="mt-3 h-2.5 rounded-full bg-white/70 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${meta.bgSolid}`}
                    animate={{ width: `${pct}%` }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                  />
                </div>

                {/* Plus & Minus Controls */}
                <div className="mt-4 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => updateBox(key, -50)}
                    disabled={value < 50}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-white hover:bg-white/90 disabled:opacity-40 text-[#1E293B] text-xs font-bold shadow-xs"
                    aria-label={`Remove ₹50 from ${meta.label}`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                    ₹50
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBox(key, 50)}
                    disabled={remaining < 50}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-white hover:bg-white/90 disabled:opacity-40 text-[#1E293B] text-xs font-bold shadow-xs"
                    aria-label={`Add ₹50 to ${meta.label}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    ₹50
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBox(key, 100)}
                    disabled={remaining < 100}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#1E293B] hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-bold shadow-xs"
                    aria-label={`Add ₹100 to ${meta.label}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    ₹100
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right: Pie Chart + Feedback */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-extrabold text-[#1E293B]">Your Budget Pie Chart</h2>
            <p className="text-xs text-slate-500 mt-0.5">Updates live as you fill each box!</p>
            <div className="h-[250px] mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={92}
                    paddingAngle={2}
                  >
                    {pieData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} stroke="#FFFFFF" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `₹${Number(val ?? 0)}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs mt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center justify-between gap-2 bg-slate-50 rounded-lg px-2.5 py-1.5">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700 truncate">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    {d.name}
                  </span>
                  <span className="font-mono font-bold text-[#1E293B] tabular-nums">₹{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          {remaining > 0 && (
            <div className="rounded-2xl bg-[#FEF9C3] border border-[#FACC15] p-4 flex items-start gap-2.5 text-xs text-[#713F12]">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed font-medium">{feedback}</p>
            </div>
          )}

          <div className="rounded-2xl bg-[#E0F2FE] border border-[#38BDF8] p-4 flex items-start gap-2.5 text-xs text-[#0C4A6E]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Important Note:</strong> The ₹100 (10%) Tax box is a <strong>fictional educational example</strong> to teach how taxes help public services. It is <strong>not</strong> an actual Indian income tax calculation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
