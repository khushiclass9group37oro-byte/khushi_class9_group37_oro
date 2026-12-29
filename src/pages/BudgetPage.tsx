import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BudgetExpense, ExpenseBucket } from '../types';
import { formatINR, formatPercent } from '../utils/format';

interface BudgetPageProps {
  monthlyIncome: number;
  expenses: BudgetExpense[];
  onSetIncome: (income: number) => void;
  onAddExpense: (expense: Omit<BudgetExpense, 'id'>) => void;
  onUpdateExpense: (id: string, patch: Partial<Omit<BudgetExpense, 'id'>>) => void;
  onDeleteExpense: (id: string) => void;
  onApplyPreset: (income: number, expenses: Omit<BudgetExpense, 'id'>[], label: string) => void;
}

const CHART_COLORS = ['#142B4A', '#10B981', '#38BDF8', '#F59E0B', '#6366F1', '#0EA5E9', '#EC4899', '#64748B'];

const PRESETS: { label: string; income: number; items: Omit<BudgetExpense, 'id'>[] }[] = [
  {
    label: 'Pocket Money (₹1,000)',
    income: 1000,
    items: [
      { name: 'School Bus / Auto', amount: 250, bucket: 'Needs' },
      { name: 'Books & Stationery', amount: 250, bucket: 'Needs' },
      { name: 'Snacks & Treats', amount: 200, bucket: 'Wants' },
      { name: 'Fun & Games', amount: 100, bucket: 'Wants' },
    ],
  },
  {
    label: 'Student (₹10,000)',
    income: 10000,
    items: [
      { name: 'Food & Canteen', amount: 2800, bucket: 'Needs' },
      { name: 'Transportation', amount: 1200, bucket: 'Needs' },
      { name: 'Education & Books', amount: 1000, bucket: 'Needs' },
      { name: 'Entertainment', amount: 1500, bucket: 'Wants' },
      { name: 'Shopping', amount: 1000, bucket: 'Wants' },
      { name: 'Other Expenses', amount: 500, bucket: 'Wants' },
    ],
  },
  {
    label: 'First Job (₹20,000)',
    income: 20000,
    items: [
      { name: 'Rent & Accommodation', amount: 5500, bucket: 'Needs' },
      { name: 'Food & Groceries', amount: 3200, bucket: 'Needs' },
      { name: 'Transportation', amount: 1200, bucket: 'Needs' },
      { name: 'Education & Books', amount: 800, bucket: 'Needs' },
      { name: 'Entertainment', amount: 1500, bucket: 'Wants' },
      { name: 'Shopping', amount: 1800, bucket: 'Wants' },
      { name: 'Other Expenses', amount: 1000, bucket: 'Wants' },
    ],
  },
  {
    label: 'Young Pro (₹45,000)',
    income: 45000,
    items: [
      { name: 'Rent & Accommodation', amount: 12500, bucket: 'Needs' },
      { name: 'Food & Groceries', amount: 6500, bucket: 'Needs' },
      { name: 'Transportation', amount: 2500, bucket: 'Needs' },
      { name: 'Education & Upskilling', amount: 1500, bucket: 'Needs' },
      { name: 'Entertainment', amount: 4000, bucket: 'Wants' },
      { name: 'Shopping', amount: 4500, bucket: 'Wants' },
      { name: 'Other Expenses', amount: 2500, bucket: 'Wants' },
    ],
  },
];

