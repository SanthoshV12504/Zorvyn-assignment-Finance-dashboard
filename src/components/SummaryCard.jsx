import React, { useMemo } from 'react';
import { Wallet, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

const StatCard = ({ title, value, icon: Icon, trend, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-6 flex items-center gap-5 group hover:border-brand-emerald/30 transition-all duration-500"
  >
    <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-opacity-100 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 shadow-lg`}>
      <Icon size={24} />
    </div>
    <div className="flex-1">
      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{title}</p>
      <div className="flex items-end gap-2">
        <h3 className="text-2xl font-bold tracking-tight">₹{value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
        <span className={`text-[10px] font-black mb-1 flex items-center gap-1 ${trend > 0 ? 'text-brand-emerald' : 'text-rose-500'}`}>
          {trend > 0 ? '+' : ''}{trend}%
        </span>
      </div>
    </div>
  </motion.div>
);

export const SummaryCard = () => {
  const { transactions } = useStore();

  const stats = useMemo(() => {
    const totalBalance = transactions.reduce((acc, curr) => acc + curr.amount, 0);
    const regularIncome = transactions.filter(t => t.category === 'Income').reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpenses = Math.abs(transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + Math.abs(curr.amount), 0));
    
    return {
      balance: totalBalance,
      income: regularIncome,
      expenses: totalExpenses
    };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 w-full">
      <StatCard 
        title="Total Net Worth" 
        value={stats.balance} 
        icon={Wallet} 
        trend={12.5} 
        color="bg-brand-emerald/10 text-brand-emerald"
        delay={0.1}
      />
      <StatCard 
        title="Monthly Income" 
        value={stats.income / 6} // Average over Jan-Jun
        icon={TrendingUp} 
        trend={8.2} 
        color="bg-blue-500/10 text-blue-500"
        delay={0.2}
      />
      <StatCard 
        title="Monthly Expenses" 
        value={stats.expenses / 6} // Average over Jan-Jun
        icon={TrendingDown} 
        trend={-2.1} 
        color="bg-rose-500/10 text-rose-500"
        delay={0.3}
      />
    </div>
  );
};
