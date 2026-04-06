import React from 'react';
import { Sun, Moon, Menu } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Header = () => {
  const { currentRole, theme, toggleTheme, toggleSidebar } = useStore();

  return (
    <header className="h-20 border-b border-brand-slate/10 flex items-center justify-between px-4 sm:px-8 bg-brand-surface sticky top-0 z-10 transition-colors duration-500">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 hover:bg-brand-slate/10 rounded-xl transition-all"
        >
          <Menu size={24} className="text-brand-text" />
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-6">
        <button 
          onClick={toggleTheme}
          className="p-2 hover:bg-brand-slate/10 rounded-xl transition-all text-brand-text/60 hover:text-brand-text"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>


      </div>
    </header>
  );
};
