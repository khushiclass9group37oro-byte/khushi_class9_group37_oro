import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Coins,
  Landmark,
  PiggyBank,
  ShoppingBag,
  Wallet,
} from 'lucide-react';
import { MONEY_JOURNEY_STEPS } from '../data/exhibitionData';

const STEP_ICONS = [Coins, Wallet, ShoppingBag, PiggyBank, Landmark, Building2];

export function MoneyJourneyFlow() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <p className="text-xs font-bold text-[#0C4A6E] mb-1">Money Journey Animation</p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
          How Money Moves Around Us
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Follow the coin from earning money all the way to schools, roads, and hospitals!
        </p>
      </div>

      {/* Animated gliding coin bar */}
      <div className="hidden lg:block relative h-8 mb-3 mx-12">
        <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 bg-gradient-to-r from-[#FACC15] via-[#F472B6] via-[#34D399] to-[#38BDF8] rounded-full" />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FACC15] border-2 border-[#713F12] flex items-center justify-center text-xs font-extrabold text-[#713F12] shadow-md"
          animate={{ left: ['0%', '20%', '40%', '60%', '80%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          ₹
        </motion.div>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {MONEY_JOURNEY_STEPS.map((step, idx) => {
          const Icon = STEP_ICONS[idx];
          return (
            <div key={step.id} className="relative flex flex-col items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.35 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl border-2 p-4 h-full flex flex-col items-center text-center ${step.color}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center mb-2.5 shadow-xs">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-[11px] font-bold opacity-75">Step {idx + 1}</p>
                <h3 className="text-sm font-extrabold leading-snug mt-0.5">{step.title}</h3>
                <p className="text-xs opacity-90 mt-1.5 leading-relaxed">{step.desc}</p>
              </motion.div>
              {idx < MONEY_JOURNEY_STEPS.length - 1 && (
                <div
                  className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-slate-200 items-center justify-center text-slate-600 shadow-xs"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
