import { useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { calculateSIP } from '../utils/finance';
import { formatINR, formatINRCompact } from '../utils/format';

const INVESTMENT_CONCEPTS = [
  {
    title: 'SIP (Save Every Month)',
    desc: 'Like putting a fixed amount (even ₹500) into a growth jar every single month automatically, instead of waiting to save a huge sum.',
  },
  {
    title: 'Mutual Funds (Shared Basket)',
    desc: 'Imagine a fruit basket with apples, mangoes, and bananas together. Even if one fruit spoils, you still have the rest! Mutual funds hold many companies at once.',
  },
  {
    title: 'Stocks (Pizza Slice)',
    desc: 'Buying a stock is like buying one tiny slice of a big company (like a bank or biscuit brand). If the company grows, your slice becomes more valuable.',
  },
  {
    title: 'Bonds (Safe Lending)',
    desc: 'Like lending money to the government or a trusted company. They promise to pay you small interest regularly and return your money later.',
  },
  {
    title: 'Compounding (Snowball Effect)',
    desc: 'When you roll a snowball downhill, it picks up more snow and gets bigger faster. In money, your profits start earning extra profits too!',
  },
  {
    title: 'Risk & Return (Safety vs Speed)',
    desc: 'Walking is super safe (savings account). Cycling is faster but can wobble (investments). Never trust anyone promising “big guaranteed profit with zero risk.”',
  },
];

export function InvestmentsPage() {
  const [monthly, setMonthly] = useState(2500);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(
    () => calculateSIP(monthly, annualReturn, years),
    [monthly, annualReturn, years]
  );

  const handleReset = () => {
    setMonthly(2500);
    setAnnualReturn(12);
    setYears(10);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div>
        <p className="text-xs font-semibold text-[#059669] mb-1">Investment Learning &amp; Calculator</p>
        <h1 className="text-3xl font-bold text-[#142B4A]">
          Understand Investing &amp; Calculate SIP Growth
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
          Learn the building blocks of wealth creation in India and explore how monthly compounding behaves over time.
        </p>
      </div>

      {/* Interactive SIP Calculator */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#142B4A] flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#10B981]" />
              Interactive SIP Calculator
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Move the sliders below to see how saving a little money every month could grow over time.
            </p>
            <details className="mt-1 text-xs text-slate-500">
              <summary className="cursor-pointer font-medium text-[#0284C7] hover:underline">
                Show the math formula
              </summary>
              <p className="mt-1 font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 inline-block">
                FV = P × [((1 + r)ⁿ − 1) / r] × (1 + r)
              </p>
            </details>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#142B4A]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="sip-monthly" className="text-sm font-medium text-[#1E293B]">
                  Monthly Investment (₹)
                </label>
                <span className="font-mono font-bold text-[#142B4A] tabular-nums">
                  {formatINR(monthly)}
                </span>
              </div>
              <input
                id="sip-monthly"
                type="number"
                min={500}
                max={200000}
                step={500}
                value={monthly}
                onChange={(e) => setMonthly(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 font-mono text-sm mb-2"
              />
              <input
                type="range"
                min={500}
                max={50000}
                step={500}
                value={Math.min(50000, monthly)}
                onChange={(e) => setMonthly(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="sip-return" className="text-sm font-medium text-[#1E293B]">
                  Expected Annual Return (%)
                </label>
                <span className="font-mono font-bold text-[#059669] tabular-nums">
                  {annualReturn}% p.a.
                </span>
              </div>
              <input
                id="sip-return"
                type="range"
                min={1}
                max={24}
                step={0.5}
                value={annualReturn}
                onChange={(e) => setAnnualReturn(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>1%</span>
                <span>12% illustrative</span>
                <span>24%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="sip-years" className="text-sm font-medium text-[#1E293B]">
                  Investment Duration (Years)
                </label>
                <span className="font-mono font-bold text-[#0284C7] tabular-nums">
                  {years} {years === 1 ? 'year' : 'years'}
                </span>
              </div>
              <input
                id="sip-years"
                type="range"
                min={1}
                max={35}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5">
                <p className="text-[11px] text-slate-500">Total Invested</p>
                <p className="text-base font-bold font-mono text-[#142B4A] tabular-nums mt-0.5">
                  {formatINRCompact(result.totalInvested)}
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5">
                <p className="text-[11px] text-slate-500">Est. Returns</p>
                <p className="text-base font-bold font-mono text-[#059669] tabular-nums mt-0.5">
                  {formatINRCompact(result.estimatedReturns)}
                </p>
              </div>
              <div className="rounded-xl bg-[#142B4A] p-3.5 text-white">
                <p className="text-[11px] text-slate-300">Est. Total Value</p>
                <p className="text-base font-bold font-mono tabular-nums mt-0.5">
                  {formatINRCompact(result.totalValue)}
                </p>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="lg:col-span-7 space-y-4">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={result.yearlyData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="sipTotalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="sipInvGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#142B4A" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#142B4A" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickFormatter={(v) => formatINRCompact(v)}
                    width={72}
                  />
                  <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                  <Area
                    type="monotone"
                    dataKey="totalValue"
                    name="Estimated Total Value"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    fill="url(#sipTotalGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="invested"
                    name="Amount Invested"
                    stroke="#142B4A"
                    strokeWidth={2}
                    fill="url(#sipInvGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
              <span>Exact Invested: <strong className="font-mono text-[#142B4A]">{formatINR(result.totalInvested)}</strong></span>
              <span>Exact Est. Future Value: <strong className="font-mono text-[#059669]">{formatINR(result.totalValue)}</strong></span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>Disclaimer:</strong> This SIP calculator provides hypothetical mathematical estimates using assumed constant monthly compounding. Mutual fund and equity returns depend on market performance and are <strong>not guaranteed</strong>.
          </p>
        </div>
      </section>

      {/* Core Concepts Grid */}
      <section>
        <p className="text-xs font-semibold text-[#0284C7] mb-1">Beginner Primer</p>
        <h2 className="text-2xl font-bold text-[#142B4A] mb-5">Key Investment Concepts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INVESTMENT_CONCEPTS.map((c) => (
            <div key={c.title} className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-base font-bold text-[#142B4A]">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
