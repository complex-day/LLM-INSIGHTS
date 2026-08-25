import React from 'react';
import { Bookmark, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { InsightCard } from '../insights/InsightCard';

export const BookmarksView: React.FC = () => {
  const { insights, setCurrentTab } = useApp();

  const bookmarkedInsights = insights.filter(i => i.isBookmarked);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141b2b] flex items-center gap-2.5">
            <Bookmark className="w-7 h-7 text-[#4648d4] fill-[#4648d4]" />
            <span>Saved Bookmarks</span>
          </h1>
          <p className="text-sm text-[#464554] mt-1">
            Access your curated personal library of prompts, optimizations, and technical cheat-sheets.
          </p>
        </div>

        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#e1e8fd] text-[#4648d4] w-fit">
          {bookmarkedInsights.length} {bookmarkedInsights.length === 1 ? 'item' : 'items'} saved
        </span>
      </div>

      {bookmarkedInsights.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedInsights.map(insight => (
            <InsightCard key={insight.id} insight={insight} layout="standard" />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-[#D1D5DB] p-8 space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-full bg-[#f1f3ff] text-[#4648d4] flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#141b2b]">No bookmarks yet</h3>
          <p className="text-xs text-[#464554] leading-relaxed">
            Click the bookmark icon on any insight or prompt card to save it to your personal quick-reference library.
          </p>
          <button
            onClick={() => setCurrentTab('today')}
            className="px-6 py-2.5 bg-[#4648d4] hover:bg-[#383ab5] text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5 mx-auto"
          >
            <span>Explore Today's Insights</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
