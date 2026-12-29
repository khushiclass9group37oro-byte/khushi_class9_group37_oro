import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavTab } from '../types';

interface TopNavProps {
  activeTab: NavTab;
  onSelect: (tab: NavTab) => void;
}

const LINKS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'learn', label: 'Learn' },
  { id: 'budget', label: 'Budget Game' },
  { id: 'savings', label: 'Savings' },
  { id: 'tax', label: 'Tax Basics' },
  { id: 'quiz', label: 'Quiz' },
];

export function TopNav({ activeTab, onSelect }: TopNavProps) {
  const [open, setOpen] = useState(false);

  const go = (tab: NavTab) => {
    onSelect(tab);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-2.5 text-[#1E293B] font-display font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <span className="grid grid-cols-2 gap-0.5 p-1 rounded-lg bg-slate-100 border border-slate-200" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-[3px] bg-[#FACC15]" />
            <span className="w-2.5 h-2.5 rounded-[3px] bg-[#F472B6]" />
            <span className="w-2.5 h-2.5 rounded-[3px] bg-[#34D399]" />
            <span className="w-2.5 h-2.5 rounded-[3px] bg-[#38BDF8]" />
          </span>
          <span>SmartMoney Youth</span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main navigation">
          {LINKS.map((link) => {
            const active = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#1E293B] text-white'
                    : 'text-slate-600 hover:text-[#1E293B] hover:bg-slate-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 rounded-xl text-[#1E293B] hover:bg-slate-100"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 shadow-md" aria-label="Mobile navigation">
          {LINKS.map((link) => {
            const active = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active ? 'bg-[#1E293B] text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
