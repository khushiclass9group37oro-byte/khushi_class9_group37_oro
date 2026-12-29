import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Lightbulb,
  Search,
  Sparkles,
} from 'lucide-react';
import { LEARNING_MODULES } from '../data/learningData';
import { SafeImage } from '../components/SafeImage';

interface LearnPageProps {
  completedLessons: string[];
  onToggleLesson: (lessonId: string, lessonTitle: string) => void;
  initialModuleId?: string;
  onGoToBudget: () => void;
}

export function LearnPage({
  completedLessons,
  onToggleLesson,
  initialModuleId,
  onGoToBudget,
}: LearnPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModuleId, setSelectedModuleId] = useState(initialModuleId || LEARNING_MODULES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    const mod = LEARNING_MODULES.find((m) => m.id === (initialModuleId || LEARNING_MODULES[0].id));
    return mod?.lessons[0].id || LEARNING_MODULES[0].lessons[0].id;
  });
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const totalLessons = useMemo(
    () => LEARNING_MODULES.reduce((sum, m) => sum + m.lessons.length, 0),
    []
  );
  const overallPercent = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LEARNING_MODULES;
    return LEARNING_MODULES.filter(
      (mod) =>
        mod.title.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.category.toLowerCase().includes(q) ||
        mod.lessons.some(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.intro.toLowerCase().includes(q) ||
            l.content.some((p) => p.toLowerCase().includes(q))
        )
    );
  }, [searchQuery]);

  const activeModule =
    LEARNING_MODULES.find((m) => m.id === selectedModuleId) || LEARNING_MODULES[0];
  const activeLesson =
    activeModule.lessons.find((l) => l.id === selectedLessonId) || activeModule.lessons[0];

  const isCompleted = completedLessons.includes(activeLesson.id);
  const selectedAnswer = quizAnswers[activeLesson.id];

  const handleSelectModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    const mod = LEARNING_MODULES.find((m) => m.id === moduleId);
    if (mod) {
      setSelectedLessonId(mod.lessons[0].id);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#0284C7] mb-1">Learning Hub</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142B4A]">
            Learn Personal Finance Step by Step
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
            Six beginner-friendly modules packed with Indian examples, practical rupee math, key takeaways, and quick knowledge checks.
          </p>
          <div className="mt-5 max-w-md">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-1.5">
              <span>Overall Progress</span>
              <span className="tabular-nums font-semibold text-[#142B4A]">
                {completedLessons.length} / {totalLessons} lessons ({overallPercent}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-[#10B981] transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-slate-200">
          <SafeImage
            src="/src/assets/images/learn_hub_banner_1798532151560.jpg"
            alt="Financial learning notebook, calculator, rupee coins, and growing plant"
            className="w-full h-full object-cover min-h-[180px]"
            fallbackLabel="6 guided financial literacy modules"
          />
        </div>
      </div>

      {/* Search & Module Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons (e.g., UPI, 50/30/20, SIP, credit score)..."
            className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
          />
        </div>
        <p className="text-xs text-slate-500">
          Showing {filteredModules.length} of {LEARNING_MODULES.length} modules
        </p>
      </div>

      {/* Module Selector Grid */}
      {filteredModules.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-medium text-[#142B4A]">No modules match “{searchQuery}”</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-3 text-xs font-semibold text-[#0284C7] hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredModules.map((mod) => {
            const doneCount = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const modPct = Math.round((doneCount / mod.lessons.length) * 100);
            const active = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(mod.id)}
                className={`text-left rounded-xl p-4 border transition-all ${
                  active
                    ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-sm'
                    : 'bg-white text-[#1E293B] border-slate-200 hover:border-[#38BDF8]'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className={active ? 'text-[#38BDF8] font-semibold' : 'text-[#0284C7] font-semibold'}>
                    Module {mod.number}
                  </span>
                  <span className={`tabular-nums ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {doneCount}/{mod.lessons.length} done
                  </span>
                </div>
                <h2 className="text-sm font-bold leading-snug">{mod.title}</h2>
                <p className={`mt-1 text-xs line-clamp-2 ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                  {mod.description}
                </p>
                <div className={`mt-3 h-1.5 rounded-full overflow-hidden ${active ? 'bg-white/20' : 'bg-slate-100'}`}>
                  <div
                    className="h-full bg-[#10B981] transition-all"
                    style={{ width: `${modPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Two-Column Lesson Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson List Sidebar */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
          <div className="px-2 pb-2 border-b border-slate-100">
            <p className="text-xs font-semibold text-[#0284C7]">Module {activeModule.number}</p>
            <h3 className="text-base font-bold text-[#142B4A]">{activeModule.title}</h3>
          </div>
          {activeModule.lessons.map((lesson, idx) => {
            const done = completedLessons.includes(lesson.id);
            const selected = lesson.id === activeLesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedLessonId(lesson.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-3 transition-colors ${
                  selected ? 'bg-[#F0F9FF] text-[#142B4A]' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#10B981] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4.5 h-4.5 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className={`text-sm leading-snug ${selected ? 'font-semibold' : 'font-medium'}`}>
                    {idx + 1}. {lesson.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{lesson.duration}</p>
                </div>
              </button>
            );
          })}
          {activeModule.id === 'mod-2' && (
            <button
              type="button"
              onClick={onGoToBudget}
              className="w-full mt-2 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#10B981]/10 hover:bg-[#10B981]/20 text-[#059669] text-xs font-semibold transition-colors"
            >
              Try the ₹20,000 Budget Planner
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </aside>

        {/* Active Lesson Content */}
        <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{activeModule.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeLesson.duration}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onToggleLesson(activeLesson.id, activeLesson.title)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                isCompleted
                  ? 'bg-[#10B981] text-white hover:bg-[#059669]'
                  : 'bg-slate-100 text-[#142B4A] hover:bg-slate-200'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Completed' : 'Mark as Completed'}
            </button>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#142B4A]">{activeLesson.title}</h2>
            <div className="mt-3 rounded-xl bg-[#F0F9FF] border border-[#38BDF8]/30 p-3.5">
              <p className="text-[11px] font-bold text-[#0284C7] mb-0.5">In Simple Words</p>
              <p className="text-sm sm:text-[15px] font-medium text-[#142B4A] leading-relaxed">
                {activeLesson.intro}
              </p>
            </div>
          </div>

          <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-[70ch]">
            {activeLesson.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Real-Life Indian Example */}
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5">
            <p className="text-xs font-semibold text-[#059669] mb-1">Real-Life Example</p>
            <h3 className="text-base font-bold text-[#142B4A]">{activeLesson.example.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{activeLesson.example.scenario}</p>
            {activeLesson.example.breakdown && (
              <div className="mt-4 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {activeLesson.example.breakdown.map((row) => (
                  <div key={row.label} className="py-2.5 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <div>
                      <span className="font-medium text-[#1E293B]">{row.label}</span>
                      {row.note && <span className="text-xs text-slate-500 ml-2">{row.note}</span>}
                    </div>
                    <span className="font-mono font-semibold text-[#142B4A] tabular-nums">{row.value}</span>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-3 text-xs font-medium text-[#142B4A] flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>{activeLesson.example.takeaway}</span>
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="rounded-xl bg-[#F0F9FF] border border-[#38BDF8]/30 p-5">
            <h3 className="text-sm font-bold text-[#142B4A] flex items-center gap-1.5 mb-2.5">
              <Sparkles className="w-4 h-4 text-[#0284C7]" />
              Key Takeaways
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {activeLesson.keyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Knowledge Check */}
          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs font-semibold text-[#0284C7] mb-1">Knowledge Check</p>
            <h3 className="text-base font-bold text-[#142B4A]">{activeLesson.check.question}</h3>
            <div className="mt-3 space-y-2">
              {activeLesson.check.options.map((opt, idx) => {
                const chosen = selectedAnswer === idx;
                const isCorrect = idx === activeLesson.check.correctIndex;
                let style = 'bg-white border-slate-200 hover:border-[#38BDF8] text-slate-700';
                if (selectedAnswer !== undefined) {
                  if (isCorrect) style = 'bg-emerald-50 border-[#10B981] text-emerald-900 font-medium';
                  else if (chosen) style = 'bg-red-50 border-red-400 text-red-900';
                  else style = 'bg-slate-50 border-slate-200 text-slate-500';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, [activeLesson.id]: idx }))}
                    className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedAnswer !== undefined && (
              <p
                className={`mt-3 text-xs font-medium p-3 rounded-lg ${
                  selectedAnswer === activeLesson.check.correctIndex
                    ? 'bg-emerald-50 text-emerald-900'
                    : 'bg-amber-50 text-amber-900'
                }`}
              >
                {selectedAnswer === activeLesson.check.correctIndex ? 'Correct! ' : 'Not quite. '}
                {activeLesson.check.explanation}
              </p>
            )}
          </div>

          {activeModule.id === 'mod-5' && (
            <p className="text-xs text-slate-500 italic">
              Educational disclaimer: Investment examples are illustrative only. Market-linked investment returns fluctuate and are never guaranteed.
            </p>
          )}
        </article>
      </div>
    </div>
  );
}
