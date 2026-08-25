import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { User, Insight, NavTab, Category, Difficulty, UserStats, ReadingHistoryItem } from '../types';
import { INITIAL_INSIGHTS, INITIAL_USER } from '../data/initialInsights';

interface AppContextType {
  user: User;
  insights: Insight[];
  currentTab: NavTab;
  setCurrentTab: (tab: NavTab) => void;
  selectedCategory: string; // 'all' | 'prompt' | 'token' | 'news' | 'usecase' | 'tool'
  setSelectedCategory: (cat: string) => void;
  selectedDifficulty: string; // 'all' | 'beginner' | 'intermediate' | 'advanced'
  setSelectedDifficulty: (diff: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeInsightModal: Insight | null;
  setActiveInsightModal: (insight: Insight | null) => void;
  isOnboardingOpen: boolean;
  setIsOnboardingOpen: (open: boolean) => void;
  isPromptOptimizerOpen: boolean;
  setIsPromptOptimizerOpen: (open: boolean) => void;
  isAiGeneratorOpen: boolean;
  setIsAiGeneratorOpen: (open: boolean) => void;
  markAsRead: (insightId: string) => void;
  toggleBookmark: (insightId: string) => void;
  updateUser: (updated: Partial<User>) => void;
  completeOnboarding: (userData: Partial<User>) => void;
  addGeneratedInsight: (newInsight: Insight) => void;
  stats: UserStats;
  readingHistory: ReadingHistoryItem[];
  triggerConfetti: () => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const USER_STORAGE_KEY = 'llm_mastery_user_v1';
const INSIGHTS_STORAGE_KEY = 'llm_mastery_insights_v1';
const HISTORY_STORAGE_KEY = 'llm_mastery_history_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_USER;
  });

  const [insights, setInsights] = useState<Insight[]>(() => {
    try {
      const saved = localStorage.getItem(INSIGHTS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_INSIGHTS;
  });

  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    // initial history from default read items
    return INITIAL_INSIGHTS.filter(i => i.isRead).map(i => ({
      insightId: i.id,
      readAt: new Date().toISOString(),
      insight: i,
    }));
  });

  const [currentTab, setCurrentTab] = useState<NavTab>('today');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeInsightModal, setActiveInsightModal] = useState<Insight | null>(null);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isPromptOptimizerOpen, setIsPromptOptimizerOpen] = useState<boolean>(false);
  const [isAiGeneratorOpen, setIsAiGeneratorOpen] = useState<boolean>(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(INSIGHTS_STORAGE_KEY, JSON.stringify(insights));
    } catch (e) {
      console.error(e);
    }
  }, [insights]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(readingHistory));
    } catch (e) {
      console.error(e);
    }
  }, [readingHistory]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#4648d4', '#8B5CF6', '#10B981', '#F59E0B'],
      });
    } catch {
      // ignore
    }
  };

  const markAsRead = (insightId: string) => {
    setInsights(prev =>
      prev.map(item => {
        if (item.id === insightId) {
          return { ...item, isRead: true, readCount: (item.readCount || 0) + 1 };
        }
        return item;
      })
    );

    // Add to history
    const target = insights.find(i => i.id === insightId);
    if (target) {
      setReadingHistory(prev => [
        { insightId, readAt: new Date().toISOString(), insight: { ...target, isRead: true } },
        ...prev.filter(h => h.insightId !== insightId),
      ]);
    }

    // Update Streak if not updated today
    const todayStr = new Date().toISOString().split('T')[0];
    if (user.lastStreakDate !== todayStr) {
      setUser(prev => ({
        ...prev,
        streakDays: prev.streakDays + 1,
        lastStreakDate: todayStr,
      }));
      triggerConfetti();
    }

    // If modal open, sync it
    if (activeInsightModal && activeInsightModal.id === insightId) {
      setActiveInsightModal(prev => (prev ? { ...prev, isRead: true } : null));
    }
  };

  const toggleBookmark = (insightId: string) => {
    setInsights(prev =>
      prev.map(item => {
        if (item.id === insightId) {
          const nextState = !item.isBookmarked;
          return {
            ...item,
            isBookmarked: nextState,
            bookmarkCount: nextState ? (item.bookmarkCount || 0) + 1 : Math.max(0, (item.bookmarkCount || 0) - 1),
          };
        }
        return item;
      })
    );

    if (activeInsightModal && activeInsightModal.id === insightId) {
      setActiveInsightModal(prev => (prev ? { ...prev, isBookmarked: !prev.isBookmarked } : null));
    }
  };

  const updateUser = (updated: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updated }));
  };

  const completeOnboarding = (userData: Partial<User>) => {
    setUser(prev => ({
      ...prev,
      ...userData,
      hasCompletedOnboarding: true,
    }));
    setIsOnboardingOpen(false);
    triggerConfetti();
  };

  const addGeneratedInsight = (newInsight: Insight) => {
    setInsights(prev => [newInsight, ...prev]);
    setActiveInsightModal(newInsight);
    triggerConfetti();
  };

  const resetAllData = () => {
    setUser(INITIAL_USER);
    setInsights(INITIAL_INSIGHTS);
    setReadingHistory(
      INITIAL_INSIGHTS.filter(i => i.isRead).map(i => ({
        insightId: i.id,
        readAt: new Date().toISOString(),
        insight: i,
      }))
    );
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(INSIGHTS_STORAGE_KEY);
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  };

  // Derived user statistics
  const totalInsightsRead = insights.filter(i => i.isRead).length;
  const totalBookmarks = insights.filter(i => i.isBookmarked).length;

  const promptCount = insights.filter(i => i.category === 'prompt').length;
  const tokenCount = insights.filter(i => i.category === 'token').length;
  const newsCount = insights.filter(i => i.category === 'news').length;
  const useCaseCount = insights.filter(i => i.category === 'usecase').length;
  const toolCount = insights.filter(i => i.category === 'tool').length;
  const totalCount = Math.max(1, insights.length);

  const stats: UserStats = {
    streakDays: user.streakDays || 7,
    totalInsightsRead: totalInsightsRead || 45,
    totalBookmarks: totalBookmarks || 12,
    rank: 'Top 15%',
    contentBreakdown: {
      prompts: Math.round((promptCount / totalCount) * 100) || 40,
      tokens: Math.round((tokenCount / totalCount) * 100) || 25,
      news: Math.round((newsCount / totalCount) * 100) || 20,
      useCases: Math.round((useCaseCount / totalCount) * 100) || 15,
      tools: Math.round((toolCount / totalCount) * 100) || 10,
    },
  };

  return (
    <AppContext.Provider
      value={{
        user,
        insights,
        currentTab,
        setCurrentTab,
        selectedCategory,
        setSelectedCategory,
        selectedDifficulty,
        setSelectedDifficulty,
        searchQuery,
        setSearchQuery,
        activeInsightModal,
        setActiveInsightModal,
        isOnboardingOpen,
        setIsOnboardingOpen,
        isPromptOptimizerOpen,
        setIsPromptOptimizerOpen,
        isAiGeneratorOpen,
        setIsAiGeneratorOpen,
        markAsRead,
        toggleBookmark,
        updateUser,
        completeOnboarding,
        addGeneratedInsight,
        stats,
        readingHistory,
        triggerConfetti,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
