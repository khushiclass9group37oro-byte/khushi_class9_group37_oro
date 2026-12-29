import { TaxFinancialYear } from '../types';

export const TAX_FY_INFO: Record<
  TaxFinancialYear,
  {
    fy: TaxFinancialYear;
    ay: string;
    period: string;
    note: string;
    newStdDeduction: string;
    oldStdDeduction: string;
    newRebateLimit: string;
    newMaxRebate: string;
    newZeroTaxSalaried: string;
    oldRebateLimit: string;
    oldMaxRebate: string;
  }
> = {
  'FY 2026-27': {
    fy: 'FY 2026-27',
    ay: 'AY 2027-28',
    period: '1 April 2026 – 31 March 2027',
    note: 'Default regime is the New Tax Regime with updated slabs and Section 87A rebate up to ₹12 lakh taxable income (₹12.75 lakh effective for salaried individuals).',
    newStdDeduction: '₹75,000',
    oldStdDeduction: '₹50,000',
    newRebateLimit: '₹12,00,000',
    newMaxRebate: '₹60,000',
    newZeroTaxSalaried: '₹12,75,000',
    oldRebateLimit: '₹5,00,000',
    oldMaxRebate: '₹12,500',
  },
  'FY 2025-26': {
    fy: 'FY 2025-26',
    ay: 'AY 2026-27',
    period: '1 April 2025 – 31 March 2026',
    note: 'Revised New Tax Regime slabs introduced in Union Budget 2025 apply with ₹75,000 standard deduction and Section 87A rebate up to ₹12 lakh taxable income.',
    newStdDeduction: '₹75,000',
    oldStdDeduction: '₹50,000',
    newRebateLimit: '₹12,00,000',
    newMaxRebate: '₹60,000',
    newZeroTaxSalaried: '₹12,75,000',
    oldRebateLimit: '₹5,00,000',
    oldMaxRebate: '₹12,500',
  },
};

export const NEW_REGIME_SLAB_ROWS = [
  { slab: 'Up to ₹4,00,000', rate: 'Nil (0%)', example: '₹0' },
  { slab: '₹4,00,001 to ₹8,00,000', rate: '5%', example: 'Up to ₹20,000' },
  { slab: '₹8,00,001 to ₹12,00,000', rate: '10%', example: 'Up to ₹40,000' },
  { slab: '₹12,00,001 to ₹16,00,000', rate: '15%', example: 'Up to ₹60,000' },
  { slab: '₹16,00,001 to ₹20,00,000', rate: '20%', example: 'Up to ₹80,000' },
  { slab: '₹20,00,001 to ₹24,00,000', rate: '25%', example: 'Up to ₹1,00,000' },
  { slab: 'Above ₹24,00,000', rate: '30%', example: '30% of excess' },
];

export const OLD_REGIME_SLAB_ROWS = [
  { slab: 'Up to ₹2,50,000', rate: 'Nil (0%)', note: '₹3L for 60–79 yrs · ₹5L for 80+ yrs' },
  { slab: '₹2,50,001 to ₹5,00,000', rate: '5%', note: 'Section 87A rebate up to ₹12,500' },
  { slab: '₹5,00,001 to ₹10,00,000', rate: '20%', note: 'Popular deductions allowed' },
  { slab: 'Above ₹10,00,000', rate: '30%', note: 'Plus surcharge & 4% cess' },
];

export const FIVE_HEADS_OF_INCOME = [
  {
    title: 'Income from Salary',
    description: 'Regular wages, stipends treated as salary, allowances, and bonuses paid by an employer.',
    example: 'Monthly salary of ₹50,000 from an IT company.',
  },
  {
    title: 'Income from House Property',
    description: 'Rental income earned from owning a house, flat, or commercial building.',
    example: 'Rent collected from a tenant living in your flat.',
  },
  {
    title: 'Business or Profession',
    description: 'Profits earned from running a shop, startup, freelance coding, design, or tutoring practice.',
    example: 'Net profit from freelance graphic design work.',
  },
  {
    title: 'Capital Gains',
    description: 'Profit earned when you sell investments such as shares, mutual funds, gold, or property.',
    example: 'Selling mutual fund units for more than your purchase cost.',
  },
  {
    title: 'Income from Other Sources',
    description: 'Savings account interest, FD/RD interest, dividends, or taxable gifts above prescribed limits.',
    example: '₹4,500 annual interest earned on a Fixed Deposit.',
  },
];

