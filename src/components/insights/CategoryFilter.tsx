import React from 'react';
import { Code, Coins, Newspaper, Wrench, Sparkles, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CategoryFilter: React.FC = () => {
  const { selectedCategory, setSelectedCategory, insights } = useApp();

  const categories = [
    { id: 'all', label: 'All', icon: Layers },
    { id: 'prompt', label: 'Prompts', icon: Code, count: insights.filter(i => i.category === 'prompt').length },
    { id: 'token', label: 'Tokens', icon: Coins, count: insights.filter(i => i.category === 'token').length },
    { id: 'news', label: 'News', icon: Newspaper, count: insights.filter(i => i.category === 'news').length },
    { id: 'usecase', label: 'Use Cases', icon: Wrench, count: insights.filter(i => i.category === 'usecase').length },
    { id: 'tool', label: 'Tools', icon: Sparkles, count: insights.filter(i => i.category === 'tool').length },
  ];

  return (
    <div className="overflow-x-auto pb-2 mb-6 scrollbar-hide">
      <div className="flex items-center gap-2.5 min-w-max">
        {categories.map(cat => {
          const isSelected = selectedCategory === cat.id;
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                isSelected
                  ? 'bg-[#141b2b] text-white shadow-sm scale-102'
                  : 'bg-white text-[#464554] border border-[#D1D5DB] hover:border-[#4648d4] hover:text-[#4648d4]'
              }`}
              id={`cat-filter-${cat.id}`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#767586]'}`} />
              <span>{cat.label}</span>
              {cat.count !== undefined && (
                <span
                  className={`text-xs px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-[#f1f3ff] text-[#464554]'
                  }`}
                >
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
