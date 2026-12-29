import { NavTab } from '../types';

interface ExhibitionFooterProps {
  onSelect: (tab: NavTab) => void;
}

export function ExhibitionFooter({ onSelect }: ExhibitionFooterProps) {
  const go = (tab: NavTab) => {
    onSelect(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 bg-white border-t border-slate-200">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-10 flex flex-col items-center text-center gap-5">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="w-3.5 h-3.5 rounded bg-[#FACC15]" />
          <span className="w-3.5 h-3.5 rounded bg-[#F472B6]" />
          <span className="w-3.5 h-3.5 rounded bg-[#34D399]" />
          <span className="w-3.5 h-3.5 rounded bg-[#38BDF8]" />
        </div>
        <p className="text-lg sm:text-xl font-display font-bold text-[#1E293B] max-w-xl">
          “Smart Money Choices Today, Better Financial Decisions Tomorrow.”
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
          <button type="button" onClick={() => go('home')} className="hover:text-[#1E293B]">Home</button>
          <button type="button" onClick={() => go('learn')} className="hover:text-[#1E293B]">Learn</button>
          <button type="button" onClick={() => go('budget')} className="hover:text-[#1E293B]">Budget Game</button>
          <button type="button" onClick={() => go('savings')} className="hover:text-[#1E293B]">Savings</button>
          <button type="button" onClick={() => go('tax')} className="hover:text-[#1E293B]">Tax Basics</button>
          <button type="button" onClick={() => go('quiz')} className="hover:text-[#1E293B]">Quiz</button>
        </div>
        <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
          Personal Finance and Tax Basics for Youth · Educational exhibition project. Example percentages (like ₹100 tax out of ₹1,000) and the 18% GST demo are for learning only and do not replace official Indian tax rates. Progress saves locally in your browser — no login needed.
        </p>
      </div>
    </footer>
  );
}
