import { useState } from 'react';
import { Menu, X, User, LogOut, LayoutDashboard, Wallet } from 'lucide-react';
import { PageId, UserProfile } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  profile: UserProfile | null;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onSignOut: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; mobileLabel: string }[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home' },
  { id: 'learn', label: 'Learn', mobileLabel: 'Learn Finance' },
  { id: 'budget', label: 'Budget', mobileLabel: 'Budget Planner' },
  { id: 'savings', label: 'Savings', mobileLabel: 'Savings' },
  { id: 'investments', label: 'Investments', mobileLabel: 'Investments' },
  { id: 'tax', label: 'Tax Basics', mobileLabel: 'Tax Basics' },
  { id: 'tools', label: 'Tools', mobileLabel: 'Financial Tools' },
  { id: 'quizzes', label: 'Quizzes', mobileLabel: 'Quizzes & Challenges' },
  { id: 'about', label: 'About', mobileLabel: 'About Us' },
];

export function Navbar({ currentPage, onNavigate, profile, onOpenAuth, onSignOut }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setProfileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-[#142B4A] font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#142B4A] flex items-center justify-center text-[#10B981]">
            <Wallet className="w-4.5 h-4.5" strokeWidth={2.2} />
          </span>
          <span>MoneyWise</span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-[13px] font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  active
                    ? 'text-[#142B4A] border-[#10B981]'
                    : 'text-slate-600 border-transparent hover:text-[#142B4A] hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {profile ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((o) => !o)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-medium text-[#142B4A] whitespace-nowrap shrink-0"
              >
                <span className="w-6 h-6 rounded-full bg-[#10B981]/15 text-[#059669] flex items-center justify-center text-xs font-bold">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
                <span className="hidden sm:inline max-w-[110px] truncate">{profile.name}</span>
              </button>
              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-slate-200 shadow-lg py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-sm font-semibold text-[#142B4A] truncate">{profile.name}</p>
                    <p className="text-xs text-slate-500 truncate">{profile.role}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNav('dashboard')}
                    className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#0284C7]" />
                    My Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSignOut();
                      setProfileMenuOpen(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <LogOut className="w-4 h-4 text-slate-500" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleNav('dashboard')}
                className="p-2 rounded-lg text-slate-600 hover:text-[#142B4A] hover:bg-slate-100 transition-colors"
                title="Open Dashboard"
                aria-label="Open Dashboard"
              >
                <User className="w-4.5 h-4.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-2 text-[13px] font-medium text-[#142B4A] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="px-4 py-2 text-[13px] font-semibold text-white bg-[#142B4A] hover:bg-[#1f3d66] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="xl:hidden p-2 rounded-lg text-[#142B4A] hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 shadow-lg max-h-[80vh] overflow-y-auto">
          <nav className="px-4 py-3 space-y-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#142B4A] text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#142B4A]'
                  }`}
                >
                  {item.mobileLabel}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'dashboard'
                  ? 'bg-[#142B4A] text-white'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-[#142B4A]'
              }`}
            >
              My Dashboard
            </button>
          </nav>
          {!profile && (
            <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="flex-1 py-2.5 text-sm font-medium text-[#142B4A] border border-slate-200 rounded-lg"
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-[#142B4A] rounded-lg"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
