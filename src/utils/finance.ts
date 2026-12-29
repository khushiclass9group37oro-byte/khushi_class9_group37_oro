import { TaxAgeGroup, TaxComputation, TaxFinancialYear, TaxSlab } from '../types';

export interface SipYearPoint {
  year: number;
  label: string;
  invested: number;
  returns: number;
  totalValue: number;
}

export function calculateSIP(
  monthlyInvestment: number,
  annualReturnPercent: number,
  years: number
): {
  totalInvested: number;
  estimatedReturns: number;
  totalValue: number;
  yearlyData: SipYearPoint[];
} {
  const P = Math.max(0, monthlyInvestment);
  const r = Math.max(0, annualReturnPercent) / 100 / 12;
  const totalYears = Math.max(1, Math.min(50, Math.round(years)));
  const yearlyData: SipYearPoint[] = [];

  for (let y = 1; y <= totalYears; y++) {
    const n = y * 12;
    const invested = P * n;
    const futureValue =
      r === 0 ? invested : P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const totalValue = Math.round(futureValue);
    yearlyData.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(invested),
      returns: Math.max(0, totalValue - Math.round(invested)),
      totalValue,
    });
  }

  const last = yearlyData[yearlyData.length - 1];
  return {
    totalInvested: last.invested,
    estimatedReturns: last.returns,
    totalValue: last.totalValue,
    yearlyData,
  };
}

export function calculateCompoundInterest(
  principal: number,
  annualRatePercent: number,
  years: number,
  compoundingPerYear: number
): {
  finalAmount: number;
  totalInterest: number;
  yearlyData: { year: number; label: string; principal: number; interest: number; total: number }[];
} {
  const P = Math.max(0, principal);
  const r = Math.max(0, annualRatePercent) / 100;
  const n = Math.max(1, compoundingPerYear);
  const tMax = Math.max(1, Math.min(50, Math.round(years)));
  const yearlyData = [];

  for (let t = 1; t <= tMax; t++) {
    const amount = Math.round(P * Math.pow(1 + r / n, n * t));
    yearlyData.push({
      year: t,
      label: `Yr ${t}`,
      principal: Math.round(P),
      interest: Math.max(0, amount - Math.round(P)),
      total: amount,
    });
  }

  const final = yearlyData[yearlyData.length - 1];
  return {
    finalAmount: final.total,
    totalInterest: final.interest,
    yearlyData,
  };
}

