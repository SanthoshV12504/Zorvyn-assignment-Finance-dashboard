import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { InsightsSection } from '../components/InsightsSection';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

export const Insights = () => {
  const { transactions } = useStore();

  const comparisonData = useMemo(() => {
    const monthlyTotals = [
      { name: 'Jan', income: 0, expense: 0 },
      { name: 'Feb', income: 0, expense: 0 },
      { name: 'Mar', income: 0, expense: 0 },
      { name: 'Apr', income: 0, expense: 0 },
      { name: 'May', income: 0, expense: 0 },
      { name: 'Jun', income: 0, expense: 0 },
    ];

    transactions.forEach(t => {
      const monthIdx = new Date(t.date).getMonth();
      if (monthIdx < 6 && t.id !== 'init') {
        if (t.type === 'income') {
          monthlyTotals[monthIdx].income += t.amount;
        } else {
          monthlyTotals[monthIdx].expense += Math.abs(t.amount);
        }
      }
    });

    return monthlyTotals;
  }, [transactions]);

  const topCategory = useMemo(() => {
    const categoryTotals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
    });
    return Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
  }, [transactions]);
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex items-center justify-between"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1 px-2 rounded-md bg-brand-emerald text-white text-[8px] font-bold uppercase tracking-wider">AI Powered</div>
            <h2 className="text-3xl font-bold tracking-tight">FinFlow Insights</h2>
          </div>
          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
            Strategic overview for Jan-Jun 2025
          </p>
        </div>
      </motion.div>

      <div className="space-y-8">
        <InsightsSection />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-lg font-bold">Monthly Comparison</h4>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Income vs Expense performance (2025)</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-emerald"></div>
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Expense</span>
                </div>
              </div>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: 'rgba(148, 163, 184, 0.05)' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-brand-surface border border-brand-slate/10 p-3 rounded-xl shadow-2xl backdrop-blur-md">
                            <p className="text-xs font-bold text-slate-400 mb-2">{payload[0].payload.name}</p>
                            <div className="space-y-1">
                              <p className="text-sm font-bold text-brand-emerald">Income: ₹{payload[0].value.toLocaleString('en-IN')}</p>
                              <p className="text-sm font-bold text-blue-400">Expense: ₹{payload[1].value.toLocaleString('en-IN')}</p>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="expense" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 flex flex-col"
          >
            <div className="mb-6">
              <h4 className="text-lg font-bold">Deep Observations</h4>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Manual and AI-detected patterns</p>
            </div>

            <div className="space-y-4 flex-1">
              <div className="flex gap-4 p-4 rounded-2xl bg-brand-slate/5 border border-brand-slate/10 items-start">
                <Sparkles className="text-brand-emerald mt-1 shrink-0" size={18} />
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-widest mb-1 text-slate-400">Savings High</h5>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">Your portfolio yield is optimized. Net accumulation for H1 2025 is trending upwards.</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 rounded-2xl bg-brand-slate/5 border border-brand-slate/10 items-start">
                <AlertCircle className="text-rose-500 mt-1 shrink-0" size={18} />
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-widest mb-1 text-slate-400">Expense Alert</h5>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">High volume detected in <span className="text-rose-500 font-bold">{topCategory}</span> category this period.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-brand-slate/5 border border-brand-slate/10 items-start">
                <CheckCircle2 className="text-blue-400 mt-1 shrink-0" size={18} />
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-widest mb-1 text-slate-400">Debt Management</h5>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">Recurring housing expenses are stable at 33% of gross income.</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
};
