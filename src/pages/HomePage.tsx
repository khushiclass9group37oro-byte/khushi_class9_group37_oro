import { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  CreditCard,
  Landmark,
  Lightbulb,
  PieChart,
  PiggyBank,
  ReceiptText,
  RefreshCw,
  Shield,
  Target,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { CalculatorId, PageId } from '../types';
import { DAILY_TIPS, HOME_CATEGORIES } from '../data/learningData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenTool: (toolId: CalculatorId) => void;
  completedLessonsCount: number;
  totalLessonsCount: number;
}

const ICON_MAP: Record<string, typeof Wallet> = {
  Wallet,
  PieChart,
  PiggyBank,
  Landmark,
  TrendingUp,
  ReceiptText,
  CreditCard,
  Compass,
};

const PLATFORM_STATS = [
  { value: '60+', label: 'Financial Learning Topics', note: 'Across 6 structured modules' },
  { value: '10+', label: 'Interactive Financial Tools', note: 'Planners, calculators & trackers' },
  { value: '20+', label: 'Practice Quizzes', note: '30 MCQs with explanations' },
  { value: '100%', label: 'Beginner-Friendly Learning', note: 'Built for Indian youth in ₹' },
];

const WHY_MATTERS = [
  {
    title: 'Make smarter financial decisions',
    description: 'Compare real costs, spot hidden fees, and say yes to what genuinely matters.',
    icon: Compass,
  },
  {
    title: 'Avoid unnecessary debt',
    description: 'Understand EMIs, credit scores, and minimum-due traps before borrowing.',
    icon: Shield,
  },
  {
    title: 'Build healthy saving habits',
    description: 'Turn small monthly amounts into emergency funds and goal milestones.',
    icon: PiggyBank,
  },
  {
    title: 'Understand Indian taxes',
    description: 'Demystify FY 2026–27 slabs, PAN, Form 16, GST, and filing your first ITR.',
    icon: ReceiptText,
  },
  {
    title: 'Plan for future goals',
    description: 'Map out laptops, higher studies, travel, and early long-term wealth.',
    icon: Target,
  },
  {
    title: 'Become financially independent',
    description: 'Gain practical confidence as you move from college to your first salary.',
    icon: CheckCircle2,
  },
];

const FEATURED_TOOLS: { id: CalculatorId; title: string; desc: string; icon: typeof Calculator }[] = [
  {
    id: 'budget',
    title: 'Monthly Budget Calculator',
    desc: 'Track income, expenses, and compare against the 50/30/20 rule.',
    icon: PieChart,
  },
  {
    id: 'savings',
    title: 'Savings Goal Calculator',
    desc: 'Calculate exact monthly savings needed for a laptop, trip, or fee.',
    icon: PiggyBank,
  },
  {
    id: 'tax',
    title: 'Income Tax Estimator',
    desc: 'Compare FY 2026–27 New vs Old tax regimes in seconds.',
    icon: ReceiptText,
  },
  {
    id: 'sip',
    title: 'SIP Calculator',
    desc: 'Visualise hypothetical long-term compounding on monthly SIPs.',
    icon: TrendingUp,
  },
  {
    id: 'emergency',
    title: 'Emergency Fund Calculator',
    desc: 'Size your 3 to 6 month safety cushion for unexpected expenses.',
    icon: Shield,
  },
];

