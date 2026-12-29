import { BoxKey, LearnLessonCard, MoneyScenario, QuizQuestion, SortItem } from '../types';

export const MONEY_BOX_META: Record<
  BoxKey,
  {
    key: BoxKey;
    label: string;
    shortDesc: string;
    bgSoft: string;
    bgSolid: string;
    border: string;
    ink: string;
    chartColor: string;
    suggested: number;
    suggestedPct: string;
    examples: string;
  }
> = {
  needs: {
    key: 'needs',
    label: 'Needs',
    shortDesc: 'Food, school books, clothes, medicine, and essential things.',
    bgSoft: 'bg-[#FEF9C3]',
    bgSolid: 'bg-[#FACC15]',
    border: 'border-[#FACC15]',
    ink: 'text-[#713F12]',
    chartColor: '#FACC15',
    suggested: 500,
    suggestedPct: '50%',
    examples: 'Food, clothes, education and essential expenses.',
  },
  wants: {
    key: 'wants',
    label: 'Wants',
    shortDesc: 'Games, movies, pizza, toys, and fun optional treats.',
    bgSoft: 'bg-[#FCE7F3]',
    bgSolid: 'bg-[#F472B6]',
    border: 'border-[#F472B6]',
    ink: 'text-[#831843]',
    chartColor: '#F472B6',
    suggested: 200,
    suggestedPct: '20%',
    examples: 'Games, entertainment, outings and optional purchases.',
  },
  savings: {
    key: 'savings',
    label: 'Savings',
    shortDesc: 'Money kept safe for future goals and sudden surprises.',
    bgSoft: 'bg-[#DCFCE7]',
    bgSolid: 'bg-[#34D399]',
    border: 'border-[#34D399]',
    ink: 'text-[#065F46]',
    chartColor: '#34D399',
    suggested: 200,
    suggestedPct: '20%',
    examples: 'Emergency funds and future goals.',
  },
  tax: {
    key: 'tax',
    label: 'Tax',
    shortDesc: 'A shared contribution that helps build schools, roads & hospitals.',
    bgSoft: 'bg-[#E0F2FE]',
    bgSolid: 'bg-[#38BDF8]',
    border: 'border-[#38BDF8]',
    ink: 'text-[#0C4A6E]',
    chartColor: '#38BDF8',
    suggested: 100,
    suggestedPct: '10%',
    examples: 'Illustrative contribution towards public services.',
  },
};

export const LEARN_BOX_CARDS: LearnLessonCard[] = [
  {
    key: 'needs',
    title: 'Box 1: Needs (Yellow Box)',
    percentLabel: '50% · ₹500 out of ₹1,000',
    sampleAmount: 500,
    shortDesc: 'Needs are the important things you must have every day to stay healthy, safe, and ready to learn.',
    points: [
      'Healthy food and clean drinking water.',
      'School fees, textbooks, notebooks, and pencils.',
      'Basic clothes and medicines when you feel sick.',
      'School bus or safe travel to school.',
    ],
    tip: 'Always fill your Yellow Needs Box FIRST before spending on fun extras!',
  },
  {
    key: 'wants',
    title: 'Box 2: Wants (Pink Box)',
    percentLabel: '20% · ₹200 out of ₹1,000',
    sampleAmount: 200,
    shortDesc: 'Wants are fun things that make life exciting, even though you can still live happily without them.',
    points: [
      'Video games, mobile game coins, and toys.',
      'Movie tickets, outings, and extra ice-cream or pizza.',
      'Expensive headphones or trendy branded items.',
    ],
    tip: 'Fun is great! Just make sure your Pink Wants Box never steals from Needs or Savings.',
  },
  {
    key: 'savings',
    title: 'Box 3: Savings (Green Box)',
    percentLabel: '20% · ₹200 out of ₹1,000',
    sampleAmount: 200,
    shortDesc: 'Savings means keeping some money aside today so you can buy big goals or stay safe tomorrow.',
    points: [
      'Helps you buy bigger things like a bicycle, phone, or laptop.',
      'Creates an emergency fund for unexpected repairs or needs.',
      'Small regular savings grow into big amounts over time.',
    ],
    tip: 'Think of your Green Savings Box as a gift to your future self!',
  },
  {
    key: 'tax',
    title: 'Box 4: Tax (Blue Box)',
    percentLabel: '10% · ₹100 out of ₹1,000 (example)',
    sampleAmount: 100,
    shortDesc: 'Tax is money collected by the government to run our country and provide services we all share.',
    points: [
      'Helps build government schools, hospitals, and parks.',
      'Pays for smooth roads, streetlights, and public buses.',
      'Note: In real life, school pocket money is NOT taxed — ₹100 is just a learning example!',
    ],
    tip: 'Your Blue Tax Box shows how everyone chips in a little to help the whole community.',
  },
];

