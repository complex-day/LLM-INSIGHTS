import React from 'react';
import { Code, Coins, Newspaper, Wrench, Sparkles, Clock, Bookmark, CheckCircle2, Eye, ArrowRight } from 'lucide-react';
import { Insight } from '../../types';
import { useApp } from '../../context/AppContext';

interface InsightCardProps {
  insight: Insight;
  layout?: 'bento' | 'standard' | 'compact';
}

export const InsightCard: React.FC<InsightCardProps> = ({ insight, layout = 'standard' }) => {
  const { setActiveInsightModal, toggleBookmark } = useApp();

  const getCategoryMeta = (cat: string) => {
    switch (cat) {
      case 'prompt':
        return {
          label: insight.categoryLabel || 'Prompt',
          icon: Code,
          badgeBg: 'bg-[#8B5CF6]/10 text-[#8B5CF6]',
          hoverBorder: 'hover:border-[#8B5CF6]/40',
        };
      case 'token':
        return {
          label: insight.categoryLabel || 'Tokens',
          icon: Coins,
          badgeBg: 'bg-[#10B981]/10 text-[#006c49]',
          hoverBorder: 'hover:border-[#10B981]/40',
        };
      case 'news':
        return {
          label: insight.categoryLabel || 'News',
          icon: Newspaper,
          badgeBg: 'bg-[#3B82F6]/10 text-[#3B82F6]',
          hoverBorder: 'hover:border-[#3B82F6]/40',
        };
      case 'usecase':
        return {
          label: insight.categoryLabel || 'Use Case',
          icon: Wrench,
          badgeBg: 'bg-[#F59E0B]/10 text-[#b45309]',
          hoverBorder: 'hover:border-[#F59E0B]/40',
        };
      case 'tool':
      default:
        return {
          label: insight.categoryLabel || 'Tool',
          icon: Sparkles,
          badgeBg: 'bg-[#EC4899]/10 text-[#EC4899]',
          hoverBorder: 'hover:border-[#EC4899]/40',
        };
    }
  };

  const meta = getCategoryMeta(insight.category);
  const CategoryIcon = meta.icon;
  const isWide = insight.featuredSize === 'wide' && layout === 'bento';
  const isLarge = insight.featuredSize === 'large' && layout === 'bento';

  return (
    <article
      onClick={() => setActiveInsightModal(insight)}
      className={`group relative bg-white rounded-xl border border-[#D1D5DB] shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between ${
        insight.isRead ? 'opacity-85 hover:opacity-100 bg-[#f9f9ff]' : ''
      } ${
        isWide ? 'lg:col-span-2' : ''
      } ${
        isLarge ? 'md:col-span-2' : ''
      }`}
      id={`insight-card-${insight.id}`}
    >
      <div className="p-5 flex flex-col flex-grow">
        {/* Header: Category Badge + Difficulty & Read Checkmark */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider ${meta.badgeBg}`}
            >
              <CategoryIcon className="w-3.5 h-3.5" />
              <span>{meta.label}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {insight.isRead && (
              <span
                className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-full"
                title="Completed"
              >
                <CheckCircle2 className="w-3.5 h-3.5 fill-[#10B981] text-white" />
                <span>Read</span>
              </span>
            )}
            <span className="text-xs font-medium text-[#464554] bg-[#dce2f7]/60 px-2.5 py-0.5 rounded capitalize">
              {insight.difficultyLabel || insight.difficulty}
            </span>
          </div>
        </div>

        {/* Content Body: Title and Description */}
        <div className={`flex flex-col ${isWide ? 'md:flex-row gap-6' : ''} flex-grow`}>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-lg sm:text-xl text-[#141b2b] group-hover:text-[#4648d4] transition-colors leading-snug mb-2">
                {insight.title}
              </h3>
              <p className="text-sm text-[#464554] leading-relaxed line-clamp-3 mb-4">
                {insight.summary}
              </p>
            </div>

            {/* Optional code snippet preview inside card if featured */}
            {insight.systemPromptSnippet && (
              <div className="mb-4 bg-[#F9FAFB] rounded-lg p-3 border border-[#D1D5DB] font-mono text-xs text-[#141b2b] overflow-x-auto space-y-1">
                <div>
                  <span className="text-[#4648d4] font-semibold">System:</span> "{insight.systemPromptSnippet}"
                </div>
                <div>
                  <span className="text-[#3B82F6] font-semibold">User:</span> "{insight.userPromptSnippet}"
                </div>
                <div>
                  <span className="text-[#10B981] font-semibold">Assistant:</span> "{insight.assistantPromptSnippet}"
                </div>
              </div>
            )}
          </div>

          {/* Wide card optional illustration image */}
          {isWide && insight.image && (
            <div className="hidden md:block w-48 shrink-0 rounded-lg overflow-hidden relative border border-[#c7c4d7]/40 bg-[#e1e8fd]">
              <img
                src={insight.image}
                alt={insight.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          )}
        </div>

        {/* Footer Meta Details */}
        <div className="flex items-center justify-between pt-4 mt-auto border-t border-[#e9edff]">
          <div className="flex items-center gap-3 text-xs text-[#767586]">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{insight.readTime}</span>
            </span>
            {insight.viewsCount && (
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                <span>{insight.viewsCount.toLocaleString()}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleBookmark(insight.id);
              }}
              aria-label={insight.isBookmarked ? 'Remove bookmark' : 'Bookmark insight'}
              className={`p-1.5 rounded-full transition-colors ${
                insight.isBookmarked
                  ? 'text-[#4648d4] bg-[#e1e8fd]'
                  : 'text-[#767586] hover:text-[#4648d4] hover:bg-[#f1f3ff]'
              }`}
              id={`bookmark-btn-${insight.id}`}
            >
              <Bookmark className={`w-4 h-4 ${insight.isBookmarked ? 'fill-[#4648d4]' : ''}`} />
            </button>

            <span className="text-xs font-semibold text-[#4648d4] flex items-center group-hover:translate-x-0.5 transition-transform">
              Read <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
