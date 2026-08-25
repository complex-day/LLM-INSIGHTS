import React from 'react';
import { Flame, Sparkles, CheckCircle2, Sliders, ArrowRight, Wand2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CategoryFilter } from '../insights/CategoryFilter';
import { InsightCard } from '../insights/InsightCard';

export const TodayDashboard: React.FC = () => {
  const { user, insights, selectedCategory, stats, setIsAiGeneratorOpen, setIsPromptOptimizerOpen } = useApp();

  // Filter insights based on active category
  const filteredInsights = insights.filter(item => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const todayReadCount = insights.filter(i => i.isRead).length;

  return (
    <div className="space-y-8">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141b2b]">
            Good morning, {user.name}!
          </h1>
          <p className="text-sm sm:text-base text-[#464554] mt-1">
            Here are your actionable insights for today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Streak Badge */}
          <div className="flex items-center gap-2 bg-[#f1f3ff] px-3.5 py-2 rounded-full border border-[#D1D5DB] shadow-2xs">
            <Flame className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B] animate-pulse" />
            <span className="text-sm font-semibold text-[#141b2b]">
              Streak: {stats.streakDays} days
            </span>
          </div>

          {/* Daily completion tracker */}
          <div className="hidden md:flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-[#D1D5DB] text-xs font-medium text-[#464554]">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            <span>{todayReadCount} insights completed</span>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <CategoryFilter />

      {/* Bento Grid Insights Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInsights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} layout="bento" />
        ))}

        {/* Dynamic AI Generator Card */}
        <div
          onClick={() => setIsAiGeneratorOpen(true)}
          className="bg-gradient-to-br from-[#e1e8fd] to-[#dce2f7] rounded-xl border border-[#c0c1ff] p-6 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          id="generate-custom-bento-card"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-[#4648d4] text-white shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Synthesis</span>
              </span>
              <span className="text-xs font-semibold text-[#4648d4]">On-Demand</span>
            </div>

            <h3 className="text-xl font-bold text-[#141b2b] group-hover:text-[#4648d4] transition-colors mb-2">
              Generate Custom AI Insight
            </h3>

            <p className="text-sm text-[#464554] leading-relaxed mb-4">
              Need actionable prompt architecture for a specific stack (FastAPI, Next.js, LangChain, or Claude)? Generate personalized daily insight tailored to your exact domain.
            </p>
          </div>

          <div className="pt-4 border-t border-[#c0c1ff]/50 flex items-center justify-between">
            <span className="text-xs text-[#464554] font-medium">Powered by Gemini AI</span>
            <span className="text-xs font-bold text-[#4648d4] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Synthesize <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
