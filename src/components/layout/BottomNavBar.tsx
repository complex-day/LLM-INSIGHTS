import React from 'react';
import { Home, History, Bookmark, User as UserIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavTab } from '../../types';

export const BottomNavBar: React.FC = () => {
  const { currentTab, setCurrentTab } = useApp();

  const items: { id: NavTab; label: string; icon: typeof Home }[] = [
    { id: 'today', label: 'Home', icon: Home },
    { id: 'archive', label: 'Archive', icon: History },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'profile', label: 'Profile', icon: UserIcon },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#ffffff] border-t border-[#D1D5DB] shadow-lg flex items-center justify-around px-2 py-1.5 safe-area-bottom">
      {items.map(item => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setCurrentTab(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-150 ${
              isActive
                ? 'bg-[#6063ee] text-[#ffffff] shadow-xs scale-100'
                : 'text-[#464554] hover:bg-[#e1e8fd] hover:text-[#4648d4] scale-95'
            }`}
            id={`mobile-tab-${item.id}`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
            <span className="text-[11px] font-medium mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
