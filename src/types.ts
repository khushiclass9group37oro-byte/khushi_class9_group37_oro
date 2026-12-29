export type PageId =
  | 'home'
  | 'learn'
  | 'budget'
  | 'savings'
  | 'investments'
  | 'tax'
  | 'tools'
  | 'quizzes'
  | 'dashboard'
  | 'about';

export type CalculatorId =
  | 'budget'
  | 'savings'
  | 'sip'
  | 'compound'
  | 'emergency'
  | 'emi'
  | 'tax'
  | 'gst'
  | 'inflation';

export type LearnerRole = 'School Student (15–18)' | 'College Student (18–23)' | 'Young Professional (20–28)';

export interface UserProfile {
  name: string;
  email: string;
  role: LearnerRole;
  joinedAt: string;
}

export type ExpenseBucket = 'Needs' | 'Wants';

export interface BudgetExpense {
  id: string;
  name: string;
  amount: number;
  bucket: ExpenseBucket;
  isDefault?: boolean;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentSavings: number;
  monthlyContribution: number;
  targetDate: string;
}

export interface KnowledgeCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonExample {
  title: string;
  scenario: string;
  breakdown?: { label: string; value: string; note?: string }[];
  takeaway: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  intro: string;
  content: string[];
  example: LessonExample;
  keyPoints: string[];
  check: KnowledgeCheck;
}

export interface LearningModule {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  accentColor: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizCategory {
  id: string;
  title: string;
  description: string;
  badgeId: string;
  questions: QuizQuestion[];
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  criteria: string;
}

export interface ChallengeDef {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  description: string;
  motivation: string;
  tasks: { id: string; label: string }[];
}

export interface ActivityEntry {
  id: string;
  title: string;
  category: 'lesson' | 'quiz' | 'budget' | 'savings' | 'challenge' | 'account';
  timestamp: string;
}

export interface TaxSlab {
  label: string;
  min: number;
  max: number | null;
  rate: number;
}

export interface TaxComputation {
  grossIncome: number;
  standardDeduction: number;
  otherDeductions: number;
  taxableIncome: number;
  slabTax: number;
  rebate87A: number;
  marginalRelief: number;
  taxAfterRebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
  netAnnualIncome: number;
  netMonthlyIncome: number;
  breakdown: { slab: string; rate: string; taxableInSlab: number; tax: number }[];
}

export type TaxFinancialYear = 'FY 2026-27' | 'FY 2025-26';
export type TaxAgeGroup = 'below60' | 'senior60to79' | 'superSenior80plus';
