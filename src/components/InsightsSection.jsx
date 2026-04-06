import React, { useMemo } from 'react';
import { Target, Zap, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

export const InsightsSection = () => {
  const { transactions } = useStore();

  const insights = useMemo(() => {
    const categoryTotals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
    });
    
    const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const mainCategory = sortedCategories[0]?.[0] || 'N/A';
    const totalIncome = transactions.filter(t => t.category === 'Income').reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + Math.abs(curr.amount), 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;

    return { mainCategory, savingsRate, totalIncome };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 border-l-4 border-brand-emerald"
      >
        <div className="flex items-center gap-3 mb-4 text-brand-emerald font-bold">
          <Zap size={20} />
          <h4 className="font-bold text-xs uppercase tracking-widest">Key Insight</h4>
        </div>
        <p className="text-sm font-medium text-slate-500 leading-relaxed">
          Your <span className="text-brand-text font-bold tracking-tight">{insights.mainCategory}</span> spending is the highest among all categories. Consider reviewing this area to optimize your budget.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6 border-l-4 border-blue-400"
      >
        <div className="flex items-center gap-3 mb-4 text-blue-400 font-bold">
          <TrendingUp size={20} />
          <h4 className="font-bold text-xs uppercase tracking-widest">Savings Trend</h4>
        </div>
        <p className="text-sm font-medium text-slate-500 leading-relaxed">
          Average savings rate for Jan-Jun 2025 is <span className="text-brand-emerald font-bold">{insights.savingsRate}%</span>. You are on track for your year-end goals.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6 border-l-4 border-purple-400"
      >
        <div className="flex items-center gap-3 mb-4 text-purple-400 font-bold">
          <Target size={20} />
          <h4 className="font-bold text-xs uppercase tracking-widest">Budget Goal</h4>
        </div>
        <p className="text-sm font-medium text-slate-500 leading-relaxed">
          Monthly income is averaging <span className="text-brand-text font-bold tracking-tight">₹{(insights.totalIncome / 6).toLocaleString('en-IN')}</span>. Maintain this to reach <span className="text-purple-400 font-bold">₹1,25,000</span> net worth by December.
        </p>
      </motion.div>
    </div>
  );
};