export const SORT_ITEMS: SortItem[] = [
  {
    id: 'rice',
    name: 'Rice',
    correct: 'need',
    emoji: '🍚',
    explanation: 'Rice is a need because everyday food keeps your body healthy and strong.',
  },
  {
    id: 'school-books',
    name: 'School books',
    correct: 'need',
    emoji: '📚',
    explanation: 'School books are a need because they support your education.',
  },
  {
    id: 'medicine',
    name: 'Medicine',
    correct: 'need',
    emoji: '💊',
    explanation: 'Medicine is a need because it helps you stay healthy and recover when sick.',
  },
  {
    id: 'clothes',
    name: 'Clothes',
    correct: 'need',
    emoji: '👕',
    explanation: 'Basic clothes and school uniforms are a need for everyday comfort and protection.',
  },
  {
    id: 'mobile-games',
    name: 'Mobile games',
    correct: 'want',
    emoji: '🎮',
    explanation: 'Mobile games are a want because they are fun entertainment, not essential for living.',
  },
  {
    id: 'movie-tickets',
    name: 'Movie tickets',
    correct: 'want',
    emoji: '🎟️',
    explanation: 'Movie tickets are generally a want because entertainment is optional.',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    correct: 'want',
    emoji: '🍕',
    explanation: 'Pizza is a want — it is a yummy treat, while regular home food covers your daily need.',
  },
  {
    id: 'toys',
    name: 'Toys',
    correct: 'want',
    emoji: '🧸',
    explanation: 'Toys are a want because they are enjoyable extras rather than essentials.',
  },
  {
    id: 'expensive-headphones',
    name: 'Expensive headphones',
    correct: 'want',
    emoji: '🎧',
    explanation: 'Expensive headphones are a want because you do not need pricey luxury gadgets to study.',
  },
  {
    id: 'school-fees',
    name: 'School fees',
    correct: 'need',
    emoji: '🏫',
    explanation: 'School fees are a need because learning helps build your future.',
  },
];

