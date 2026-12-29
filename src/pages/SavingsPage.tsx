import React, { useState } from 'react';
import { CheckCircle2, Plus, Target, Trash2 } from 'lucide-react';
import { SavingsGoal } from '../types';
import { calculateSavingsGoal } from '../utils/finance';
import { formatINR, formatPercent } from '../utils/format';

interface SavingsPageProps {
  goals: SavingsGoal[];
  onAddGoal: (goal: Omit<SavingsGoal, 'id'>) => string;
  onUpdateGoal: (id: string, patch: Partial<Omit<SavingsGoal, 'id'>>) => void;
  onDeleteGoal: (id: string) => void;
}

function defaultTargetDate(months = 8): string {
  const d = new Date();
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split('T')[0];
}

export function SavingsPage({ goals, onAddGoal, onUpdateGoal, onDeleteGoal }: SavingsPageProps) {
  const [selectedId, setSelectedId] = useState<string>(goals[0]?.id || '');
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTarget, setNewTarget] = useState('25000');
  const [newCurrent, setNewCurrent] = useState('5000');
  const [newMonthly, setNewMonthly] = useState('2500');
  const [newDate, setNewDate] = useState(defaultTargetDate(8));
  const [error, setError] = useState('');

  const activeGoal = goals.find((g) => g.id === selectedId) || goals[0] || null;
  const calc = activeGoal
    ? calculateSavingsGoal(
        activeGoal.targetAmount,
        activeGoal.currentSavings,
        activeGoal.monthlyContribution,
        activeGoal.targetDate
      )
    : null;

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number(newTarget);
    const current = Number(newCurrent);
    const monthly = Number(newMonthly);
    if (!newName.trim()) {
      setError('Please name your savings goal.');
      return;
    }
    if (!Number.isFinite(target) || target <= 0) {
      setError('Target amount must be greater than ₹0.');
      return;
    }
    if (!Number.isFinite(current) || current < 0 || !Number.isFinite(monthly) || monthly < 0) {
      setError('Amounts must be non-negative numbers.');
      return;
    }
    setError('');
    const id = onAddGoal({
      name: newName.trim(),
      targetAmount: target,
      currentSavings: current,
      monthlyContribution: monthly,
      targetDate: newDate,
    });
    setSelectedId(id);
    setShowNewForm(false);
    setNewName('');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] mb-1">Savings Planner</p>
          <h1 className="text-3xl font-bold text-[#142B4A]">Savings Goal Calculator</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Turn big wishes — like a laptop, course, or emergency buffer — into clear monthly milestones.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewForm((s) => !s)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          New Savings Goal
        </button>
      </div>

      {/* Add Goal Form */}
      {showNewForm && (
        <form
          onSubmit={handleCreateGoal}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-[#142B4A]">Create a New Goal</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Goal Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Higher Studies Trip"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Target Amount (₹)</label>
              <input
                type="number"
                min={100}
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Current Savings (₹)</label>
              <input
                type="number"
                min={0}
                value={newCurrent}
                onChange={(e) => setNewCurrent(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Monthly Saving (₹)</label>
              <input
                type="number"
                min={0}
                value={newMonthly}
                onChange={(e) => setNewMonthly(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Target Date</label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold bg-[#10B981] hover:bg-[#059669] text-white rounded-lg"
            >
              Save Goal
            </button>
          </div>
        </form>
      )}

      {/* Main Split */}
      {goals.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Target className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-[#142B4A]">No savings goals yet</h2>
          <p className="text-sm text-slate-600 mt-1">Create your first goal to track monthly progress.</p>
          <button
            type="button"
            onClick={() => setShowNewForm(true)}
            className="mt-4 px-5 py-2.5 bg-[#142B4A] text-white text-sm font-semibold rounded-xl"
          >
            Add First Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Goals List */}
          <div className="lg:col-span-4 space-y-3">
            {goals.map((g) => {
              const res = calculateSavingsGoal(
                g.targetAmount,
                g.currentSavings,
                g.monthlyContribution,
                g.targetDate
              );
              const active = activeGoal?.id === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedId(g.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all ${
                    active
                      ? 'bg-[#142B4A] text-white border-[#142B4A]'
                      : 'bg-white text-[#1E293B] border-slate-200 hover:border-[#10B981]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold">{g.name}</h3>
                    <span className={`text-xs font-mono tabular-nums ${active ? 'text-[#38BDF8]' : 'text-[#059669] font-semibold'}`}>
                      {formatPercent(res.progressPercent, 0)}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 font-mono tabular-nums ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {formatINR(g.currentSavings)} of {formatINR(g.targetAmount)}
                  </p>
                  <div className={`mt-3 h-2 rounded-full overflow-hidden ${active ? 'bg-white/20' : 'bg-slate-100'}`}>
                    <div
                      className="h-full bg-[#10B981] transition-all"
                      style={{ width: `${res.progressPercent}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Goal Editor & Results */}
          {activeGoal && calc && (
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-[#059669] mb-1">Active Savings Goal</p>
                  <h2 className="text-2xl font-bold text-[#142B4A]">{activeGoal.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteGoal(activeGoal.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Goal
                </button>
              </div>

              {/* Editable Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Goal Name</label>
                  <input
                    type="text"
                    value={activeGoal.name}
                    onChange={(e) => onUpdateGoal(activeGoal.id, { name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Target Completion Date</label>
                  <input
                    type="date"
                    value={activeGoal.targetDate}
                    onChange={(e) => onUpdateGoal(activeGoal.id, { targetDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Target Amount (₹)</label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={activeGoal.targetAmount}
                    onChange={(e) => onUpdateGoal(activeGoal.id, { targetAmount: Math.max(0, Number(e.target.value) || 0) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono font-semibold text-[#142B4A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Current Savings (₹)</label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={activeGoal.currentSavings}
                    onChange={(e) => onUpdateGoal(activeGoal.id, { currentSavings: Math.max(0, Number(e.target.value) || 0) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono font-semibold text-[#059669]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-slate-600">Monthly Contribution (₹)</label>
                    <span className="font-mono text-sm font-bold text-[#142B4A] tabular-nums">
                      {formatINR(activeGoal.monthlyContribution)} / month
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(20000, activeGoal.targetAmount)}
                    step={250}
                    value={activeGoal.monthlyContribution}
                    onChange={(e) => onUpdateGoal(activeGoal.id, { monthlyContribution: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#142B4A]">Goal Completion</span>
                  <span className="font-mono font-bold text-[#059669] tabular-nums">
                    {formatPercent(calc.progressPercent)}
                  </span>
                </div>
                <div className="h-3.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-[#10B981] transition-all duration-300 rounded-full"
                    style={{ width: `${calc.progressPercent}%` }}
                  />
                </div>
                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  {calc.isAchieved
                    ? 'Congratulations! You have reached this savings target.'
                    : calc.progressPercent >= 50
                      ? 'Over halfway there! Keep contributing steadily to cross the finish line.'
                      : 'Strong start! Every monthly deposit brings this goal closer.'}
                </p>
              </div>

              {/* Calculated Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Remaining Amount</p>
                  <p className="text-xl font-bold font-mono text-[#142B4A] tabular-nums mt-1">
                    {formatINR(calc.remainingAmount)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Estimated Time</p>
                  <p className="text-xl font-bold font-mono text-[#0284C7] tabular-nums mt-1">
                    {calc.isAchieved
                      ? 'Done!'
                      : calc.monthsEstimated !== null
                        ? `${calc.monthsEstimated} mo`
                        : 'Set monthly ₹'}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Needed for Target Date</p>
                  <p className="text-xl font-bold font-mono text-[#059669] tabular-nums mt-1">
                    {formatINR(calc.monthlyRequiredForDate)}/mo
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {calc.monthsUntilTargetDate} months left
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
