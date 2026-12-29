import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  FileText,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import {
  FIVE_HEADS_OF_INCOME,
  ITR_FILING_STEPS,
  NEW_REGIME_SLAB_ROWS,
  OLD_REGIME_SLAB_ROWS,
  TAX_FY_INFO,
  TAX_GLOSSARY,
} from '../data/taxData';
import { TaxFinancialYear } from '../types';
import { calculateIndianIncomeTax } from '../utils/finance';
import { formatINR } from '../utils/format';
import { SafeImage } from '../components/SafeImage';

interface TaxBasicsPageProps {
  onOpenTaxEstimator: () => void;
}

export function TaxBasicsPage({ onOpenTaxEstimator }: TaxBasicsPageProps) {
  const [selectedFY, setSelectedFY] = useState<TaxFinancialYear>('FY 2026-27');
  const [regimeView, setRegimeView] = useState<'new' | 'old'>('new');
  const fyInfo = TAX_FY_INFO[selectedFY];

  const exampleNew = calculateIndianIncomeTax({
    grossIncome: 1200000,
    regime: 'new',
    fy: selectedFY,
    isSalaried: true,
    ageGroup: 'below60',
    deductionsOld: 0,
  });

  const exampleOld = calculateIndianIncomeTax({
    grossIncome: 1200000,
    regime: 'old',
    fy: selectedFY,
    isSalaried: true,
    ageGroup: 'below60',
    deductionsOld: 150000,
  });

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Hero */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0284C7] mb-2">
            <span>Indian Taxation Guide</span>
            <span aria-hidden="true">·</span>
            <span>{fyInfo.fy} ({fyInfo.ay})</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#142B4A]">
            Tax Basics Made Simple for Young Indians
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
            Understand direct vs indirect taxes, verified income tax slabs for {fyInfo.fy}, key terms like PAN, Form 16, TDS, and AIS, and how filing your first ITR works.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenTaxEstimator}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] text-white text-sm font-semibold transition-colors"
            >
              Open Tax Estimator
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://www.incometax.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#142B4A] border border-slate-300 text-sm font-semibold transition-colors"
            >
              Official Income Tax Portal
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-slate-200 flex items-center">
          <SafeImage
            src="/src/assets/images/tax_india_guide_1798532154357.jpg"
            alt="Organized tax document folders, checklist clipboard, calculator, magnifying glass, and shield icon"
            className="w-full h-full object-cover aspect-[4/3]"
            fallbackLabel="Indian Taxation Guide"
          />
        </div>
      </div>

      {/* Simple 30-Second Student Guide */}
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 sm:p-6">
        <p className="text-xs font-semibold text-[#059669] mb-1">Taxes in 30 Seconds (Simple Words)</p>
        <h2 className="text-lg font-bold text-[#142B4A]">Why do people pay tax?</h2>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
          <div className="bg-white rounded-xl p-4 border border-emerald-100">
            <p className="font-bold text-[#142B4A] mb-1">1. Pocket money = ₹0 tax</p>
            <p className="text-xs leading-relaxed">
              Money given by parents for school or college is <strong>not</strong> taxed. Income tax is only for people earning money above yearly limits.
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-emerald-100">
            <p className="font-bold text-[#142B4A] mb-1">2. You already see GST!</p>
            <p className="text-xs leading-relaxed">
              When you buy a pizza, book, or phone recharge, a tiny extra tax called <strong>GST</strong> is added on the bill to help run the country.
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-emerald-100">
            <p className="font-bold text-[#142B4A] mb-1">3. Taxes build our country</p>
            <p className="text-xs leading-relaxed">
              The government uses tax money to build roads, railways, government schools, parks, streetlights, and hospitals for everyone.
            </p>
          </div>
        </div>
      </div>

      {/* FY Selector & Disclaimer */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F0F9FF] border border-[#38BDF8]/30 rounded-xl p-4 sm:p-5">
        <div className="text-sm text-slate-700">
          <span className="font-semibold text-[#142B4A]">Applicable Period: {fyInfo.fy} ({fyInfo.ay})</span>
          <span className="mx-2 text-slate-400">·</span>
          <span>{fyInfo.period}</span>
          <p className="text-xs text-slate-600 mt-1">{fyInfo.note}</p>
        </div>
        <div className="flex p-1 bg-white border border-slate-200 rounded-lg shrink-0">
          {(['FY 2026-27', 'FY 2025-26'] as TaxFinancialYear[]).map((fy) => (
            <button
              key={fy}
              type="button"
              onClick={() => setSelectedFY(fy)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedFY === fy ? 'bg-[#142B4A] text-white' : 'text-slate-600 hover:text-[#142B4A]'
              }`}
            >
              {fy}
            </button>
          ))}
        </div>
      </div>

      {/* Understanding Taxes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-xs font-semibold text-[#0284C7] mb-1">Direct Tax</p>
          <h2 className="text-xl font-bold text-[#142B4A]">Income Tax Basics</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Direct taxes are paid straight to the government by the person or company earning the income — you cannot pass the bill to someone else. In India, the main direct tax for individuals is Income Tax, which funds roads, schools, hospitals, defence, and digital infrastructure.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Example: Income tax deducted as TDS from a monthly salary.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-xs font-semibold text-[#059669] mb-1">Indirect Tax</p>
          <h2 className="text-xl font-bold text-[#142B4A]">GST (Goods and Services Tax)</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Indirect taxes are collected by a shopkeeper or service provider when you buy something, then passed to the government. Every time you order pizza, buy headphones, or pay a mobile recharge bill, GST (typically 5%, 12%, 18%, or 28%) is already inside the receipt.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Example: 18% GST on a ₹1,000 online course (₹180 total tax, split into CGST + SGST within a state).
          </p>
        </div>
      </section>

      {/* Income Tax Slabs Table */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#0284C7] mb-1">
              {fyInfo.fy} · Assessment Year {fyInfo.ay}
            </p>
            <h2 className="text-2xl font-bold text-[#142B4A]">Income Tax Slabs in India</h2>
          </div>
          <div className="flex p-1 bg-slate-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setRegimeView('new')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                regimeView === 'new' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600'
              }`}
            >
              New Regime (Default)
            </button>
            <button
              type="button"
              onClick={() => setRegimeView('old')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                regimeView === 'old' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600'
              }`}
            >
              Old Regime (Optional)
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {regimeView === 'new' ? (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 pr-4 font-semibold">Taxable Income Slab</th>
                  <th className="py-3 pr-4 font-semibold">Tax Rate</th>
                  <th className="py-3 font-semibold text-right">Max Tax in Slab</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {NEW_REGIME_SLAB_ROWS.map((row) => (
                  <tr key={row.slab} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-medium text-[#1E293B]">{row.slab}</td>
                    <td className="py-3 pr-4 font-mono font-semibold text-[#142B4A]">{row.rate}</td>
                    <td className="py-3 font-mono text-slate-600 text-right tabular-nums">{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 pr-4 font-semibold">Taxable Income Slab (Below 60 yrs)</th>
                  <th className="py-3 pr-4 font-semibold">Tax Rate</th>
                  <th className="py-3 font-semibold">Key Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {OLD_REGIME_SLAB_ROWS.map((row) => (
                  <tr key={row.slab} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-medium text-[#1E293B]">{row.slab}</td>
                    <td className="py-3 pr-4 font-mono font-semibold text-[#142B4A]">{row.rate}</td>
                    <td className="py-3 text-slate-600 text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Key Highlights Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
          <div className="rounded-xl bg-[#F8FAFC] p-4">
            <p className="text-xs text-slate-500">Standard Deduction (Salaried)</p>
            <p className="text-lg font-bold text-[#142B4A] font-mono tabular-nums mt-0.5">
              {regimeView === 'new' ? fyInfo.newStdDeduction : fyInfo.oldStdDeduction}
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-4">
            <p className="text-xs text-slate-500">Section 87A Rebate</p>
            <p className="text-lg font-bold text-[#059669] font-mono tabular-nums mt-0.5">
              Up to {regimeView === 'new' ? fyInfo.newMaxRebate : fyInfo.oldMaxRebate}
            </p>
            <p className="text-[11px] text-slate-500">
              If taxable income ≤ {regimeView === 'new' ? fyInfo.newRebateLimit : fyInfo.oldRebateLimit}
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-4">
            <p className="text-xs text-slate-500">Health &amp; Education Cess</p>
            <p className="text-lg font-bold text-[#142B4A] font-mono tabular-nums mt-0.5">4%</p>
            <p className="text-[11px] text-slate-500">Applied after rebate &amp; surcharge</p>
          </div>
        </div>

        {/* Worked Example */}
        <div className="mt-6 rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-5">
          <p className="text-xs font-semibold text-emerald-900 mb-1">
            Worked Example: Salaried Young Professional Earning ₹12,00,000 / year
          </p>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="bg-white rounded-lg p-3.5 border border-emerald-100">
              <p className="font-semibold text-[#142B4A]">New Tax Regime ({selectedFY})</p>
              <p className="text-xs text-slate-600 mt-1">
                Taxable income: {formatINR(exampleNew.taxableIncome)} (after ₹75,000 standard deduction)
              </p>
              <p className="text-base font-bold text-[#059669] font-mono tabular-nums mt-2">
                Total Tax: {formatINR(exampleNew.totalTax)}
              </p>
            </div>
            <div className="bg-white rounded-lg p-3.5 border border-slate-200">
              <p className="font-semibold text-[#142B4A]">Old Regime (with ₹1.5L 80C deduction)</p>
              <p className="text-xs text-slate-600 mt-1">
                Taxable income: {formatINR(exampleOld.taxableIncome)} (after ₹50k std + ₹1.5L deductions)
              </p>
              <p className="text-base font-bold text-[#142B4A] font-mono tabular-nums mt-2">
                Total Tax: {formatINR(exampleOld.totalTax)}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Note: In the New Regime, salaried earners pay effectively ₹0 income tax up to {fyInfo.newZeroTaxSalaried} gross salary (excluding special-rate incomes like capital gains).
          </p>
        </div>
      </section>

      {/* Five Heads of Income */}
      <section>
        <p className="text-xs font-semibold text-[#0284C7] mb-1">Understanding Taxable Income</p>
        <h2 className="text-2xl font-bold text-[#142B4A] mb-5">5 Heads of Income in India</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FIVE_HEADS_OF_INCOME.map((head) => (
            <div key={head.title} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
              <div>
                <FileText className="w-4.5 h-4.5 text-[#0284C7] mb-2.5" />
                <h3 className="text-sm font-bold text-[#142B4A]">{head.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{head.description}</p>
              </div>
              <p className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-500">
                {head.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Important Tax Terms */}
      <section>
        <p className="text-xs font-semibold text-[#0284C7] mb-1">Glossary</p>
        <h2 className="text-2xl font-bold text-[#142B4A] mb-5">11 Important Tax Terms Explained</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TAX_GLOSSARY.map((item) => (
            <div key={item.term} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-[#142B4A]">{item.term}</h3>
                <ReceiptText className="w-4 h-4 text-[#10B981] shrink-0" />
              </div>
              <p className="text-xs font-medium text-[#0284C7] mt-0.5">{item.fullName}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8-Step ITR Filing Guide */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#059669] mb-1">Step-by-Step Guide</p>
            <h2 className="text-2xl font-bold text-[#142B4A]">
              How to File Your Income Tax Return (ITR)
            </h2>
          </div>
          <a
            href="https://www.incometax.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Visit incometax.gov.in
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ITR_FILING_STEPS.map((s) => (
            <div key={s.step} className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#142B4A] text-white text-xs font-bold mb-3">
                {s.step}
              </span>
              <h3 className="text-sm font-bold text-[#142B4A]">{s.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>Educational Disclaimer:</strong> This section simplifies Indian income tax rules for beginners for {fyInfo.fy} ({fyInfo.ay}). It does not cover every special-rate income (such as crypto/VDAs, equity capital gains, or business audit rules) and is not a substitute for professional tax advice. Always double-check on{' '}
            <a
              href="https://www.incometax.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold"
            >
              incometax.gov.in
            </a>
            .
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-[#10B981]" />
          <span>Rules cross-checked with Income Tax Department FY 2025–26 &amp; FY 2026–27 slab announcements (standard deduction, Section 87A rebate, 4% cess).</span>
        </div>
      </section>
    </div>
  );
}
