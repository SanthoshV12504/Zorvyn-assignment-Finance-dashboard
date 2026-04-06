import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { TransacTable } from '../components/TransacTable';
import { motion } from 'framer-motion';
import { Search, Download, ExternalLink } from 'lucide-react';

export const Transactions = () => {
  const { transactions } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Transactions');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [sortBy, setSortBy] = useState('Date');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, typeFilter, categoryFilter]);

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All Transactions' || t.type.toLowerCase() === typeFilter.toLowerCase();
    const matchesCategory = categoryFilter === 'All Categories' || t.category === categoryFilter;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex items-center justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Transaction History</h2>
          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mt-2 flex items-center gap-2">
            Reviewing {transactions.length} records with advanced filtering and export options
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-surface border border-brand-slate/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-brand-emerald transition-all">
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </motion.div>

      <div className="glass-card p-6 mb-8 flex flex-wrap items-end gap-6">
        <div className="flex-1 min-w-[200px]">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Description</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input 
              type="text" 
              placeholder="Filter by name..." 
              className="w-full bg-brand-navy border border-brand-slate/10 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-brand-emerald/30 font-medium transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Type</label>
          <select 
            className="bg-brand-navy border border-brand-slate/10 rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-brand-emerald/30 font-bold uppercase tracking-widest text-slate-500"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option>All Transactions</option>
            <option>Income</option>
            <option>Expense</option>
          </select>
        </div>

        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Category</label>
          <select 
            className="bg-brand-navy border border-brand-slate/10 rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-brand-emerald/30 font-bold uppercase tracking-widest text-slate-500"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option>All Categories</option>
            <option>Technology</option>
            <option>Business</option>
            <option>Lifestyle</option>
            <option>Dining</option>
            <option>Housing</option>
          </select>
        </div>
      </div>

      <div className="space-y-6">
        <TransacTable data={filteredTransactions} currentPage={currentPage} pageSize={pageSize} />
        <div className="flex items-center justify-between p-4 px-6 glass-card mt-6">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Showing {filteredTransactions.length === 0 ? 0 : Math.min((currentPage - 1) * pageSize + 1, filteredTransactions.length)} - {Math.min(currentPage * pageSize, filteredTransactions.length)} of {filteredTransactions.length} results
          </p>
          <div className="flex items-center gap-1">
            {[...Array(Math.ceil(filteredTransactions.length / pageSize))].map((_, idx) => {
              const page = idx + 1;
              return (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all ${
                    currentPage === page 
                    ? 'bg-brand-emerald text-white shadow-lg shadow-brand-emerald/20' 
                    : 'hover:bg-brand-slate/10 text-slate-500 hover:text-brand-text'
                  } text-xs font-bold`}
                >
                  {page}
                </button>
              );
            })}
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredTransactions.length / pageSize)))}
              disabled={currentPage === Math.ceil(filteredTransactions.length / pageSize)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-brand-slate/10 text-slate-500 hover:text-brand-text text-xs font-bold transition-all disabled:opacity-20"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
