import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Circle,
  Flame,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { BADGES, MONEY_CHALLENGES, QUIZ_CATEGORIES } from '../data/quizChallengeData';
import { formatPercent } from '../utils/format';

interface QuizzesPageProps {
  quizScores: Record<string, { bestScore: number; total: number; attempts: number }>;
  earnedBadges: string[];
  challengeProgress: Record<string, string[]>;
  onRecordQuizScore: (categoryId: string, categoryTitle: string, score: number, total: number) => void;
  onToggleChallengeTask: (challengeId: string, taskId: string, challengeTitle: string) => void;
}

export function QuizzesPage({
  quizScores,
  earnedBadges,
  challengeProgress,
  onRecordQuizScore,
  onToggleChallengeTask,
}: QuizzesPageProps) {
  const [activeTab, setActiveTab] = useState<'quizzes' | 'challenges' | 'badges'>('quizzes');
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [currentScore, setCurrentScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeCategory = QUIZ_CATEGORIES.find((c) => c.id === selectedCatId) || null;
  const activeQuestion = activeCategory?.questions[questionIdx] || null;

  const startQuiz = (categoryId: string) => {
    setSelectedCatId(categoryId);
    setQuestionIdx(0);
    setSelectedOpt(null);
    setCurrentScore(0);
    setFinished(false);
  };

  const handleChooseOption = (optIndex: number) => {
    if (selectedOpt !== null || !activeQuestion) return;
    setSelectedOpt(optIndex);
    if (optIndex === activeQuestion.correctIndex) {
      setCurrentScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (!activeCategory) return;
    if (questionIdx + 1 < activeCategory.questions.length) {
      setQuestionIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
      onRecordQuizScore(
        activeCategory.id,
        activeCategory.title,
        currentScore,
        activeCategory.questions.length
      );
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0284C7] mb-1">Practice &amp; Action</p>
          <h1 className="text-3xl font-bold text-[#142B4A]">
            Quizzes, Badges &amp; Money Challenges
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Test your knowledge across 6 categories, unlock achievement badges, and build daily saving habits.
          </p>
        </div>
        <div className="flex p-1 bg-slate-200/70 rounded-xl shrink-0">
          {[
            { id: 'quizzes', label: 'Practice Quizzes' },
            { id: 'challenges', label: 'Money Challenges' },
            { id: 'badges', label: `Badges (${earnedBadges.length}/${BADGES.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id as 'quizzes' | 'challenges' | 'badges');
                setSelectedCatId(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === tab.id ? 'bg-white text-[#142B4A] shadow-xs' : 'text-slate-600 hover:text-[#142B4A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* QUIZZES TAB */}
      {activeTab === 'quizzes' && (
        <>
          {!activeCategory ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {QUIZ_CATEGORIES.map((cat) => {
                const record = quizScores[cat.id];
                const pct = record && record.total > 0 ? Math.round((record.bestScore / record.total) * 100) : null;
                return (
                  <div
                    key={cat.id}
                    className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-[#38BDF8] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-[#0284C7] font-semibold">{cat.questions.length} questions</span>
                        {pct !== null ? (
                          <span className={`font-mono font-semibold ${pct >= 60 ? 'text-[#059669]' : 'text-amber-600'}`}>
                            Best: {record.bestScore}/{record.total} ({pct}%)
                          </span>
                        ) : (
                          <span className="text-slate-400">Not attempted</span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-[#142B4A]">{cat.title}</h2>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{cat.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startQuiz(cat.id)}
                      className="mt-6 w-full py-2.5 px-4 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] text-white text-sm font-semibold transition-colors"
                    >
                      {pct !== null ? 'Retake Quiz' : 'Start Quiz'}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : finished ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 max-w-xl mx-auto text-center space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-[#10B981]/15 text-[#059669] flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0284C7]">{activeCategory.title} Results</p>
                <h2 className="text-3xl font-bold text-[#142B4A] mt-1 font-mono tabular-nums">
                  {currentScore} / {activeCategory.questions.length}
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  {currentScore / activeCategory.questions.length >= 0.8
                    ? 'Outstanding! You have strong command over this topic.'
                    : currentScore / activeCategory.questions.length >= 0.6
                      ? 'Well done! You passed and unlocked progress toward your badge.'
                      : 'Good practice run! Review the lessons and try again to beat your score.'}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => startQuiz(activeCategory.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#142B4A] text-white text-sm font-semibold"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCatId(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-[#142B4A] text-sm font-semibold hover:bg-slate-50"
                >
                  All Categories
                </button>
              </div>
            </div>
          ) : activeQuestion ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-2xl mx-auto space-y-6">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-[#142B4A]">{activeCategory.title}</span>
                <span className="font-mono tabular-nums">
                  Question {questionIdx + 1} of {activeCategory.questions.length}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#10B981] transition-all duration-300"
                  style={{ width: `${((questionIdx + 1) / activeCategory.questions.length) * 100}%` }}
                />
              </div>
              <h2 className="text-xl font-bold text-[#142B4A] leading-snug">{activeQuestion.question}</h2>
              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isChosen = selectedOpt === idx;
                  const isCorrect = idx === activeQuestion.correctIndex;
                  let cls = 'bg-white border-slate-200 hover:border-[#38BDF8] text-[#1E293B]';
                  if (selectedOpt !== null) {
                    if (isCorrect) cls = 'bg-emerald-50 border-[#10B981] text-emerald-900 font-semibold';
                    else if (isChosen) cls = 'bg-red-50 border-red-400 text-red-900';
                    else cls = 'bg-slate-50 border-slate-200 text-slate-400';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleChooseOption(idx)}
                      disabled={selectedOpt !== null}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div
                  className={`p-4 rounded-xl text-sm ${
                    selectedOpt === activeQuestion.correctIndex
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  <p className="font-semibold mb-0.5">
                    {selectedOpt === activeQuestion.correctIndex ? 'Correct answer!' : 'Good try — here is why:'}
                  </p>
                  <p className="text-xs leading-relaxed">{activeQuestion.explanation}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCatId(null)}
                  className="text-xs font-medium text-slate-500 hover:text-[#142B4A]"
                >
                  Exit Quiz
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={selectedOpt === null}
                  className="px-6 py-2.5 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] disabled:opacity-40 text-white text-sm font-semibold transition-colors"
                >
                  {questionIdx + 1 === activeCategory.questions.length ? 'View Results' : 'Next Question'}
                </button>
              </div>
            </div>
          ) : null}
        </>
      )}

      {/* CHALLENGES TAB */}
      {activeTab === 'challenges' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {MONEY_CHALLENGES.map((ch) => {
            const doneIds = challengeProgress[ch.id] || [];
            const pct = ch.tasks.length > 0 ? (doneIds.length / ch.tasks.length) * 100 : 0;
            const complete = doneIds.length === ch.tasks.length;
            return (
              <div key={ch.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <span className="font-semibold text-[#0284C7]">{ch.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ch.difficulty}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#142B4A]">{ch.title}</h2>
                    <p className="mt-1 text-sm text-slate-600">{ch.description}</p>
                  </div>
                  <Flame className={`w-5 h-5 shrink-0 ${complete ? 'text-[#10B981]' : 'text-amber-500'}`} />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>{doneIds.length} of {ch.tasks.length} steps done</span>
                    <span className="font-mono font-semibold text-[#059669]">{formatPercent(pct, 0)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-[#10B981] transition-all duration-300" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <ul className="space-y-2">
                  {ch.tasks.map((task) => {
                    const checked = doneIds.includes(task.id);
                    return (
                      <li key={task.id}>
                        <button
                          type="button"
                          onClick={() => onToggleChallengeTask(ch.id, task.id, ch.title)}
                          className={`w-full text-left flex items-start gap-2.5 p-2.5 rounded-lg text-sm transition-colors ${
                            checked ? 'bg-emerald-50/70 text-emerald-900' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          {checked ? (
                            <CheckCircle2 className="w-4.5 h-4.5 text-[#10B981] shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4.5 h-4.5 text-slate-300 shrink-0 mt-0.5" />
                          )}
                          <span className={checked ? 'line-through decoration-emerald-500/60' : ''}>{task.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                  {complete ? 'Challenge completed! Amazing discipline.' : ch.motivation}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* BADGES TAB */}
      {activeTab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BADGES.map((badge) => {
            const unlocked = earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-6 transition-colors ${
                  unlocked
                    ? 'bg-emerald-50/50 border-[#10B981]'
                    : 'bg-white border-slate-200 opacity-85'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    unlocked ? 'bg-[#10B981] text-white' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <Award className="w-6 h-6" />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-base font-bold text-[#142B4A]">{badge.title}</h2>
                  <span className={`text-xs font-semibold ${unlocked ? 'text-[#059669]' : 'text-slate-400'}`}>
                    {unlocked ? 'Earned' : 'Locked'}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{badge.description}</p>
                <p className="mt-3 text-xs text-slate-500 pt-2.5 border-t border-slate-200/70">
                  How to unlock: {badge.criteria}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
