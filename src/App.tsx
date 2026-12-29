/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { CalculatorId, PageId } from './types';
import { useMoneyWiseStore } from './hooks/useMoneyWiseStore';
import { LEARNING_MODULES } from './data/learningData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { LegalModal } from './components/LegalModal';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { BudgetPage } from './pages/BudgetPage';
import { SavingsPage } from './pages/SavingsPage';
import { InvestmentsPage } from './pages/InvestmentsPage';
import { TaxBasicsPage } from './pages/TaxBasicsPage';
import { ToolsPage } from './pages/ToolsPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const store = useMoneyWiseStore();
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedModuleId, setSelectedModuleId] = useState<string | undefined>(undefined);
  const [selectedToolId, setSelectedToolId] = useState<CalculatorId | undefined>(undefined);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  const totalLessonsCount = useMemo(
    () => LEARNING_MODULES.reduce((sum, m) => sum + m.lessons.length, 0),
    []
  );

  const handleOpenModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    setCurrentPage('learn');
  };

  const handleOpenTool = (toolId: CalculatorId) => {
    setSelectedToolId(toolId);
    setCurrentPage('tools');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        profile={store.profile}
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onSignOut={store.signOut}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={setCurrentPage}
            onOpenModule={handleOpenModule}
            onOpenTool={handleOpenTool}
            completedLessonsCount={store.completedLessons.length}
            totalLessonsCount={totalLessonsCount}
          />
        )}

        {currentPage === 'learn' && (
          <LearnPage
            key={selectedModuleId || 'default-learn'}
            completedLessons={store.completedLessons}
            onToggleLesson={store.toggleLessonComplete}
            initialModuleId={selectedModuleId}
            onGoToBudget={() => {
              setCurrentPage('budget');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'budget' && (
          <BudgetPage
            monthlyIncome={store.monthlyIncome}
            expenses={store.expenses}
            onSetIncome={store.setMonthlyIncome}
            onAddExpense={store.addExpense}
            onUpdateExpense={store.updateExpense}
            onDeleteExpense={store.deleteExpense}
            onApplyPreset={store.applyBudgetPreset}
          />
        )}

        {currentPage === 'savings' && (
          <SavingsPage
            goals={store.goals}
            onAddGoal={store.addGoal}
            onUpdateGoal={store.updateGoal}
            onDeleteGoal={store.deleteGoal}
          />
        )}

        {currentPage === 'investments' && <InvestmentsPage />}

        {currentPage === 'tax' && (
          <TaxBasicsPage
            onOpenTaxEstimator={() => {
              setSelectedToolId('tax');
              setCurrentPage('tools');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'tools' && (
          <ToolsPage
            key={selectedToolId || 'default-tool'}
            initialTool={selectedToolId}
            onNavigate={(p) => {
              setCurrentPage(p);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'quizzes' && (
          <QuizzesPage
            quizScores={store.quizScores}
            earnedBadges={store.earnedBadges}
            challengeProgress={store.challengeProgress}
            onRecordQuizScore={store.recordQuizScore}
            onToggleChallengeTask={store.toggleChallengeTask}
          />
        )}

        {currentPage === 'dashboard' && (
          <DashboardPage
            profile={store.profile}
            completedLessons={store.completedLessons}
            quizScores={store.quizScores}
            monthlyIncome={store.monthlyIncome}
            expenses={store.expenses}
            goals={store.goals}
            earnedBadges={store.earnedBadges}
            challengeProgress={store.challengeProgress}
            activities={store.activities}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
            onNavigate={(p) => {
              setCurrentPage(p);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onResetAll={store.resetAllProgress}
          />
        )}

        {currentPage === 'about' && <AboutPage />}
      </main>

      <Footer
        onNavigate={setCurrentPage}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {authModalMode && (
        <AuthModal
          mode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onSubmit={(name, email, role) => {
            store.signIn(name, email, role);
            setCurrentPage('dashboard');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {legalModalType && (
        <LegalModal
          type={legalModalType}
          onClose={() => setLegalModalType(null)}
        />
      )}
    </div>
  );
}
