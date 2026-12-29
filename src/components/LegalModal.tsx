import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms';
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  const isPrivacy = type === 'privacy';
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          aria-label="Close legal notice"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-bold text-[#142B4A]">
          {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">Educational Platform Notice · Updated December 2026</p>

        <div className="mt-5 space-y-4 text-sm text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                MoneyWise is designed with privacy first. In this version, your learner profile, completed lessons, quiz scores, monthly budget entries, savings goals, and challenge progress are stored locally inside your own browser using <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">localStorage</code>.
              </p>
              <p>
                We never request, collect, or store bank account numbers, passwords, debit/credit card details, CVVs, UPI PINs, or OTPs.
              </p>
              <p>
                You can clear your saved learning data at any time from your Dashboard or by clearing your browser’s site storage.
              </p>
            </>
          ) : (
            <>
              <p>
                All lessons, articles, calculators, tax slabs, and examples on MoneyWise are provided strictly for beginner educational purposes in an Indian financial context.
              </p>
              <p>
                MoneyWise is not a SEBI-registered investment advisor, chartered accountant, or tax filing intermediary. Investment calculators show hypothetical compounding projections — actual market returns fluctuate and are never guaranteed.
              </p>
              <p>
                Always verify the latest income tax notifications and file returns through the official Income Tax Department portal (incometax.gov.in) or consult a qualified professional for personalised advice.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-2.5 px-4 bg-[#142B4A] hover:bg-[#1f3d66] text-white text-sm font-semibold rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
}
