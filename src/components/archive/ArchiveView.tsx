import React, { useState } from 'react';
import { Search, X, Filter, History, Clock, BookOpen, Sparkles, ArrowUpDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { InsightCard } from '../insights/InsightCard';
import { CategoryFilter } from '../insights/CategoryFilter';

export const ArchiveView: React.FC = () => {
  const {
    insights,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    readingHistory,
    setActiveInsightModal,
  } = useApp();

  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'bookmarks'>('latest');
  const [activeSubTab, setActiveSubTab] = useState<'all' | 'history'>('all');

  const recentSearches = ['Prompt Engineering', 'Claude 3.5', 'Token Optimization', 'RAG Architectures', 'JSON Schema'];

  // Filtered and sorted insights
  const filteredInsights = insights.filter(item => {
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSummary = item.summary.toLowerCase().includes(q);
      const matchTags = item.tags.some(t => t.toLowerCase().includes(q));
      const matchProblem = item.problem.toLowerCase().includes(q);
      const matchSolution = item.solution.toLowerCase().includes(q);
      if (!matchTitle && !matchSummary && !matchTags && !matchProblem && !matchSolution) {
        return false;
      }
    }

    // Category match
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }

    // Difficulty match
    if (difficultyFilter !== 'all' && item.difficulty !== difficultyFilter) {
      return false;
    }

    // Status match
    if (statusFilter === 'unread' && item.isRead) return false;
    if (statusFilter === 'read' && !item.isRead) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === 'popular') return (b.viewsCount || 0) - (a.viewsCount || 0);
    if (sortBy === 'bookmarks') return (b.bookmarkCount || 0) - (a.bookmarkCount || 0);
    return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
  });

  return (
    <div className="space-y-8">
      {/* Archive Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141b2b]">
            Insights Archive & Search
          </h1>
          <p className="text-sm text-[#464554] mt-1">
            Browse through our complete library of actionable LLM strategies, prompt architectures, and updates.
          </p>
        </div>

        {/* Sub-tabs: All vs Reading History */}
        <div className="flex items-center gap-1 bg-[#f1f3ff] p-1 rounded-xl border border-[#D1D5DB] w-fit">
          <button
            onClick={() => setActiveSubTab('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'all'
                ? 'bg-white text-[#4648d4] shadow-xs'
                : 'text-[#464554] hover:text-[#141b2b]'
            }`}
          >
            All Insights ({insights.length})
          </button>
          <button
            onClick={() => setActiveSubTab('history')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
              activeSubTab === 'history'
                ? 'bg-white text-[#4648d4] shadow-xs'
                : 'text-[#464554] hover:text-[#141b2b]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>Reading History ({readingHistory.length})</span>
          </button>
        </div>
      </div>

      {activeSubTab === 'all' ? (
        <div className="space-y-6">
          {/* Search Bar with ⌘K */}
          <div className="relative">
            <Search className="w-5 h-5 text-[#767586] absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search insights, prompts, models, tokens, techniques..."
              className="w-full pl-12 pr-10 py-3 bg-white border border-[#D1D5DB] rounded-xl text-sm text-[#141b2b] placeholder:text-[#767586] focus:outline-none focus:border-[#4648d4] shadow-2xs"
              id="archive-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-3.5 p-1 text-[#767586] hover:text-[#141b2b]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Recent Searches Suggestions */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-[#767586]">Popular:</span>
            {recentSearches.map(term => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="text-xs px-2.5 py-1 rounded-full bg-[#f1f3ff] hover:bg-[#e1e8fd] text-[#4648d4] border border-[#D1D5DB] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <CategoryFilter />

          {/* Secondary Filters: Difficulty, Status, Sorting */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-xl border border-[#D1D5DB] text-xs">
            <div className="flex flex-wrap items-center gap-3">
              {/* Difficulty Filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-[#767586] font-medium">Difficulty:</span>
                <select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  className="bg-[#f9f9ff] border border-[#D1D5DB] rounded-md px-2 py-1 text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-[#767586] font-medium">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="bg-[#f9f9ff] border border-[#D1D5DB] rounded-md px-2 py-1 text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                >
                  <option value="all">All Status</option>
                  <option value="unread">Unread Only</option>
                  <option value="read">Completed Only</option>
                </select>
              </div>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-[#767586] font-medium flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort by:</span>
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#f9f9ff] border border-[#D1D5DB] rounded-md px-2 py-1 text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
              >
                <option value="latest">Latest Published</option>
                <option value="popular">Most Read / Views</option>
                <option value="bookmarks">Most Bookmarked</option>
              </select>
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between text-xs text-[#767586] px-1">
            <span>Showing {filteredInsights.length} insights</span>
            {searchQuery && (
              <span>Matching query "{searchQuery}"</span>
            )}
          </div>

          {/* Insights Grid */}
          {filteredInsights.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredInsights.map(insight => (
                <InsightCard key={insight.id} insight={insight} layout="standard" />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl border border-[#D1D5DB] space-y-3">
              <BookOpen className="w-10 h-10 text-[#767586] mx-auto opacity-50" />
              <h3 className="text-base font-semibold text-[#141b2b]">No insights found</h3>
              <p className="text-xs text-[#464554] max-w-sm mx-auto">
                We couldn't find anything matching your filters. Try clearing your search query or selecting a different category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setDifficultyFilter('all');
                  setStatusFilter('all');
                }}
                className="px-4 py-2 bg-[#f1f3ff] text-[#4648d4] font-medium text-xs rounded-lg hover:bg-[#e1e8fd] transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Reading History View */
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-[#D1D5DB] p-6">
            <h2 className="text-lg font-bold text-[#141b2b] mb-4 flex items-center gap-2">
              <History className="w-5 h-5 text-[#4648d4]" />
              <span>Your Reading Log</span>
            </h2>

            {readingHistory.length > 0 ? (
              <div className="divide-y divide-[#e9edff]">
                {readingHistory.map((item, idx) => (
                  <div
                    key={`${item.insightId}-${idx}`}
                    onClick={() => setActiveInsightModal(item.insight)}
                    className="py-3.5 flex items-center justify-between gap-4 hover:bg-[#f9f9ff] px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div>
                      <h4 className="font-semibold text-sm text-[#141b2b] hover:text-[#4648d4]">
                        {item.insight.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-[#767586] mt-0.5">
                        <span className="capitalize">{item.insight.category}</span>
                        <span>•</span>
                        <span>{item.insight.readTime}</span>
                        <span>•</span>
                        <span>Read on {new Date(item.readAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#4648d4] shrink-0">
                      Revisit &rarr;
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#767586] py-6 text-center">
                You haven't marked any insights as read yet. Complete today's insights to see your reading log here!
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