export function BudgetPage({
  monthlyIncome,
  expenses,
  onSetIncome,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
  onApplyPreset,
}: BudgetPageProps) {
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newBucket, setNewBucket] = useState<ExpenseBucket>('Needs');
  const [formError, setFormError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editBucket, setEditBucket] = useState<ExpenseBucket>('Needs');

  const totals = useMemo(() => {
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const needsTotal = expenses.filter((e) => e.bucket === 'Needs').reduce((s, e) => s + e.amount, 0);
    const wantsTotal = expenses.filter((e) => e.bucket === 'Wants').reduce((s, e) => s + e.amount, 0);
    const remaining = monthlyIncome - totalExpenses;
    const savingsRate = monthlyIncome > 0 ? (remaining / monthlyIncome) * 100 : 0;
    const needsPct = monthlyIncome > 0 ? (needsTotal / monthlyIncome) * 100 : 0;
    const wantsPct = monthlyIncome > 0 ? (wantsTotal / monthlyIncome) * 100 : 0;
    return { totalExpenses, needsTotal, wantsTotal, remaining, savingsRate, needsPct, wantsPct };
  }, [expenses, monthlyIncome]);

  const pieData = useMemo(
    () => expenses.filter((e) => e.amount > 0).map((e) => ({ name: e.name, value: e.amount })),
    [expenses]
  );

  const barData = useMemo(
    () => [
      { label: 'Income', amount: monthlyIncome, fill: '#142B4A' },
      { label: 'Expenses', amount: totals.totalExpenses, fill: '#F59E0B' },
      { label: 'Savings', amount: Math.max(0, totals.remaining), fill: '#10B981' },
    ],
    [monthlyIncome, totals]
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(newAmount);
    if (!newName.trim()) {
      setFormError('Enter a category name.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed < 0) {
      setFormError('Enter a valid expense amount.');
      return;
    }
    setFormError('');
    onAddExpense({ name: newName.trim(), amount: parsed, bucket: newBucket });
    setNewName('');
    setNewAmount('');
  };

  const startEdit = (exp: BudgetExpense) => {
    setEditingId(exp.id);
    setEditName(exp.name);
    setEditAmount(String(exp.amount));
    setEditBucket(exp.bucket);
  };

  const saveEdit = (id: string) => {
    const parsed = Number(editAmount);
    if (!editName.trim() || !Number.isFinite(parsed) || parsed < 0) return;
    onUpdateExpense(id, { name: editName.trim(), amount: parsed, bucket: editBucket });
    setEditingId(null);
  };

  const targetNeeds = monthlyIncome * 0.5;
  const targetWants = monthlyIncome * 0.3;
  const targetSavings = monthlyIncome * 0.2;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] mb-1">Interactive Planner</p>
          <h1 className="text-3xl font-bold text-[#142B4A]">Monthly Budget Planner</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Enter your monthly income and expenses in ₹ to see live charts and 50/30/20 rule guidance.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => onApplyPreset(p.income, p.items, p.label)}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 hover:border-[#38BDF8] rounded-lg text-[#142B4A] transition-colors whitespace-nowrap"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Total Income</p>
          <p className="text-2xl font-bold text-[#142B4A] font-mono tabular-nums mt-1">
            {formatINR(monthlyIncome)}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Total Expenses</p>
          <p className="text-2xl font-bold text-amber-600 font-mono tabular-nums mt-1">
            {formatINR(totals.totalExpenses)}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Remaining Balance</p>
          <p
            className={`text-2xl font-bold font-mono tabular-nums mt-1 ${
              totals.remaining >= 0 ? 'text-[#059669]' : 'text-red-600'
            }`}
          >
            {formatINR(totals.remaining)}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Savings Percentage</p>
          <p
            className={`text-2xl font-bold font-mono tabular-nums mt-1 ${
              totals.savingsRate >= 20
                ? 'text-[#059669]'
                : totals.savingsRate >= 0
                  ? 'text-[#0284C7]'
                  : 'text-red-600'
            }`}
          >
            {formatPercent(totals.savingsRate)}
          </p>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Income & Expense Editor */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <label htmlFor="budget-income" className="block text-sm font-bold text-[#142B4A] mb-2">
              Monthly Income (in-hand ₹)
            </label>
            <div className="flex items-center gap-3">
              <input
                id="budget-income"
                type="number"
                min={0}
                step={500}
                value={monthlyIncome}
                onChange={(e) => onSetIncome(Number(e.target.value) || 0)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 font-mono text-base font-semibold text-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
              />
              <button
                type="button"
                onClick={() => onApplyPreset(PRESETS[1].income, PRESETS[1].items, PRESETS[1].label)}
                className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600"
                title="Reset to ₹20,000 example"
                aria-label="Reset to ₹20,000 example"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
            <input
              type="range"
              min={2000}
              max={150000}
              step={1000}
              value={Math.min(150000, monthlyIncome)}
              onChange={(e) => onSetIncome(Number(e.target.value))}
              className="w-full mt-3"
              aria-label="Adjust monthly income slider"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-base font-bold text-[#142B4A]">Expense Breakdown</h2>
            <p className="text-xs text-slate-600 mt-1 mb-4">
              <strong>Needs</strong> = must-haves (food, bus pass, books). <strong>Wants</strong> = fun extras (snacks, movies, shopping).
            </p>
            <div className="space-y-3">
              {expenses.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                >
                  {editingId === exp.id ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm"
                          aria-label="Edit category name"
                        />
                        <input
                          type="number"
                          min={0}
                          value={editAmount}
                          onChange={(e) => setEditAmount(e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-mono"
                          aria-label="Edit category amount"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <select
                          value={editBucket}
                          onChange={(e) => setEditBucket(e.target.value as ExpenseBucket)}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
                          aria-label="Edit category type"
                        >
                          <option value="Needs">Needs (50%)</option>
                          <option value="Wants">Wants (30%)</option>
                        </select>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200 rounded-lg"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEdit(exp.id)}
                            className="px-3 py-1.5 text-xs font-semibold bg-[#10B981] text-white rounded-lg"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#1E293B] truncate">{exp.name}</p>
                          <p className="text-[11px] text-slate-500">{exp.bucket}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <input
                          type="number"
                          min={0}
                          value={exp.amount}
                          onChange={(e) =>
                            onUpdateExpense(exp.id, { amount: Math.max(0, Number(e.target.value) || 0) })
                          }
                          className="w-24 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-right font-mono text-sm text-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                          aria-label={`${exp.name} amount`}
                        />
                        <button
                          type="button"
                          onClick={() => startEdit(exp)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#142B4A] hover:bg-slate-200/70"
                          aria-label={`Edit ${exp.name}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteExpense(exp.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                          aria-label={`Delete ${exp.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Add Expense Category */}
            <form onSubmit={handleAdd} className="mt-5 pt-5 border-t border-slate-100 space-y-3">
              <h3 className="text-sm font-semibold text-[#142B4A]">Add Expense Category</h3>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., Gym Membership"
                  className="sm:col-span-5 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
                <input
                  type="number"
                  min={0}
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="₹ Amount"
                  className="sm:col-span-3 px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
                <select
                  value={newBucket}
                  onChange={(e) => setNewBucket(e.target.value as ExpenseBucket)}
                  className="sm:col-span-2 px-2 py-2 rounded-lg border border-slate-300 text-xs bg-white font-medium"
                >
                  <option value="Needs">Needs</option>
                  <option value="Wants">Wants</option>
                </select>
                <button
                  type="submit"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-[#142B4A] hover:bg-[#1f3d66] text-white text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
              {formError && <p className="text-xs text-red-600 font-medium">{formError}</p>}
            </form>
          </div>
        </div>

        {/* Right: Charts + 50/30/20 Guidance */}
        <div className="lg:col-span-6 space-y-6">
          {/* Pie Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-base font-bold text-[#142B4A] mb-1">Expense Distribution</h2>
            <p className="text-xs text-slate-500 mb-4">Share of each expense category in your monthly plan.</p>
            <div className="h-[260px]">
              {pieData.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-slate-500">
                  Add an expense above to view distribution.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={95}
                      paddingAngle={2}
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {pieData.map((entry, idx) => (
                <div key={entry.name} className="flex items-center justify-between gap-2 truncate">
                  <span className="flex items-center gap-1.5 truncate text-slate-600">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                    />
                    <span className="truncate">{entry.name}</span>
                  </span>
                  <span className="font-mono font-medium text-[#142B4A] tabular-nums shrink-0">
                    {formatINR(entry.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-base font-bold text-[#142B4A] mb-1">Income vs Expenses</h2>
            <p className="text-xs text-slate-500 mb-4">Quick visual check of your monthly cash flow surplus.</p>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                  />
                  <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                  <Bar dataKey="amount" radius={[8, 8, 0, 0]} maxBarSize={64}>
                    {barData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 50/30/20 Recommendation */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#142B4A]">50/30/20 Rule Check</h2>
              {totals.remaining >= 0 && totals.savingsRate >= 20 ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                  <CheckCircle2 className="w-4 h-4" />
                  On Track
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                  <AlertCircle className="w-4 h-4" />
                  Review Balance
                </span>
              )}
            </div>

            {[
              {
                label: 'Needs (Target 50%)',
                actual: totals.needsTotal,
                pct: totals.needsPct,
                target: targetNeeds,
                color: '#142B4A',
              },
              {
                label: 'Wants (Target 30%)',
                actual: totals.wantsTotal,
                pct: totals.wantsPct,
                target: targetWants,
                color: '#38BDF8',
              },
              {
                label: 'Savings (Target 20%)',
                actual: Math.max(0, totals.remaining),
                pct: Math.max(0, totals.savingsRate),
                target: targetSavings,
                color: '#10B981',
              },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex items-baseline justify-between text-xs mb-1">
                  <span className="font-semibold text-[#1E293B]">{row.label}</span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    {formatINR(row.actual)} ({formatPercent(row.pct)}) · Goal {formatINR(row.target)}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, row.pct)}%`,
                      backgroundColor: row.color,
                    }}
                  />
                </div>
              </div>
            ))}

            <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
              {totals.remaining < 0
                ? `Your expenses exceed income by ${formatINR(Math.abs(totals.remaining))}. Try trimming one variable Want category to bring your budget back into surplus.`
                : totals.savingsRate >= 20
                  ? `Great work! You are saving ${formatPercent(totals.savingsRate)} of your income — meeting or beating the 20% guideline.`
                  : `You are saving ${formatPercent(totals.savingsRate)} right now. Saving ${formatINR(Math.max(0, targetSavings - totals.remaining))} more per month will hit the classic 20% benchmark.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
