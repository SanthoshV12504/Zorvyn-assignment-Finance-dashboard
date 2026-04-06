import React from 'react';
import { SummaryCard } from '../components/SummaryCard';
import { Chart } from '../components/Chart/Chart';
import { TransacTable } from '../components/TransacTable';
import { InsightsSection } from '../components/InsightsSection';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h2 className="text-3xl font-bold tracking-tight">Financial Overview</h2>
        <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mt-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse"></span>
          Real-time data from Jan-Jun 2025
        </p>
      </motion.div>

      <div className="space-y-10">
        <SummaryCard />
        <Chart />
        <TransacTable pageSize={5} />
      </div>
    </div>
  );
};
