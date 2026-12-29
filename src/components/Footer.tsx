import { ExternalLink, Globe, Mail, Share2, Wallet } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#142B4A] text-slate-200 mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => go('home')}
              className="flex items-center gap-2.5 text-white font-display font-bold text-xl"
            >
              <span className="w-8 h-8 rounded-lg bg-[#10B981]/20 flex items-center justify-center text-[#10B981]">
                <Wallet className="w-4.5 h-4.5" />
              </span>
              <span>MoneyWise</span>
            </button>
            <p className="text-sm text-slate-300 leading-relaxed">
              Learn Today. Save Tomorrow. Build Your Financial Future.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Educational personal finance &amp; Indian taxation guide for students, college learners, and young adults.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="mailto:hello@moneywise-learn.in"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition-colors"
                aria-label="Email MoneyWise"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => go('about')}
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition-colors"
                aria-label="Visit About Us"
              >
                <Globe className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'MoneyWise – Personal Finance for Youth',
                      text: 'Learn budgeting, saving, investing, and Indian tax basics for free.',
                      url: window.location.href,
                    }).catch(() => {});
                  } else {
                    go('about');
                  }
                }}
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition-colors"
                aria-label="Share MoneyWise"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Learning Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Learning Resources</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><button type="button" onClick={() => go('learn')} className="hover:text-[#38BDF8] transition-colors">Learn Finance Modules</button></li>
              <li><button type="button" onClick={() => go('budget')} className="hover:text-[#38BDF8] transition-colors">Budget Planner</button></li>
              <li><button type="button" onClick={() => go('savings')} className="hover:text-[#38BDF8] transition-colors">Savings Goals</button></li>
              <li><button type="button" onClick={() => go('investments')} className="hover:text-[#38BDF8] transition-colors">Investment Basics</button></li>
              <li><button type="button" onClick={() => go('quizzes')} className="hover:text-[#38BDF8] transition-colors">Quizzes &amp; Challenges</button></li>
            </ul>
          </div>

          {/* Financial Calculators & Tax */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Calculators &amp; Tax</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><button type="button" onClick={() => go('tools')} className="hover:text-[#38BDF8] transition-colors">All 9 Financial Tools</button></li>
              <li><button type="button" onClick={() => go('tax')} className="hover:text-[#38BDF8] transition-colors">Indian Tax Basics (FY 2026–27)</button></li>
              <li>
                <a
                  href="https://www.incometax.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  Income Tax e-Filing Portal
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  Cyber Fraud Portal (1930)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* About & Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">About &amp; Legal</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><button type="button" onClick={() => go('about')} className="hover:text-[#38BDF8] transition-colors">About MoneyWise</button></li>
              <li><button type="button" onClick={() => go('about')} className="hover:text-[#38BDF8] transition-colors">Contact Us</button></li>
              <li><button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-[#38BDF8] transition-colors">Privacy Policy</button></li>
              <li><button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-[#38BDF8] transition-colors">Terms and Conditions</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} MoneyWise. Educational platform only — not registered investment or tax advice.</p>
          <p>We never ask for bank passwords, OTPs, CVVs, or UPI PINs.</p>
        </div>
      </div>
    </footer>
  );
}
