import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Landmark,
  PiggyBank,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Trophy,
  Wallet,
  XCircle,
} from 'lucide-react';
import { BoxKey, LearnSubTab } from '../types';
import {
  LEARN_BOX_CARDS,
  MONEY_BOX_META,
  REAL_LIFE_SCENARIOS,
  SORT_ITEMS,
} from '../data/exhibitionData';
import { MoneyJourneyFlow } from '../components/MoneyJourneyFlow';

interface LearnHubPageProps {
  initialSubTab?: LearnSubTab;
  completedLessons: BoxKey[];
  scenariosCompleted: string[];
  onMarkLessonDone: (key: BoxKey) => void;
  onSaveSorterScore: (score: number) => void;
  onMarkScenarioDone: (id: string) => void;
}

const BOX_ICON = {
  needs: Wallet,
  wants: ShoppingBag,
  savings: PiggyBank,
  tax: Landmark,
};

export function LearnHubPage({
  initialSubTab = 'boxes',
  completedLessons,
  scenariosCompleted,
  onMarkLessonDone,
  onSaveSorterScore,
  onMarkScenarioDone,
}: LearnHubPageProps) {
  const [subTab, setSubTab] = useState<LearnSubTab>(initialSubTab);

  // Needs vs Wants game state
  const [sortIdx, setSortIdx] = useState(0);
  const [sortPicked, setSortPicked] = useState<'need' | 'want' | null>(null);
  const [sortCorrect, setSortCorrect] = useState(0);
  const [sortWrong, setSortWrong] = useState(0);
  const [sortDone, setSortDone] = useState(false);

  // Scenario choices state
  const [pickedChoices, setPickedChoices] = useState<Record<string, number>>({});

  const currentItem = SORT_ITEMS[sortIdx];

  const handleSortPick = (choice: 'need' | 'want') => {
    if (sortPicked !== null) return;
    setSortPicked(choice);
    if (choice === currentItem.correct) setSortCorrect((c) => c + 1);
    else setSortWrong((w) => w + 1);
  };

  const handleSortNext = () => {
    if (sortIdx + 1 < SORT_ITEMS.length) {
      setSortIdx((i) => i + 1);
      setSortPicked(null);
    } else {
      setSortDone(true);
      onSaveSorterScore(sortCorrect);
    }
  };

  const resetSorter = () => {
    setSortIdx(0);
    setSortPicked(null);
    setSortCorrect(0);
    setSortWrong(0);
    setSortDone(false);
  };

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-[#831843] mb-1">Learn by Playing</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B]">
            Explore, Sort &amp; Decide
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Learn the four colourful boxes, play the Needs vs Wants Game, and try real-life student money stories!
          </p>
        </div>

        {/* Sub-tab switcher */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-white border border-slate-200 rounded-2xl shadow-xs">
          {[
            { id: 'boxes', label: '4 Money Boxes' },
            { id: 'sorter', label: 'Needs vs Wants Game' },
            { id: 'scenarios', label: 'Real-Life Challenge' },
            { id: 'journey', label: 'Money Journey' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as LearnSubTab)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                subTab === t.id
                  ? 'bg-[#1E293B] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUBTAB 1: 4 MONEY BOXES */}
      {subTab === 'boxes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEARN_BOX_CARDS.map((card) => {
            const meta = MONEY_BOX_META[card.key];
            const Icon = BOX_ICON[card.key];
            const done = completedLessons.includes(card.key);
            return (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-3xl border-2 p-6 sm:p-7 flex flex-col justify-between shadow-sm ${meta.bgSoft} ${meta.border}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/90 flex items-center justify-center shadow-xs">
                      <Icon className={`w-6 h-6 ${meta.ink}`} />
                    </div>
                    <span className={`font-mono text-xs font-bold ${meta.ink}`}>
                      {card.percentLabel}
                    </span>
                  </div>
                  <h2 className={`text-2xl font-extrabold mt-4 ${meta.ink}`}>{card.title}</h2>
                  <p className={`mt-2 text-sm leading-relaxed ${meta.ink} opacity-95`}>
                    {card.shortDesc}
                  </p>
                  <ul className={`mt-4 space-y-2 text-sm ${meta.ink}`}>
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 p-3 rounded-xl bg-white/75 text-xs font-semibold text-[#1E293B]">
                    Tip: {card.tip}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onMarkLessonDone(card.key)}
                  className={`mt-5 w-full py-2.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-xs ${
                    done
                      ? 'bg-[#1E293B] text-white'
                      : 'bg-white hover:bg-white/90 text-[#1E293B]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {done ? 'Lesson Completed!' : 'Mark as Learned'}
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* SUBTAB 2: NEEDS VS WANTS SORTING GAME */}
      {subTab === 'sorter' && (
        <div className="max-w-2xl mx-auto">
          {sortDone ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl border-2 border-[#34D399] shadow-sm p-8 sm:p-10 text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#DCFCE7] text-[#065F46] flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#065F46]">Needs vs Wants Game Complete!</p>
                <h2 className="text-4xl font-extrabold font-mono text-[#1E293B] tabular-nums mt-1">
                  {sortCorrect} / {SORT_ITEMS.length}
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  {sortCorrect >= 8
                    ? 'Superstar shopper! You know Needs from Wants like a pro!'
                    : sortCorrect >= 5
                      ? 'Great work! A little more practice and you will hit 10/10.'
                      : 'Awesome try! Every round makes your money skills sharper.'}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
                <div className="rounded-2xl bg-[#DCFCE7] border border-[#34D399] p-3">
                  <p className="text-xs font-bold text-[#065F46]">Correct</p>
                  <p className="text-2xl font-extrabold font-mono text-[#065F46]">{sortCorrect}</p>
                </div>
                <div className="rounded-2xl bg-[#FCE7F3] border border-[#F472B6] p-3">
                  <p className="text-xs font-bold text-[#831843]">Incorrect</p>
                  <p className="text-2xl font-extrabold font-mono text-[#831843]">{sortWrong}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetSorter}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1E293B] hover:bg-slate-800 text-white text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
            </motion.div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>Item {sortIdx + 1} of {SORT_ITEMS.length}</span>
                <span className="font-mono text-[#065F46] tabular-nums">Score: {sortCorrect}</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#FACC15] to-[#F472B6] transition-all duration-300"
                  style={{ width: `${((sortIdx + 1) / SORT_ITEMS.length) * 100}%` }}
                />
              </div>

              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl bg-[#FFFDF7] border-2 border-slate-200 p-8 text-center"
              >
                <div className="text-6xl mb-3" role="img" aria-label={currentItem.name}>
                  {currentItem.emoji}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
                  {currentItem.name}
                </h2>
                <p className="text-sm text-slate-600 mt-1">Is this a Need or a Want?</p>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSortPick('need')}
                  disabled={sortPicked !== null}
                  className="py-4 px-4 rounded-2xl bg-[#FEF9C3] hover:bg-[#fef08a] border-2 border-[#FACC15] text-[#713F12] font-extrabold text-base sm:text-lg disabled:opacity-75 transition-all"
                >
                  Need
                </button>
                <button
                  type="button"
                  onClick={() => handleSortPick('want')}
                  disabled={sortPicked !== null}
                  className="py-4 px-4 rounded-2xl bg-[#FCE7F3] hover:bg-[#fbcfe8] border-2 border-[#F472B6] text-[#831843] font-extrabold text-base sm:text-lg disabled:opacity-75 transition-all"
                >
                  Want
                </button>
              </div>

              {sortPicked !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl p-4 flex items-start gap-3 border-2 ${
                    sortPicked === currentItem.correct
                      ? 'bg-[#DCFCE7] border-[#34D399] text-[#065F46]'
                      : 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]'
                  }`}
                >
                  {sortPicked === currentItem.correct ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  <div className="text-sm">
                    <p className="font-extrabold">
                      {sortPicked === currentItem.correct ? 'Yay! Correct!' : 'Good try!'}
                    </p>
                    <p className="mt-0.5 leading-relaxed">{currentItem.explanation}</p>
                  </div>
                </motion.div>
              )}

              {sortPicked !== null && (
                <button
                  type="button"
                  onClick={handleSortNext}
                  className="w-full py-3 rounded-2xl bg-[#1E293B] hover:bg-slate-800 text-white font-bold text-sm"
                >
                  {sortIdx + 1 === SORT_ITEMS.length ? 'See My Score!' : 'Next Item'}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: REAL-LIFE MONEY CHALLENGE */}
      {subTab === 'scenarios' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {REAL_LIFE_SCENARIOS.map((sc) => {
            const chosenIdx = pickedChoices[sc.id];
            const chosen = chosenIdx !== undefined ? sc.choices[chosenIdx] : null;
            const completed = scenariosCompleted.includes(sc.id);

            return (
              <div
                key={sc.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-2">
                    <span className="text-[#0C4A6E] font-mono">Budget: {sc.amount}</span>
                    {completed && (
                      <span className="text-[#065F46] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Tried
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-extrabold text-[#1E293B]">{sc.title}</h2>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">{sc.situation}</p>
                </div>

                <div className="space-y-2.5">
                  {sc.choices.map((ch, idx) => {
                    const isPicked = chosenIdx === idx;
                    let cls = 'bg-[#FFFDF7] border-slate-200 hover:border-[#38BDF8] text-[#1E293B]';
                    if (isPicked) {
                      if (ch.tone === 'great') cls = 'bg-[#DCFCE7] border-[#34D399] text-[#065F46] font-bold';
                      else if (ch.tone === 'okay') cls = 'bg-[#E0F2FE] border-[#38BDF8] text-[#0C4A6E] font-bold';
                      else cls = 'bg-[#FCE7F3] border-[#F472B6] text-[#831843] font-bold';
                    }
                    return (
                      <button
                        key={ch.label}
                        type="button"
                        onClick={() => {
                          setPickedChoices((prev) => ({ ...prev, [sc.id]: idx }));
                          onMarkScenarioDone(sc.id);
                        }}
                        className={`w-full text-left p-3.5 rounded-2xl border-2 text-sm transition-colors ${cls}`}
                      >
                        {ch.label}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-2.5 text-xs text-slate-700">
                    <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>What happens:</strong> {chosen.result}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* SUBTAB 4: MONEY JOURNEY */}
      {subTab === 'journey' && <MoneyJourneyFlow />}
    </div>
  );
}
