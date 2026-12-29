export type NavTab = 'home' | 'learn' | 'budget' | 'savings' | 'tax' | 'quiz';

export type LearnSubTab = 'boxes' | 'sorter' | 'scenarios' | 'journey';

export type BoxKey = 'needs' | 'wants' | 'savings' | 'tax';

export interface BoxAllocation {
  needs: number;
  wants: number;
  savings: number;
  tax: number;
}

export interface SortItem {
  id: string;
  name: string;
  correct: 'need' | 'want';
  emoji: string;
  explanation: string;
}

export interface ScenarioChoice {
  label: string;
  tone: 'great' | 'okay' | 'oops';
  result: string;
}

export interface MoneyScenario {
  id: string;
  title: string;
  situation: string;
  amount: string;
  choices: ScenarioChoice[];
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SavedGoal {
  name: string;
  targetAmount: number;
  monthlySavings: number;
}

export interface LearnLessonCard {
  key: BoxKey;
  title: string;
  percentLabel: string;
  sampleAmount: number;
  shortDesc: string;
  points: string[];
  tip: string;
}