export const REAL_LIFE_SCENARIOS: MoneyScenario[] = [
  {
    id: 'sc-books-movie',
    title: 'Books vs Movie Night',
    situation:
      'You have ₹500. You need to buy school books costing ₹250. Your friends invite you to a movie costing ₹200. What will you do?',
    amount: '₹500',
    choices: [
      {
        label: 'Buy the books (₹250), skip the movie, and save ₹250.',
        tone: 'great',
        result: 'Super smart! Your school need is covered and your Green Savings Box grows by ₹250.',
      },
      {
        label: 'Buy the books (₹250), watch the movie (₹200), and save ₹50.',
        tone: 'okay',
        result: 'Balanced choice! You covered your need first, enjoyed a treat within budget, and still saved ₹50.',
      },
      {
        label: 'Spend ₹200 on the movie and ₹300 on snacks, forgetting the books.',
        tone: 'oops',
        result: 'Uh oh! Wants took all your money, leaving nothing for your important school books.',
      },
    ],
  },
  {
    id: 'sc-birthday',
    title: 'Birthday Gift Money',
    situation: 'Your grandparents gift you ₹1,000 for your birthday! A flashy game costs ₹950. What is your plan?',
    amount: '₹1,000',
    choices: [
      {
        label: 'Put ₹500 in Savings, use ₹300 for fun, and keep ₹200 for school items.',
        tone: 'great',
        result: 'Awesome money balance! You enjoyed your birthday AND made your future goal much closer.',
      },
      {
        label: 'Save all ₹1,000 inside your piggy bank for a bicycle.',
        tone: 'great',
        result: 'Amazing patience! Saving the full gift gives your big goal a giant boost.',
      },
      {
        label: 'Spend ₹950 immediately on the flashy game.',
        tone: 'oops',
        result: 'Quick spending leaves only ₹50 left. Waiting 2 days before big buys helps avoid regret!',
      },
    ],
  },
  {
    id: 'sc-canteen',
    title: 'Daily Canteen Treats',
    situation: 'Every day you spend ₹30 on chips and cold drinks at the canteen instead of bringing snacks from home.',
    amount: '₹30 / day',
    choices: [
      {
        label: 'Bring snacks from home 4 days a week and treat yourself once a week.',
        tone: 'great',
        result: 'Smart habit! You save about ₹480 every month and still enjoy a weekly treat.',
      },
      {
        label: 'Keep spending ₹30 every single school day.',
        tone: 'oops',
        result: 'Small daily treats add up fast — ₹30 × 20 school days equals ₹600 every month!',
      },
      {
        label: 'Split your ₹30 into ₹15 savings and ₹15 simple snack.',
        tone: 'okay',
        result: 'Nice step! Cutting half still saves ₹300 every month for your future goals.',
      },
    ],
  },
  {
    id: 'sc-broken-bottle',
    title: 'Surprise Broken Water Bottle',
    situation: 'Your school water bottle cracks and you need a new one costing ₹250 right away.',
    amount: '₹250',
    choices: [
      {
        label: 'Use ₹250 from your Green Savings / Emergency Box to replace it.',
        tone: 'great',
        result: 'That is exactly why emergency savings exist! No panic and no borrowing needed.',
      },
      {
        label: 'Borrow money from a friend and spend your own money on comics.',
        tone: 'oops',
        result: 'Borrowing for small things while buying wants builds a bad debt habit.',
      },
      {
        label: 'Ask at home and pause your next movie outing until it is paid.',
        tone: 'okay',
        result: 'Good responsibility! Pausing a want to handle a need keeps your budget fair.',
      },
    ],
  },
];

export const PREDEFINED_SAVINGS_GOALS = [
  { name: 'Buy a laptop', targetAmount: 24000, monthlySavings: 2000 },
  { name: 'Bicycle', targetAmount: 8000, monthlySavings: 1000 },
  { name: 'Mobile phone', targetAmount: 15000, monthlySavings: 1500 },
  { name: 'Books set', targetAmount: 1800, monthlySavings: 300 },
  { name: 'Emergency fund', targetAmount: 5000, monthlySavings: 500 },
];

