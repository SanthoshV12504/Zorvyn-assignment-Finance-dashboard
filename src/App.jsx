import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './layout/sidebar';
import { Header } from './layout/header';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { Insights } from './pages/Insights';
import { useStore } from './store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const { theme, isSidebarOpen, setSidebarOpen } = useStore();

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    
    if (theme === 'dark') {
      root.classList.add('dark');
    }
  }, [theme]);

  return (
    <div className="flex min-h-screen bg-brand-navy text-brand-text font-sans selection:bg-brand-emerald/30 transition-colors duration-500">
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        <Header />
        
      
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/insights" element={<Insights />} />
          </Routes>
        </div>

        <footer className="py-10 text-center opacity-30 text-[10px] font-bold uppercase tracking-[0.2em] border-t border-brand-slate/10 mx-8">
          Zorvyn Financial Terminal &bull; All Rights Reserved &bull; © 2026
        </footer>
      </main>
    </div>
  );
}

export default App;