export const TAX_GLOSSARY = [
  {
    term: 'PAN',
    fullName: 'Permanent Account Number',
    meaning: 'A unique 10-character alphanumeric ID issued by the Income Tax Department to track financial transactions, bank accounts, and tax filings.',
  },
  {
    term: 'TAN',
    fullName: 'Tax Deduction and Collection Account Number',
    meaning: 'A 10-digit ID required by employers or businesses that deduct or collect tax at source (TDS/TCS).',
  },
  {
    term: 'Aadhaar–PAN Linking',
    fullName: 'Mandatory Identity Verification Link',
    meaning: 'Linking your Aadhaar with your PAN on the e-Filing portal keeps your PAN active and enables smooth tax filing and refunds.',
  },
  {
    term: 'Form 16',
    fullName: 'Employer TDS Certificate',
    meaning: 'A document issued by your employer each year showing your salary breakup and the TDS already deducted and deposited.',
  },
  {
    term: 'Form 26AS',
    fullName: 'Annual Tax Credit Statement',
    meaning: 'A consolidated statement listing taxes already paid or deducted on your behalf (TDS, TCS, advance tax, self-assessment tax).',
  },
  {
    term: 'AIS',
    fullName: 'Annual Information Statement',
    meaning: 'A detailed summary on the e-Filing portal covering bank interest, dividends, securities trades, and high-value transactions.',
  },
  {
    term: 'TDS',
    fullName: 'Tax Deducted at Source',
    meaning: 'Tax collected in advance by an employer, bank, or client before paying out salary, large FD interest, or freelance fees.',
  },
  {
    term: 'ITR',
    fullName: 'Income Tax Return',
    meaning: 'The official online form you submit each assessment year to report your income, claim deductions/refunds, and finalize taxes.',
  },
  {
    term: 'Tax Deductions',
    fullName: 'Allowed Subtractions from Gross Income',
    meaning: 'Qualifying expenses or investments (like Sec 80C PPF/ELSS or 80D health insurance under the Old Regime) that reduce taxable income.',
  },
  {
    term: 'Tax Exemptions',
    fullName: 'Income Excluded from Tax',
    meaning: 'Specific income portions that are excluded from taxation under prescribed rules (e.g., certain allowances under Old Regime or agricultural income).',
  },
  {
    term: 'Tax Rebate',
    fullName: 'Direct Reduction in Tax Payable',
    meaning: 'Under Section 87A, eligible resident individuals get a direct reduction from calculated tax — making tax ₹0 up to ₹12 lakh taxable income in the New Regime.',
  },
];

export const ITR_FILING_STEPS = [
  {
    step: '1',
    title: 'Understand your income sources',
    detail: 'List every source earned between 1 April and 31 March: salary, freelancing, bank/FD interest, or capital gains.',
  },
  {
    step: '2',
    title: 'Collect financial documents',
    detail: 'Gather PAN, Aadhaar, bank statements, FD interest certificates, rent receipts, and investment proofs (if using Old Regime).',
  },
  {
    step: '3',
    title: 'Check Form 16, Form 26AS & AIS',
    detail: 'Match your employer’s Form 16 and bank interest against AIS and Form 26AS on the portal so nothing is missed.',
  },
  {
    step: '4',
    title: 'Calculate taxable income',
    detail: 'Subtract standard deduction (₹75,000 New / ₹50,000 Old for salaried) and eligible deductions to find net taxable income.',
  },
  {
    step: '5',
    title: 'Compare New vs Old tax regime',
    detail: 'Remember the New Regime is the default. Choose Old Regime only if your eligible deductions make it cheaper.',
  },
  {
    step: '6',
    title: 'Select the right ITR form',
    detail: 'Most salaried beginners with simple income up to ₹50 lakh use ITR-1 (Sahaj); freelancers or capital gains require other forms.',
  },
  {
    step: '7',
    title: 'File on the official portal',
    detail: 'Log in at incometax.gov.in, review pre-filled data carefully, pay any remaining self-assessment tax, and submit.',
  },
  {
    step: '8',
    title: 'E-verify your return',
    detail: 'Complete verification (most easily via Aadhaar OTP) within 30 days so the Income Tax Department processes your return.',
  },
];