export const MONEY_JOURNEY_STEPS = [
  {
    id: 'earn',
    title: 'Earn Money',
    desc: 'Pocket money, gifts, chores, stipend, or a job.',
    color: 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]',
  },
  {
    id: 'plan',
    title: 'Plan Budget',
    desc: 'Sort money into Needs, Wants, Savings & Tax.',
    color: 'bg-[#FCE7F3] border-[#F472B6] text-[#831843]',
  },
  {
    id: 'spend',
    title: 'Spend Wisely',
    desc: 'Pay for important Needs first before fun Wants.',
    color: 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]',
  },
  {
    id: 'save',
    title: 'Save Money',
    desc: 'Keep some aside for big dreams & surprises.',
    color: 'bg-[#DCFCE7] border-[#34D399] text-[#065F46]',
  },
  {
    id: 'tax',
    title: 'Understand Tax',
    desc: 'Learn how Direct Tax & GST work in India.',
    color: 'bg-[#E0F2FE] border-[#38BDF8] text-[#0C4A6E]',
  },
  {
    id: 'services',
    title: 'Public Services',
    desc: 'Schools, hospitals, roads, buses & safety!',
    color: 'bg-[#DCFCE7] border-[#34D399] text-[#065F46]',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Income',
    question: 'What is "income"?',
    options: [
      'Money you spend on snacks',
      'Money you receive or earn',
      'A list of toys you want',
      'A fine paid to school',
    ],
    correctIndex: 1,
    explanation: 'Income is any money coming in — such as allowance, scholarship, stipend, or salary.',
  },
  {
    id: 'q2',
    topic: 'Expenses',
    question: 'Which of these is an example of an expense?',
    options: [
      'Keeping ₹100 in your piggy bank',
      'Receiving ₹500 on your birthday',
      'Paying ₹250 for school notebooks',
      'Winning a prize trophy',
    ],
    correctIndex: 2,
    explanation: 'An expense is money going out when you buy something or pay for a service.',
  },
  {
    id: 'q3',
    topic: 'Needs and wants',
    question: 'Which item is a "Need"?',
    options: ['Movie tickets', 'Mobile game coins', 'Medicine when you have fever', 'Fancy party balloons'],
    correctIndex: 2,
    explanation: 'Medicine is essential for your health, so it is a Need.',
  },
  {
    id: 'q4',
    topic: 'Budgeting',
    question: 'In our ₹1,000 four-box budget model, how much goes into the Yellow Needs box?',
    options: ['₹100 (10%)', '₹200 (20%)', '₹500 (50%)', '₹900 (90%)'],
    correctIndex: 2,
    explanation: 'In our exhibition budget challenge, half (50% = ₹500) goes to essential Needs first.',
  },
  {
    id: 'q5',
    topic: 'Savings',
    question: 'If you want to buy a ₹6,000 bicycle and save ₹1,000 every month, how long will it take?',
    options: ['3 months', '6 months', '10 months', '12 months'],
    correctIndex: 1,
    explanation: '₹6,000 ÷ ₹1,000 per month = 6 months!',
  },
  {
    id: 'q6',
    topic: 'Emergency funds',
    question: 'What is an emergency fund used for?',
    options: [
      'Buying a video game on launch day',
      'Unexpected important costs like urgent repairs or medical needs',
      'Ordering pizza every weekend',
      'Buying extra decorations',
    ],
    correctIndex: 1,
    explanation: 'Emergency savings protect you during sudden, unexpected real needs.',
  },
  {
    id: 'q7',
    topic: 'Taxes',
    question: 'What is "tax"?',
    options: [
      'Money collected by the government to help fund public services',
      'Free bonus money from a toy shop',
      'A password for your phone',
      'Extra pocket money from friends',
    ],
    correctIndex: 0,
    explanation: 'Taxes are collected by the government to pay for schools, roads, hospitals, buses, and safety.',
  },
  {
    id: 'q8',
    topic: 'GST',
    question: 'What does GST stand for in India?',
    options: [
      'Government School Time',
      'Goods and Services Tax',
      'Good Saving Tips',
      'General Student Ticket',
    ],
    correctIndex: 1,
    explanation: 'GST stands for Goods and Services Tax — an indirect tax applied on many things we buy.',
  },
  {
    id: 'q9',
    topic: 'Public services',
    question: 'Which of these is helped by the taxes people pay?',
    options: [
      'Government schools, hospitals, and public roads',
      'Someone’s private video game account',
      'Secret birthday surprises',
      'Your personal toy box',
    ],
    correctIndex: 0,
    explanation: 'Taxes fund shared public services like government schools, healthcare, roads, buses, and emergency safety.',
  },
  {
    id: 'q10',
    topic: 'Responsible spending',
    question: 'What is the smartest habit before buying a pricey "Want"?',
    options: [
      'Spend all your savings immediately',
      'Borrow money from everyone',
      'Check your budget and think if you really need it right now',
      'Never save any money',
    ],
    correctIndex: 2,
    explanation: 'Checking your budget first keeps Needs and Savings safe while still letting you enjoy Wants responsibly.',
  },
];