export function calculateEMI(
  principal: number,
  annualRatePercent: number,
  tenureYears: number
): {
  emi: number;
  totalPayment: number;
  totalInterest: number;
  schedule: { year: number; label: string; principalPaid: number; interestPaid: number; balance: number }[];
} {
  const P = Math.max(0, principal);
  const r = Math.max(0, annualRatePercent) / 100 / 12;
  const n = Math.max(1, Math.round(tenureYears * 12));

  const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = Math.max(0, totalPayment - P);

  const schedule = [];
  let balance = P;
  const totalYears = Math.ceil(n / 12);

  for (let y = 1; y <= totalYears; y++) {
    let yrPrincipal = 0;
    let yrInterest = 0;
    const monthsThisYear = y === totalYears ? n - (y - 1) * 12 : 12;
    for (let m = 0; m < monthsThisYear; m++) {
      const interestForMonth = balance * r;
      const principalForMonth = Math.min(balance, emi - interestForMonth);
      yrInterest += interestForMonth;
      yrPrincipal += principalForMonth;
      balance = Math.max(0, balance - principalForMonth);
    }
    schedule.push({
      year: y,
      label: `Yr ${y}`,
      principalPaid: Math.round(yrPrincipal),
      interestPaid: Math.round(yrInterest),
      balance: Math.round(balance),
    });
  }

  return {
    emi: Math.round(emi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
    schedule,
  };
}

export function calculateSavingsGoal(
  targetAmount: number,
  currentSavings: number,
  monthlyContribution: number,
  targetDateStr: string
): {
  remainingAmount: number;
  progressPercent: number;
  monthsEstimated: number | null;
  monthsUntilTargetDate: number;
  monthlyRequiredForDate: number;
  isAchieved: boolean;
} {
  const target = Math.max(0, targetAmount);
  const current = Math.max(0, currentSavings);
  const monthly = Math.max(0, monthlyContribution);
  const remainingAmount = Math.max(0, target - current);
  const progressPercent = target > 0 ? Math.min(100, (current / target) * 100) : 0;
  const isAchieved = remainingAmount === 0 && target > 0;

  const monthsEstimated = isAchieved
    ? 0
    : monthly > 0
      ? Math.ceil(remainingAmount / monthly)
      : null;

  const now = new Date();
  const targetDate = new Date(targetDateStr);
  const diffMonths = Number.isNaN(targetDate.getTime())
    ? 12
    : Math.max(
        1,
        (targetDate.getFullYear() - now.getFullYear()) * 12 +
          (targetDate.getMonth() - now.getMonth()) +
          (targetDate.getDate() > now.getDate() ? 1 : 0)
      );

  const monthlyRequiredForDate = isAchieved ? 0 : Math.ceil(remainingAmount / diffMonths);

  return {
    remainingAmount,
    progressPercent,
    monthsEstimated,
    monthsUntilTargetDate: diffMonths,
    monthlyRequiredForDate,
    isAchieved,
  };
}

export function calculateGST(
  amount: number,
  ratePercent: number,
  mode: 'exclusive' | 'inclusive'
): {
  baseAmount: number;
  gstAmount: number;
  cgst: number;
  sgst: number;
  totalAmount: number;
} {
  const input = Math.max(0, amount);
  const rate = Math.max(0, ratePercent) / 100;
  if (mode === 'exclusive') {
    const gstAmount = input * rate;
    return {
      baseAmount: input,
      gstAmount,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
      totalAmount: input + gstAmount,
    };
  }
  const baseAmount = input / (1 + rate);
  const gstAmount = input - baseAmount;
  return {
    baseAmount,
    gstAmount,
    cgst: gstAmount / 2,
    sgst: gstAmount / 2,
    totalAmount: input,
  };
}

export function calculateInflation(
  currentCost: number,
  annualInflationPercent: number,
  years: number
): {
  futureCost: number;
  purchasingPowerToday: number;
  yearlyData: { year: number; label: string; futureCost: number; valueOfTodayMoney: number }[];
} {
  const cost = Math.max(0, currentCost);
  const r = Math.max(0, annualInflationPercent) / 100;
  const maxYears = Math.max(1, Math.min(40, Math.round(years)));
  const yearlyData = [];

  for (let y = 1; y <= maxYears; y++) {
    const future = cost * Math.pow(1 + r, y);
    const purchasingPower = cost / Math.pow(1 + r, y);
    yearlyData.push({
      year: y,
      label: `Yr ${y}`,
      futureCost: Math.round(future),
      valueOfTodayMoney: Math.round(purchasingPower),
    });
  }
  const last = yearlyData[yearlyData.length - 1];
  return {
    futureCost: last.futureCost,
    purchasingPowerToday: last.valueOfTodayMoney,
    yearlyData,
  };
}

export const NEW_REGIME_SLABS: TaxSlab[] = [
  { label: 'Up to ₹4,00,000', min: 0, max: 400000, rate: 0 },
  { label: '₹4,00,001 – ₹8,00,000', min: 400000, max: 800000, rate: 0.05 },
  { label: '₹8,00,001 – ₹12,00,000', min: 800000, max: 1200000, rate: 0.1 },
  { label: '₹12,00,001 – ₹16,00,000', min: 1200000, max: 1600000, rate: 0.15 },
  { label: '₹16,00,001 – ₹20,00,000', min: 1600000, max: 2000000, rate: 0.2 },
  { label: '₹20,00,001 – ₹24,00,000', min: 2000000, max: 2400000, rate: 0.25 },
  { label: 'Above ₹24,00,000', min: 2400000, max: null, rate: 0.3 },
];

export function getOldRegimeSlabs(ageGroup: TaxAgeGroup): TaxSlab[] {
  if (ageGroup === 'superSenior80plus') {
    return [
      { label: 'Up to ₹5,00,000', min: 0, max: 500000, rate: 0 },
      { label: '₹5,00,001 – ₹10,00,000', min: 500000, max: 1000000, rate: 0.2 },
      { label: 'Above ₹10,00,000', min: 1000000, max: null, rate: 0.3 },
    ];
  }
  if (ageGroup === 'senior60to79') {
    return [
      { label: 'Up to ₹3,00,000', min: 0, max: 300000, rate: 0 },
      { label: '₹3,00,001 – ₹5,00,000', min: 300000, max: 500000, rate: 0.05 },
      { label: '₹5,00,001 – ₹10,00,000', min: 500000, max: 1000000, rate: 0.2 },
      { label: 'Above ₹10,00,000', min: 1000000, max: null, rate: 0.3 },
    ];
  }
  return [
    { label: 'Up to ₹2,50,000', min: 0, max: 250000, rate: 0 },
    { label: '₹2,50,001 – ₹5,00,000', min: 250000, max: 500000, rate: 0.05 },
    { label: '₹5,00,001 – ₹10,00,000', min: 500000, max: 1000000, rate: 0.2 },
    { label: 'Above ₹10,00,000', min: 1000000, max: null, rate: 0.3 },
  ];
}

function computeSurcharge(taxableIncome: number, taxAfterRebate: number, regime: 'new' | 'old'): number {
  let rate = 0;
  if (taxableIncome > 50000000) rate = regime === 'new' ? 0.25 : 0.37;
  else if (taxableIncome > 20000000) rate = 0.25;
  else if (taxableIncome > 10000000) rate = 0.15;
  else if (taxableIncome > 5000000) rate = 0.1;
  return taxAfterRebate * rate;
}

export function calculateIndianIncomeTax(params: {
  grossIncome: number;
  regime: 'new' | 'old';
  fy: TaxFinancialYear;
  isSalaried: boolean;
  ageGroup: TaxAgeGroup;
  deductionsOld: number;
}): TaxComputation {
  const grossIncome = Math.max(0, params.grossIncome);
  const standardDeduction = params.isSalaried
    ? params.regime === 'new'
      ? Math.min(75000, grossIncome)
      : Math.min(50000, grossIncome)
    : 0;
  const otherDeductions =
    params.regime === 'old' ? Math.max(0, Math.min(grossIncome - standardDeduction, params.deductionsOld)) : 0;

  const taxableIncome = Math.max(0, grossIncome - standardDeduction - otherDeductions);
  const slabs = params.regime === 'new' ? NEW_REGIME_SLABS : getOldRegimeSlabs(params.ageGroup);

  let slabTax = 0;
  const breakdown = slabs.map((slab) => {
    const upper = slab.max ?? Infinity;
    const taxableInSlab = Math.max(0, Math.min(taxableIncome, upper) - slab.min);
    const tax = taxableInSlab * slab.rate;
    slabTax += tax;
    return {
      slab: slab.label,
      rate: `${Math.round(slab.rate * 100)}%`,
      taxableInSlab: Math.round(taxableInSlab),
      tax: Math.round(tax),
    };
  });

  // Section 87A Rebate (for FY 2025-26 & FY 2026-27 verified rules)
  let rebate87A = 0;
  let marginalRelief = 0;
  if (params.regime === 'new') {
    if (taxableIncome <= 1200000) {
      rebate87A = Math.min(60000, slabTax);
    } else if (taxableIncome > 1200000) {
      // Marginal relief when taxable income slightly exceeds ₹12,00,000
      const excessOver12L = taxableIncome - 1200000;
      if (slabTax > excessOver12L) {
        marginalRelief = slabTax - excessOver12L;
      }
    }
  } else {
    if (taxableIncome <= 500000) {
      rebate87A = Math.min(12500, slabTax);
    }
  }

  const taxAfterRebate = Math.max(0, slabTax - rebate87A - marginalRelief);
  const surcharge = computeSurcharge(taxableIncome, taxAfterRebate, params.regime);
  const cess = (taxAfterRebate + surcharge) * 0.04;
  const totalTax = Math.round(taxAfterRebate + surcharge + cess);
  const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;
  const netAnnualIncome = Math.max(0, grossIncome - totalTax);

  return {
    grossIncome,
    standardDeduction,
    otherDeductions,
    taxableIncome,
    slabTax: Math.round(slabTax),
    rebate87A: Math.round(rebate87A),
    marginalRelief: Math.round(marginalRelief),
    taxAfterRebate: Math.round(taxAfterRebate),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax,
    effectiveRate,
    netAnnualIncome,
    netMonthlyIncome: Math.round(netAnnualIncome / 12),
    breakdown,
  };
}
