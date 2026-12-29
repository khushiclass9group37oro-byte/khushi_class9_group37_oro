import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { LearnerRole } from '../types';

interface AuthModalProps {
  mode: 'login' | 'signup';
  onClose: () => void;
  onSubmit: (name: string, email: string, role: LearnerRole) => void;
}

const ROLES: LearnerRole[] = [
  'School Student (15–18)',
  'College Student (18–23)',
  'Young Professional (20–28)',
];

export function AuthModal({ mode, onClose, onSubmit }: AuthModalProps) {
  const [activeMode, setActiveMode] = useState<'login' | 'signup'>(mode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<LearnerRole>('College Student (18–23)');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = activeMode === 'login' && !name.trim() ? email.split('@')[0] || 'Learner' : name.trim();
    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSubmit(cleanName, email.trim(), role);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="auth-modal-title" className="text-2xl font-bold text-[#142B4A]">
          {activeMode === 'signup' ? 'Create Your Learner Profile' : 'Welcome Back to MoneyWise'}
        </h2>
        <p className="text-sm text-slate-600 mt-1.5">
          Save your lessons, budgets, savings goals, quiz scores, and badges in this browser.
        </p>

        <div className="mt-5 flex p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveMode('signup')}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
              activeMode === 'signup' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('login')}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
              activeMode === 'login' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600'
            }`}
          >
            Log In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {activeMode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="block text-sm font-medium text-[#1E293B] mb-1">
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8]"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-sm font-medium text-[#1E293B] mb-1">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8]"
            />
          </div>

          {activeMode === 'signup' && (
            <div>
              <label htmlFor="auth-role" className="block text-sm font-medium text-[#1E293B] mb-1">
                Which describes you best?
              </label>
              <select
                id="auth-role"
                value={role}
                onChange={(e) => setRole(e.target.value as LearnerRole)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8]"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          )}

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-[#142B4A] hover:bg-[#1f3d66] text-white font-semibold text-sm rounded-lg transition-colors"
          >
            {activeMode === 'signup' ? 'Start My Dashboard' : 'Continue to Dashboard'}
          </button>
        </form>

        <div className="mt-5 flex items-start gap-2.5 p-3 rounded-lg bg-[#F0FDF4] border border-emerald-200/70 text-xs text-emerald-900">
          <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
          <p>
            Your profile and financial plans are stored locally in your browser. MoneyWise never requests bank passwords, OTPs, or sensitive credentials.
          </p>
        </div>
      </div>
    </div>
  );
}
