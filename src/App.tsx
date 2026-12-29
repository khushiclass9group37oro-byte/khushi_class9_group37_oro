/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LearnSubTab, NavTab } from './types';
import { useExhibitionStore } from './hooks/useExhibitionStore';
import { TopNav } from './components/TopNav';
import { ExhibitionFooter } from './components/ExhibitionFooter';
import { SmartHomePage } from './pages/SmartHomePage';
import { LearnHubPage } from './pages/LearnHubPage';
import { BudgetGamePage } from './pages/BudgetGamePage';
import { SimpleSavingsPage } from './pages/SimpleSavingsPage';
import { SimpleTaxPage } from './pages/SimpleTaxPage';
import { SimpleQuizPage } from './pages/SimpleQuizPage';

export default function App() {
  const store = useExhibitionStore();
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [learnSubTab, setLearnSubTab] = useState<LearnSubTab>('boxes');

  const handleOpenLearn = (sub: LearnSubTab) => {
    setLearnSubTab(sub);
    setActiveTab('learn');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#1E293B]">
      <TopNav activeTab={activeTab} onSelect={setActiveTab} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${activeTab === 'learn' ? learnSubTab : 'view'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && (
              <SmartHomePage
                onNavigate={setActiveTab}
                onOpenLearnSection={handleOpenLearn}
                progress={store.progress}
                overallPercent={store.overallPercent}
                earnedBadges={store.earnedBadges}
                onResetProgress={store.resetProgress}
              />
            )}

            {activeTab === 'learn' && (
              <LearnHubPage
                initialSubTab={learnSubTab}
                completedLessons={store.progress.completedLessons}
                scenariosCompleted={store.progress.scenariosCompleted}
                onMarkLessonDone={store.markLessonDone}
                onSaveSorterScore={store.saveSorterScore}
                onMarkScenarioDone={store.markScenarioDone}
              />
            )}

            {activeTab === 'budget' && (
              <BudgetGamePage
                initialAllocation={store.progress.lastBudget}
                onSaveBudget={store.saveBudgetResult}
              />
            )}

            {activeTab === 'savings' && (
              <SimpleSavingsPage
                goal={store.progress.savingsGoal}
                onSaveGoal={store.saveSavingsGoal}
              />
            )}

            {activeTab === 'tax' && (
              <SimpleTaxPage onTaxExplored={store.markTaxExplored} />
            )}

            {activeTab === 'quiz' && (
              <SimpleQuizPage
                bestScore={store.progress.quizBestScore}
                onSaveScore={store.saveQuizScore}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <ExhibitionFooter onSelect={setActiveTab} />
    </div>
  );
}
