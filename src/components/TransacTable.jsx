import React from 'react';
import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';
import { Laptop, Briefcase, Plane, Utensils, Home, TrendingUp, MoreVertical, Edit2, Trash2 } from 'lucide-react';

const CategoryIcon = ({ category }) => {
  switch (category) {
    case 'Technology': return <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400"><Laptop size={18} /></div>;
    case 'Business': return <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400"><Briefcase size={18} /></div>;
    case 'Lifestyle': return <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400"><Plane size={18} /></div>;
    case 'Dining': return <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400"><Utensils size={18} /></div>;
    case 'Housing': return <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400"><Home size={18} /></div>;
    default: return <div className="p-2 rounded-xl bg-slate-500/10 text-slate-400"><TrendingUp size={18} /></div>;
  }
};

export const TransacTable = ({ data: externalData, currentPage = 1, pageSize = 6 }) => {
  const { transactions: storeTransactions, currentRole } = useStore();
  const transactionsSource = externalData || storeTransactions;
  const sortedTransactions = [...transactionsSource].sort((a, b) => new Date(b.date) - new Date(a.date));
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedTransactions = sortedTransactions.slice(startIndex, startIndex + pageSize);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card overflow-hidden w-full"
    >
      <div className="p-6 border-b border-brand-slate/10 flex items-center justify-between">
        <h4 className="text-lg font-bold">Recent Transactions</h4>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-brand-surface/50 border-b border-brand-slate/10">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Counterparty</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Amount</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
              {currentRole === 'Admin' && <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-slate/10">
            {paginatedTransactions.map((t) => (
              <tr key={t.id} className="hover:bg-brand-slate/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <CategoryIcon category={t.category} />
                    <span className="font-bold text-sm tracking-tight">{t.description}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-[10px] px-2 py-1 rounded-md bg-brand-slate/10 text-slate-500 font-bold uppercase tracking-widest border border-brand-slate/10">
                    {t.category}
                  </span>
                </td>
                <td className={`px-6 py-4 font-bold text-sm text-right tracking-tight ${t.amount < 0 ? 'text-rose-500' : 'text-brand-emerald'}`}>
                  {t.amount < 0 ? '-' : '+'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold text-slate-500 tracking-tighter">
                    {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald"></div>
                    <span className="text-[10px] font-bold text-brand-emerald uppercase tracking-widest">{t.status}</span>
                  </div>
                </td>
                {currentRole === 'Admin' && (
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg hover:bg-brand-emerald/10 text-brand-emerald hover:text-brand-emerald-dark transition-all">
                        <Edit2 size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-rose-500/10 text-rose-500 transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
