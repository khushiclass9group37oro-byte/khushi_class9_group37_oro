import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/exhibitionData';
import { getQuizBadge } from '../hooks/useExhibitionStore';

interface SimpleQuizPageProps {
  bestScore: number | null;
  onSaveScore: (score: number) => void;
}

export function SimpleQuizPage({ bestScore, onSaveScore }: SimpleQuizPageProps) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[idx];

  const choose = (optIndex: number) => {
    if (selected !== null) return;
    setSelected(optIndex);
    if (optIndex === q.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 < QUIZ_QUESTIONS.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      onSaveScore(score);
    }
  };

  const retry = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const badge = getQuizBadge(score);

  return (
    <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="text-center">
        <p className="text-xs font-bold text-[#0C4A6E] mb-1">10-Question Challenge</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B]">
          Financial Literacy Quiz
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Score 0–4: <strong>Money Explorer</strong> · 5–7: <strong>Smart Saver</strong> · 8–10: <strong>Money Master</strong>
        </p>
        {bestScore !== null && !finished && (
          <p className="text-xs font-bold text-[#065F46] mt-2 font-mono">
            Your Best Score So Far: {bestScore} / 10
          </p>
        )}
      </div>

      {finished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-8 sm:p-10 text-center space-y-6"
        >
          <div className="w-18 h-18 rounded-3xl bg-[#FEF9C3] border-2 border-[#FACC15] text-[#713F12] flex items-center justify-center mx-auto">
            <Trophy className="w-9 h-9" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Your Final Score</p>
            <h2 className="text-5xl font-extrabold font-mono text-[#1E293B] tabular-nums mt-1">
              {score} / 10
            </h2>
          </div>

          <div className={`rounded-3xl border-2 p-6 max-w-md mx-auto ${badge.bg} ${badge.color}`}>
            <Award className="w-7 h-7 mx-auto mb-2" />
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">Achievement Badge</p>
            <h3 className="text-2xl font-extrabold mt-0.5">{badge.title}</h3>
            <p className="text-sm mt-2 opacity-95">{badge.desc}</p>
          </div>

          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#1E293B] hover:bg-slate-800 text-white font-bold text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Try Quiz Again
          </button>
        </motion.div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{q.topic}</span>
            <span className="font-mono tabular-nums">
              Question {idx + 1} of {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FACC15] via-[#F472B6] via-[#34D399] to-[#38BDF8] transition-all duration-300"
              style={{ width: `${((idx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>

          <motion.h2
            key={q.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl sm:text-2xl font-extrabold text-[#1E293B] leading-snug"
          >
            {q.question}
          </motion.h2>

          <div className="space-y-3">
            {q.options.map((opt, optIdx) => {
              const isChosen = selected === optIdx;
              const isCorrect = optIdx === q.correctIndex;
              let cls = 'bg-[#FFFDF7] border-slate-200 hover:border-[#38BDF8] text-[#1E293B]';
              if (selected !== null) {
                if (isCorrect) cls = 'bg-[#DCFCE7] border-[#34D399] text-[#065F46] font-bold';
                else if (isChosen) cls = 'bg-[#FCE7F3] border-[#F472B6] text-[#831843] font-bold';
                else cls = 'bg-slate-50 border-slate-200 text-slate-400';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => choose(optIdx)}
                  disabled={selected !== null}
                  className={`w-full text-left px-5 py-3.5 rounded-2xl border-2 text-sm sm:text-base transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-4 flex items-start gap-3 border-2 ${
                selected === q.correctIndex
                  ? 'bg-[#DCFCE7] border-[#34D399] text-[#065F46]'
                  : 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]'
              }`}
            >
              {selected === q.correctIndex ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div className="text-sm">
                <p className="font-extrabold">
                  {selected === q.correctIndex ? 'Awesome! Correct!' : 'Nice try — here is the answer:'}
                </p>
                <p className="mt-0.5 leading-relaxed">{q.explanation}</p>
              </div>
            </motion.div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={next}
              disabled={selected === null}
              className="px-7 py-3 rounded-2xl bg-[#1E293B] hover:bg-slate-800 disabled:opacity-40 text-white font-bold text-sm transition-colors"
            >
              {idx + 1 === QUIZ_QUESTIONS.length ? 'See My Badge!' : 'Next Question'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
