import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Flame,
  Percent,
  PieChart,
  PiggyBank,
  ReceiptText,
  RotateCcw,
  Shield,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CalculatorId, PageId, TaxAgeGroup, TaxFinancialYear } from '../types';
import {
  calculateCompoundInterest,
  calculateEMI,
  calculateGST,
  calculateIndianIncomeTax,
  calculateInflation,
  calculateSIP,
} from '../utils/finance';
import { formatINR, formatINRCompact, formatPercent } from '../utils/format';

interface ToolsPageProps {
  initialTool?: CalculatorId;
  onNavigate: (page: PageId) => void;
}

const TOOL_LIST: { id: CalculatorId; title: string; short: string; icon: typeof Calculator }[] = [
  { id: 'tax', title: 'Income Tax Estimator', short: 'Income Tax', icon: ReceiptText },
  { id: 'sip', title: 'SIP Calculator', short: 'SIP Growth', icon: TrendingUp },
  { id: 'compound', title: 'Compound Interest', short: 'Compound Int.', icon: Calculator },
  { id: 'emergency', title: 'Emergency Fund', short: 'Emergency Fund', icon: Shield },
  { id: 'emi', title: 'Loan EMI Calculator', short: 'Loan EMI', icon: Wallet },
  { id: 'gst', title: 'GST Calculator', short: 'GST Split', icon: Percent },
  { id: 'inflation', title: 'Inflation Calculator', short: 'Inflation', icon: Flame },
  { id: 'budget', title: 'Monthly Budget Planner', short: 'Budget Tool', icon: PieChart },
  { id: 'savings', title: 'Savings Goal Calculator', short: 'Savings Goal', icon: PiggyBank },
];

