import React from 'react';
import { Terminal, Flame, Search, User as UserIcon, Sparkles, SlidersHorizontal, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavTab } from '../../types';

export const TopNavBar: React.FC = () => {
  const { user, currentTab, setCurrentTab, stats, setIsOnboardingOpen, setIsPromptOptimizerOpen, setIsAiGeneratorOpen } = useApp();

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'today', label: 'Today' },
    { id: 'archive', label: 'Archive' },
    { id: 'bookmarks', label: 'Bookmarks' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#f9f9ff]/90 backdrop-blur-md border-b border-[#c7c4d7]/40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => setCurrentTab('today')}
            className="flex items-center gap-2.5 text-[#4648d4] hover:opacity-90 transition-opacity font-bold text-xl tracking-tight"
            id="brand-logo-btn"
          >
            <div className="w-8 h-8 rounded-lg bg-[#4648d4] flex items-center justify-center text-white shadow-xs">
              <Terminal className="w-5 h-5" />
            </div>
            <span>LLM Mastery Daily</span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map(item => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`pb-1 transition-all relative ${
                    isActive
                      ? 'text-[#4648d4] font-semibold'
                      : 'text-[#464554] hover:text-[#4648d4]'
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4648d4] rounded-full" />
                  )}
                </button>
              );
            })}

            {/* Quick Prompt Tool Link */}
            <button
              onClick={() => setIsPromptOptimizerOpen(true)}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6] hover:bg-[#8B5CF6]/20 transition-colors flex items-center gap-1"
              id="token-optimizer-quick-btn"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Prompt Optimizer</span>
            </button>
          </nav>
        </div>

        {/* Right Trailing Actions */}
        <div className="flex items-center gap-3">
          {/* Streak pill (Desktop) */}
          <div className="hidden sm:flex items-center gap-1.5 bg-[#e1e8fd] px-3 py-1.5 rounded-full border border-[#c7c4d7]/40 shadow-2xs">
            <Flame className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] animate-pulse" />
            <span className="text-xs font-semibold text-[#141b2b]">
              Streak: {stats.streakDays} days
            </span>
          </div>

          {/* Search button */}
          <button
            onClick={() => setCurrentTab('archive')}
            aria-label="Search insights"
            className="p-2 rounded-full text-[#464554] hover:text-[#4648d4] hover:bg-[#e1e8fd] transition-colors"
            id="nav-search-btn"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* AI Generator button */}
          <button
            onClick={() => setIsAiGeneratorOpen(true)}
            aria-label="Generate AI insight"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#4648d4] text-white hover:bg-[#383ab5] transition-colors shadow-2xs"
            id="generate-ai-insight-btn"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Insight</span>
          </button>

          {/* User Profile Avatar */}
          <button
            onClick={() => setCurrentTab('profile')}
            aria-label="Profile and Settings"
            className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all p-0.5 ${
              currentTab === 'profile'
                ? 'border-[#4648d4] ring-2 ring-[#c0c1ff]'
                : 'border-[#D1D5DB] hover:border-[#4648d4]'
            }`}
            id="nav-profile-btn"
          >
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-full h-full object-cover rounded-full"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
