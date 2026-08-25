import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopNavBar } from './components/layout/TopNavBar';
import { BottomNavBar } from './components/layout/BottomNavBar';
import { TodayDashboard } from './components/dashboard/TodayDashboard';
import { LandingHero } from './components/landing/LandingHero';
import { ArchiveView } from './components/archive/ArchiveView';
import { BookmarksView } from './components/bookmarks/BookmarksView';
import { ProfileSettingsView } from './components/profile/ProfileSettingsView';
import { InsightDetailModal } from './components/insights/InsightDetailModal';
import { OnboardingModal } from './components/onboarding/OnboardingModal';
import { PromptOptimizerModal } from './components/interactive/PromptOptimizerModal';
import { AiInsightGeneratorModal } from './components/interactive/AiInsightGeneratorModal';

const MainContent: React.FC = () => {
  const {
    currentTab,
    activeInsightModal,
    setActiveInsightModal,
    isOnboardingOpen,
    setIsOnboardingOpen,
    user,
  } = useApp();

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#141b2b] flex flex-col justify-between">
      <div>
        {/* Navigation Bar */}
        <TopNavBar />

        {/* Main View Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-12">
          {currentTab === 'today' && <TodayDashboard />}
          {currentTab === 'landing' && <LandingHero />}
          {currentTab === 'archive' && <ArchiveView />}
          {currentTab === 'bookmarks' && <BookmarksView />}
          {currentTab === 'profile' && <ProfileSettingsView />}
        </main>
      </div>

      {/* Footer */}
      <footer className="hidden md:block border-t border-[#e9edff] bg-white py-6 text-center text-xs text-[#767586]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 LLM Mastery Daily. Curated actionable insights for modern AI builders.</p>
          <div className="flex items-center gap-4 text-[#464554]">
            <button
              onClick={() => setIsOnboardingOpen(true)}
              className="hover:text-[#4648d4] transition-colors"
            >
              Setup Preferences
            </button>
            <span>•</span>
            <span className="text-[#10B981] font-medium">Daily Digest Active (9 AM)</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <BottomNavBar />

      {/* Global Modals */}
      {activeInsightModal && (
        <InsightDetailModal
          insight={activeInsightModal}
          onClose={() => setActiveInsightModal(null)}
        />
      )}

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
      />

      <PromptOptimizerModal />
      <AiInsightGeneratorModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