export function ToolsPage({ initialTool, onNavigate }: ToolsPageProps) {
  const [activeTool, setActiveTool] = useState<CalculatorId>(initialTool || 'tax');

  // Tax Estimator state
  const [taxFY, setTaxFY] = useState<TaxFinancialYear>('FY 2026-27');
  const [taxIncome, setTaxIncome] = useState(1250000);
  const [taxSalaried, setTaxSalaried] = useState(true);
  const [taxAge, setTaxAge] = useState<TaxAgeGroup>('below60');
  const [taxDeductionsOld, setTaxDeductionsOld] = useState(150000);

  // SIP state
  const [sipMonthly, setSipMonthly] = useState(3000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(10);

  // Compound Interest state
  const [ciPrincipal, setCiPrincipal] = useState(25000);
  const [ciRate, setCiRate] = useState(8);
  const [ciYears, setCiYears] = useState(10);
  const [ciFreq, setCiFreq] = useState(1);

  // Emergency Fund state
  const [efExpenses, setEfExpenses] = useState(12000);
  const [efMonths, setEfMonths] = useState(6);
  const [efSaved, setEfSaved] = useState(15000);

  // EMI state
  const [emiPrincipal, setEmiPrincipal] = useState(400000);
  const [emiRate, setEmiRate] = useState(9);
  const [emiYears, setEmiYears] = useState(5);

  // GST state
  const [gstAmount, setGstAmount] = useState(1000);
  const [gstRate, setGstRate] = useState(18);
  const [gstMode, setGstMode] = useState<'exclusive' | 'inclusive'>('exclusive');

  // Inflation state
  const [infCost, setInfCost] = useState(100000);
  const [infRate, setInfRate] = useState(6);
  const [infYears, setInfYears] = useState(10);

  const taxNew = useMemo(
    () =>
      calculateIndianIncomeTax({
        grossIncome: taxIncome,
        regime: 'new',
        fy: taxFY,
        isSalaried: taxSalaried,
        ageGroup: taxAge,
        deductionsOld: 0,
      }),
    [taxIncome, taxFY, taxSalaried, taxAge]
  );

  const taxOld = useMemo(
    () =>
      calculateIndianIncomeTax({
        grossIncome: taxIncome,
        regime: 'old',
        fy: taxFY,
        isSalaried: taxSalaried,
        ageGroup: taxAge,
        deductionsOld: taxDeductionsOld,
      }),
    [taxIncome, taxFY, taxSalaried, taxAge, taxDeductionsOld]
  );

  const sipResult = useMemo(() => calculateSIP(sipMonthly, sipRate, sipYears), [sipMonthly, sipRate, sipYears]);
  const ciResult = useMemo(
    () => calculateCompoundInterest(ciPrincipal, ciRate, ciYears, ciFreq),
    [ciPrincipal, ciRate, ciYears, ciFreq]
  );
  const emiResult = useMemo(() => calculateEMI(emiPrincipal, emiRate, emiYears), [emiPrincipal, emiRate, emiYears]);
  const gstResult = useMemo(() => calculateGST(gstAmount, gstRate, gstMode), [gstAmount, gstRate, gstMode]);
  const infResult = useMemo(() => calculateInflation(infCost, infRate, infYears), [infCost, infRate, infYears]);

  const efTarget = Math.max(0, efExpenses) * Math.max(1, efMonths);
  const efRemaining = Math.max(0, efTarget - Math.max(0, efSaved));
  const efPct = efTarget > 0 ? Math.min(100, (efSaved / efTarget) * 100) : 0;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#059669] mb-1">All-in-One Toolkit</p>
        <h1 className="text-3xl font-bold text-[#142B4A]">Interactive Financial Tools</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Nine practical calculators in Indian Rupees (₹) with instant results, charts, formulas, and assumptions.
        </p>
      </div>

      {/* Tool Selector Bar */}
      <div className="flex flex-wrap gap-2">
        {TOOL_LIST.map((tool) => {
          const Icon = tool.icon;
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActiveTool(tool.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#142B4A] text-white border-[#142B4A]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#38BDF8]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tool.short}
            </button>
          );
        })}
      </div>

      {/* Active Calculator Workspace */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        {/* 1. INCOME TAX ESTIMATOR */}
        {activeTool === 'tax' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-[#142B4A]">
                  Indian Income Tax Estimator ({taxFY})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Side-by-side comparison of New Regime (default) vs Old Regime including standard deduction, Sec 87A rebate &amp; 4% cess.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex p-1 bg-slate-100 rounded-lg">
                  {(['FY 2026-27', 'FY 2025-26'] as TaxFinancialYear[]).map((fy) => (
                    <button
                      key={fy}
                      type="button"
                      onClick={() => setTaxFY(fy)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold ${
                        taxFY === fy ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {fy}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTaxIncome(1250000);
                    setTaxSalaried(true);
                    setTaxAge('below60');
                    setTaxDeductionsOld(150000);
                  }}
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"
                  aria-label="Reset tax estimator"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Gross Annual Income (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={25000}
                    value={taxIncome}
                    onChange={(e) => setTaxIncome(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-base font-semibold"
                  />
                  <input
                    type="range"
                    min={0}
                    max={4000000}
                    step={25000}
                    value={Math.min(4000000, taxIncome)}
                    onChange={(e) => setTaxIncome(Number(e.target.value))}
                    className="w-full mt-2"
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <span className="text-sm font-medium text-[#1E293B]">Salaried Individual?</span>
                  <button
                    type="button"
                    onClick={() => setTaxSalaried((s) => !s)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold ${
                      taxSalaried ? 'bg-[#10B981] text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {taxSalaried ? 'Yes (Std. Deduction)' : 'No'}
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Age Group (Old Regime)</label>
                  <select
                    value={taxAge}
                    onChange={(e) => setTaxAge(e.target.value as TaxAgeGroup)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="below60">Below 60 years</option>
                    <option value="senior60to79">Senior Citizen (60–79 yrs)</option>
                    <option value="superSenior80plus">Super Senior (80+ yrs)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Old Regime Deductions (80C, 80D, HRA, etc. ₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={taxDeductionsOld}
                    onChange={(e) => setTaxDeductionsOld(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    className={`rounded-xl border p-5 ${
                      taxNew.totalTax <= taxOld.totalTax
                        ? 'bg-emerald-50/60 border-[#10B981]'
                        : 'bg-[#F8FAFC] border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#142B4A]">New Tax Regime</span>
                      {taxNew.totalTax <= taxOld.totalTax && (
                        <span className="font-semibold text-[#059669]">Lower Tax</span>
                      )}
                    </div>
                    <p className="text-2xl font-bold font-mono text-[#142B4A] tabular-nums">
                      {formatINR(taxNew.totalTax)}
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-slate-600">
                      <p>Std Deduction: {formatINR(taxNew.standardDeduction)}</p>
                      <p>Taxable Income: {formatINR(taxNew.taxableIncome)}</p>
                      <p>Rebate / Relief: {formatINR(taxNew.rebate87A + taxNew.marginalRelief)}</p>
                      <p>4% Cess: {formatINR(taxNew.cess)}</p>
                      <p className="font-semibold text-[#142B4A] pt-1">
                        Est. In-Hand / mo: {formatINR(taxNew.netMonthlyIncome)}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`rounded-xl border p-5 ${
                      taxOld.totalTax < taxNew.totalTax
                        ? 'bg-emerald-50/60 border-[#10B981]'
                        : 'bg-[#F8FAFC] border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#142B4A]">Old Tax Regime</span>
                      {taxOld.totalTax < taxNew.totalTax && (
                        <span className="font-semibold text-[#059669]">Lower Tax</span>
                      )}
                    </div>
                    <p className="text-2xl font-bold font-mono text-[#142B4A] tabular-nums">
                      {formatINR(taxOld.totalTax)}
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-slate-600">
                      <p>Std + Deductions: {formatINR(taxOld.standardDeduction + taxOld.otherDeductions)}</p>
                      <p>Taxable Income: {formatINR(taxOld.taxableIncome)}</p>
                      <p>Sec 87A Rebate: {formatINR(taxOld.rebate87A)}</p>
                      <p>4% Cess: {formatINR(taxOld.cess)}</p>
                      <p className="font-semibold text-[#142B4A] pt-1">
                        Est. In-Hand / mo: {formatINR(taxOld.netMonthlyIncome)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-[180px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[
                        { name: 'New Regime', tax: taxNew.totalTax, fill: '#10B981' },
                        { name: 'Old Regime', tax: taxOld.totalTax, fill: '#142B4A' },
                      ]}
                      margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tickFormatter={(v) => formatINRCompact(v)} width={70} tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                      <Bar dataKey="tax" radius={[8, 8, 0, 0]} maxBarSize={70}>
                        <Cell fill="#10B981" />
                        <Cell fill="#142B4A" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <p className="text-xs text-slate-500 flex items-start gap-2 bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    Educational estimate assuming regular slab-rate income (resident individual). Excludes special-rate capital gains and employer NPS/EPF specifics. Always verify on incometax.gov.in.
                  </span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. SIP CALCULATOR */}
        {activeTool === 'sip' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-[#142B4A]">SIP Calculator</h2>
                <p className="text-xs text-slate-600">See how saving a small fixed amount every month can grow like a snowball.</p>
                <details className="mt-0.5 text-[11px] text-slate-500">
                  <summary className="cursor-pointer text-[#0284C7] hover:underline">Show formula</summary>
                  <span className="font-mono">FV = P × [((1 + r)ⁿ − 1) / r] × (1 + r)</span>
                </details>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSipMonthly(3000);
                  setSipRate(12);
                  setSipYears(10);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Monthly SIP (₹)</label>
                  <input type="number" min={500} value={sipMonthly} onChange={(e) => setSipMonthly(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm" />
                  <input type="range" min={500} max={50000} step={500} value={Math.min(50000, sipMonthly)} onChange={(e) => setSipMonthly(Number(e.target.value))} className="w-full mt-2" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Assumed Return ({sipRate}% p.a.)</label>
                  <input type="range" min={1} max={24} step={0.5} value={sipRate} onChange={(e) => setSipRate(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Duration ({sipYears} years)</label>
                  <input type="range" min={1} max={35} value={sipYears} onChange={(e) => setSipYears(Number(e.target.value))} className="w-full" />
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                  <div className="bg-[#F8FAFC] rounded-lg p-3"><p className="text-[11px] text-slate-500">Invested</p><p className="text-sm font-bold font-mono text-[#142B4A]">{formatINRCompact(sipResult.totalInvested)}</p></div>
                  <div className="bg-[#F8FAFC] rounded-lg p-3"><p className="text-[11px] text-slate-500">Est. Returns</p><p className="text-sm font-bold font-mono text-[#059669]">{formatINRCompact(sipResult.estimatedReturns)}</p></div>
                  <div className="bg-[#142B4A] text-white rounded-lg p-3"><p className="text-[11px] text-slate-300">Total</p><p className="text-sm font-bold font-mono">{formatINRCompact(sipResult.totalValue)}</p></div>
                </div>
              </div>
              <div className="lg:col-span-7 h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sipResult.yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatINRCompact(v)} width={70} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                    <Area type="monotone" dataKey="totalValue" stroke="#10B981" fill="#10B981" fillOpacity={0.2} name="Future Value" />
                    <Area type="monotone" dataKey="invested" stroke="#142B4A" fill="#142B4A" fillOpacity={0.12} name="Invested" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <p className="text-xs text-slate-500 italic">Hypothetical projection only; market returns are not guaranteed.</p>
          </div>
        )}

        {/* 3. COMPOUND INTEREST */}
        {activeTool === 'compound' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-[#142B4A]">Compound Interest Calculator</h2>
                <p className="text-xs text-slate-600">See how money earns interest on top of earlier interest over the years.</p>
                <details className="mt-0.5 text-[11px] text-slate-500">
                  <summary className="cursor-pointer text-[#0284C7] hover:underline">Show formula</summary>
                  <span className="font-mono">A = P × (1 + r/n)^(n × t)</span>
                </details>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCiPrincipal(25000);
                  setCiRate(8);
                  setCiYears(10);
                  setCiFreq(1);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Principal Amount (₹)</label>
                  <input type="number" min={100} value={ciPrincipal} onChange={(e) => setCiPrincipal(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Annual Interest Rate ({ciRate}%)</label>
                  <input type="range" min={1} max={20} step={0.5} value={ciRate} onChange={(e) => setCiRate(Number(e.target.value))} className="w-full" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Years</label>
                    <input type="number" min={1} max={40} value={ciYears} onChange={(e) => setCiYears(Math.max(1, Number(e.target.value) || 1))} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Compounding</label>
                    <select value={ciFreq} onChange={(e) => setCiFreq(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                      <option value={1}>Yearly</option>
                      <option value={2}>Half-Yearly</option>
                      <option value={4}>Quarterly</option>
                      <option value={12}>Monthly</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-[#F8FAFC] p-3 rounded-lg"><p className="text-[11px] text-slate-500">Interest Earned</p><p className="text-base font-bold font-mono text-[#059669]">{formatINR(ciResult.totalInterest)}</p></div>
                  <div className="bg-[#142B4A] text-white p-3 rounded-lg"><p className="text-[11px] text-slate-300">Final Value</p><p className="text-base font-bold font-mono">{formatINR(ciResult.finalAmount)}</p></div>
                </div>
              </div>
              <div className="lg:col-span-7 h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ciResult.yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatINRCompact(v)} width={70} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                    <Bar dataKey="principal" stackId="a" fill="#142B4A" name="Principal" />
                    <Bar dataKey="interest" stackId="a" fill="#10B981" radius={[6, 6, 0, 0]} name="Interest" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* 4. EMERGENCY FUND */}
        {activeTool === 'emergency' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-[#142B4A]">Emergency Fund Calculator</h2>
                <p className="text-xs text-slate-600">Find out how much “rainy-day” money keeps you safe during surprises.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEfExpenses(12000);
                  setEfMonths(6);
                  setEfSaved(15000);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Essential Monthly Expenses (₹)</label>
                  <input type="number" min={0} step={1000} value={efExpenses} onChange={(e) => setEfExpenses(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl font-mono text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Months of Coverage ({efMonths} months)</label>
                  <input type="range" min={1} max={12} value={efMonths} onChange={(e) => setEfMonths(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Already Saved for Emergencies (₹)</label>
                  <input type="number" min={0} step={1000} value={efSaved} onChange={(e) => setEfSaved(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl font-mono text-sm" />
                </div>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
                <div>
                  <p className="text-xs text-slate-500">Recommended Emergency Fund</p>
                  <p className="text-3xl font-bold font-mono text-[#142B4A] tabular-nums">{formatINR(efTarget)}</p>
                </div>
                <div className="h-3.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-[#10B981] transition-all" style={{ width: `${efPct}%` }} />
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-[#059669]">{formatPercent(efPct, 0)} funded</span>
                  <span className="text-slate-600 font-mono">Gap: {formatINR(efRemaining)}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tip: Keep emergency money in a safe, liquid place (savings account, sweep-in FD, or liquid fund) — never in volatile stocks.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5. LOAN EMI */}
        {activeTool === 'emi' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-[#142B4A]">Loan EMI Calculator</h2>
                <p className="text-xs text-slate-600">Check the monthly payment and total extra interest before borrowing money.</p>
                <details className="mt-0.5 text-[11px] text-slate-500">
                  <summary className="cursor-pointer text-[#0284C7] hover:underline">Show formula</summary>
                  <span className="font-mono">EMI = P × r × (1+r)ⁿ / [(1+r)ⁿ − 1]</span>
                </details>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmiPrincipal(400000);
                  setEmiRate(9);
                  setEmiYears(5);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Loan Amount (₹)</label>
                  <input type="number" min={1000} step={10000} value={emiPrincipal} onChange={(e) => setEmiPrincipal(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Interest Rate ({emiRate}% p.a.)</label>
                  <input type="range" min={1} max={24} step={0.25} value={emiRate} onChange={(e) => setEmiRate(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Tenure ({emiYears} years)</label>
                  <input type="range" min={1} max={25} value={emiYears} onChange={(e) => setEmiYears(Number(e.target.value))} className="w-full" />
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                  <div className="bg-[#142B4A] text-white p-3 rounded-lg"><p className="text-[11px] text-slate-300">Monthly EMI</p><p className="text-sm font-bold font-mono">{formatINR(emiResult.emi)}</p></div>
                  <div className="bg-[#F8FAFC] p-3 rounded-lg"><p className="text-[11px] text-slate-500">Total Interest</p><p className="text-sm font-bold font-mono text-amber-600">{formatINRCompact(emiResult.totalInterest)}</p></div>
                  <div className="bg-[#F8FAFC] p-3 rounded-lg"><p className="text-[11px] text-slate-500">Total Paid</p><p className="text-sm font-bold font-mono text-[#142B4A]">{formatINRCompact(emiResult.totalPayment)}</p></div>
                </div>
              </div>
              <div className="lg:col-span-7 h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={emiResult.schedule}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatINRCompact(v)} width={70} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                    <Bar dataKey="principalPaid" stackId="e" fill="#142B4A" name="Principal Paid" />
                    <Bar dataKey="interestPaid" stackId="e" fill="#F59E0B" radius={[6, 6, 0, 0]} name="Interest Paid" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* 6. GST CALCULATOR */}
        {activeTool === 'gst' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-[#142B4A]">GST Calculator (India)</h2>
                <p className="text-xs text-slate-500">Splits total GST equally into CGST + SGST for intra-state bills.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setGstAmount(1000);
                  setGstRate(18);
                  setGstMode('exclusive');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="space-y-4">
                <div className="flex p-1 bg-slate-100 rounded-lg">
                  <button type="button" onClick={() => setGstMode('exclusive')} className={`flex-1 py-2 text-xs font-semibold rounded-md ${gstMode === 'exclusive' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600'}`}>Add GST (Exclusive)</button>
                  <button type="button" onClick={() => setGstMode('inclusive')} className={`flex-1 py-2 text-xs font-semibold rounded-md ${gstMode === 'inclusive' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600'}`}>Remove GST (Inclusive)</button>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Amount (₹)</label>
                  <input type="number" min={0} value={gstAmount} onChange={(e) => setGstAmount(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl font-mono text-base font-semibold" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-2">GST Slab</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[5, 12, 18, 28].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setGstRate(r)}
                        className={`py-2 rounded-lg text-sm font-bold font-mono border transition-colors ${
                          gstRate === r ? 'bg-[#142B4A] text-white border-[#142B4A]' : 'bg-white border-slate-200 text-slate-700 hover:border-[#38BDF8]'
                        }`}
                      >
                        {r}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-slate-600">Base Price</span><span className="font-mono font-semibold">{formatINR(gstResult.baseAmount, true)}</span></div>
                <div className="flex justify-between"><span className="text-slate-600">CGST ({gstRate / 2}%)</span><span className="font-mono">{formatINR(gstResult.cgst, true)}</span></div>
                <div className="flex justify-between"><span className="text-slate-600">SGST ({gstRate / 2}%)</span><span className="font-mono">{formatINR(gstResult.sgst, true)}</span></div>
                <div className="flex justify-between text-[#0284C7] font-medium"><span>Total GST ({gstRate}%)</span><span className="font-mono">{formatINR(gstResult.gstAmount, true)}</span></div>
                <div className="pt-3 border-t border-slate-200 flex justify-between text-base font-bold text-[#142B4A]"><span>Final Bill Amount</span><span className="font-mono">{formatINR(gstResult.totalAmount, true)}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* 7. INFLATION */}
        {activeTool === 'inflation' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-[#142B4A]">Inflation Calculator</h2>
                <p className="text-xs text-slate-600">See how prices rise over time — just like a ₹5 snack costing ₹15 years later.</p>
                <details className="mt-0.5 text-[11px] text-slate-500">
                  <summary className="cursor-pointer text-[#0284C7] hover:underline">Show formula</summary>
                  <span className="font-mono">Future Cost = Present Cost × (1 + rate)^years</span>
                </details>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInfCost(100000);
                  setInfRate(6);
                  setInfYears(10);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Current Cost of Goal/Item (₹)</label>
                  <input type="number" min={100} step={5000} value={infCost} onChange={(e) => setInfCost(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Expected Inflation ({infRate}% p.a.)</label>
                  <input type="range" min={1} max={15} step={0.5} value={infRate} onChange={(e) => setInfRate(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Time Horizon ({infYears} years)</label>
                  <input type="range" min={1} max={30} value={infYears} onChange={(e) => setInfYears(Number(e.target.value))} className="w-full" />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg"><p className="text-[11px] text-amber-800">Future Cost</p><p className="text-base font-bold font-mono text-amber-900">{formatINR(infResult.futureCost)}</p></div>
                  <div className="bg-[#F8FAFC] border border-slate-200 p-3 rounded-lg"><p className="text-[11px] text-slate-500">Value of Today’s ₹</p><p className="text-base font-bold font-mono text-[#142B4A]">{formatINR(infResult.purchasingPowerToday)}</p></div>
                </div>
              </div>
              <div className="lg:col-span-7 h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={infResult.yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatINRCompact(v)} width={70} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                    <Area type="monotone" dataKey="futureCost" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.2} name="Future Cost" />
                    <Area type="monotone" dataKey="valueOfTodayMoney" stroke="#0284C7" fill="#0284C7" fillOpacity={0.12} name="Purchasing Power" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* 8. BUDGET SHORTCUT */}
        {activeTool === 'budget' && (
          <div className="py-10 text-center space-y-4 max-w-lg mx-auto">
            <PieChart className="w-10 h-10 text-[#10B981] mx-auto" />
            <h2 className="text-2xl font-bold text-[#142B4A]">Full Monthly Budget Planner</h2>
            <p className="text-sm text-slate-600">
              Manage custom expense categories, switch presets (₹10k / ₹20k / ₹45k), and inspect interactive Pie &amp; Bar charts with 50/30/20 advice.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('budget')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] text-white text-sm font-semibold"
            >
              Open Budget Planner
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 9. SAVINGS SHORTCUT */}
        {activeTool === 'savings' && (
          <div className="py-10 text-center space-y-4 max-w-lg mx-auto">
            <PiggyBank className="w-10 h-10 text-[#0284C7] mx-auto" />
            <h2 className="text-2xl font-bold text-[#142B4A]">Full Savings Goal Calculator</h2>
            <p className="text-sm text-slate-600">
              Track multiple personal goals with completion bars, target-date projections, and monthly required savings saved right in your browser.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('savings')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] text-white text-sm font-semibold"
            >
              Open Savings Goals
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