export function HomePage({
  onNavigate,
  onOpenModule,
  onOpenTool,
  completedLessonsCount,
  totalLessonsCount,
}: HomePageProps) {
  const [tipIndex, setTipIndex] = useState(() => new Date().getDate() % DAILY_TIPS.length);
  const currentTip = DAILY_TIPS[tipIndex];

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % DAILY_TIPS.length);
  };

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#0284C7] tracking-wide mb-3">
                Made Simple for School &amp; College Students · India (₹)
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#142B4A] leading-[1.12] tracking-tight">
                Learn Money the Easy Way.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                No confusing words or boring math. Simple lessons, pocket-money planners, fun quizzes, and Indian tax basics explained with everyday examples.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('learn');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] text-white font-semibold text-sm transition-colors"
                >
                  Start Easy Lessons
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('budget');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#142B4A] border border-slate-300 font-semibold text-sm transition-colors"
                >
                  Try Pocket-Money Planner
                </button>
              </div>
              {completedLessonsCount > 0 && (
                <p className="mt-5 text-sm text-[#059669] font-medium">
                  Your progress: {completedLessonsCount} of {totalLessonsCount} easy lessons finished
                </p>
              )}
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
                <SafeImage
                  src="/src/assets/images/hero_youth_finance_1798532151832.jpg"
                  alt="Young Indian student managing personal finances with a laptop showing savings charts, a smartphone, and a glass savings jar filled with rupee coins"
                  className="w-full h-full object-cover aspect-[4/3]"
                  fallbackLabel="Take control of your money with MoneyWise"
                />
              </div>
            </div>
          </div>

          {/* 3 Easy Steps for Beginners */}
          <div className="mt-10 rounded-2xl bg-[#F0F9FF] border border-[#38BDF8]/35 p-5 sm:p-6">
            <p className="text-xs font-semibold text-[#0284C7] mb-3">
              New here? Start with these 3 easy steps:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => {
                  onOpenModule('mod-1');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left bg-white rounded-xl border border-slate-200/90 hover:border-[#38BDF8] p-4 transition-colors"
              >
                <span className="text-xs font-bold text-[#0284C7]">Step 1</span>
                <p className="text-sm font-bold text-[#142B4A] mt-0.5">Read one 3-minute lesson</p>
                <p className="text-xs text-slate-600 mt-1">Learn Needs vs Wants using simple school &amp; home examples.</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('savings');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left bg-white rounded-xl border border-slate-200/90 hover:border-[#10B981] p-4 transition-colors"
              >
                <span className="text-xs font-bold text-[#059669]">Step 2</span>
                <p className="text-sm font-bold text-[#142B4A] mt-0.5">Set a small savings goal</p>
                <p className="text-xs text-slate-600 mt-1">Plan for a bicycle, headphones, or a laptop with a progress bar.</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('quizzes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left bg-white rounded-xl border border-slate-200/90 hover:border-[#38BDF8] p-4 transition-colors"
              >
                <span className="text-xs font-bold text-[#142B4A]">Step 3</span>
                <p className="text-sm font-bold text-[#142B4A] mt-0.5">Play a quick 5-question quiz</p>
                <p className="text-xs text-slate-600 mt-1">Test yourself and earn fun badges like Smart Saver.</p>
              </button>
            </div>
          </div>

          {/* 4-column Platform Statistics Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLATFORM_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-[#F8FAFC] border border-slate-200/90 p-5"
              >
                <p className="text-3xl font-extrabold font-display text-[#142B4A] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1E293B]">{stat.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Learning Categories */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#0284C7] mb-1">Guided Curriculum</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142B4A]">
              Explore Learning Categories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('learn');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B4A] hover:text-[#10B981] transition-colors whitespace-nowrap shrink-0"
          >
            View all modules
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOME_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Wallet;
            return (
              <div
                key={cat.id}
                className="group bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#38BDF8]/60"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#142B4A]/5 group-hover:bg-[#10B981]/10 flex items-center justify-center text-[#142B4A] group-hover:text-[#059669] transition-colors mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#142B4A]">{cat.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{cat.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (cat.targetPage) {
                      onNavigate(cat.targetPage);
                    } else if (cat.moduleId) {
                      onOpenModule(cat.moduleId);
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] group-hover:text-[#142B4A] transition-colors"
                >
                  Explore Now
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily Financial Tip + Why Financial Literacy Matters */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Why It Matters */}
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-[#0284C7] mb-1">Built for Real Life</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142B4A]">
              Why Financial Literacy Matters
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Practical money knowledge helps students, college learners, and young professionals navigate India’s digital economy with confidence.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_MATTERS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-xl border border-slate-200 p-4 flex items-start gap-3.5"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#10B981]/10 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#142B4A]">{item.title}</h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Financial Tip Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#142B4A] text-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
                  <Lightbulb className="w-4 h-4 text-[#F59E0B]" />
                  Daily Financial Tip
                </span>
                <span className="text-xs text-slate-300">{currentTip.category}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">{currentTip.title}</h3>
              <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">{currentTip.tip}</p>
              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs text-slate-300 tabular-nums">
                  Tip {tipIndex + 1} of {DAILY_TIPS.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextTip}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Next Tip
                </button>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-amber-50 border border-amber-200/80 p-5">
              <p className="text-xs font-semibold text-amber-900">Money Challenge Spotlight</p>
              <h4 className="mt-1 text-base font-bold text-[#142B4A]">7-Day Saving Challenge</h4>
              <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                Start with just ₹20 on Day 1 and build up to ₹560 saved by the end of the week.
              </p>
              <button
                type="button"
                onClick={() => {
                  onNavigate('quizzes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A] hover:text-[#059669]"
              >
                Join Money Challenges
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Financial Tools */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#059669] mb-1">Interactive Calculators</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#142B4A]">
                Featured Financial Tools
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Try real numbers in Indian Rupees (₹) with instant formulas and visual charts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('tools');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Explore All Tools
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FEATURED_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    onOpenTool(tool.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left rounded-xl bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-[#10B981] p-4 transition-all hover:shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#142B4A] mb-3">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#142B4A]">{tool.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{tool.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                    Open
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
