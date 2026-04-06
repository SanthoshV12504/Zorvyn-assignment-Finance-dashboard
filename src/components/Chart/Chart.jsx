import React, { useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4'];

export const Chart = () => {
  const { transactions } = useStore();

  const areaData = useMemo(() => {
    const monthlyData = [
      { name: 'Jan', value: 25000 }, // Starting point
      { name: 'Feb', value: 0 },
      { name: 'Mar', value: 0 },
      { name: 'Apr', value: 0 },
      { name: 'May', value: 0 },
      { name: 'Jun', value: 0 },
    ];

    let runningBalance = 25000;
    transactions.forEach(t => {
      const month = new Date(t.date).getMonth();
      if (month < 6 && t.id !== 'init') {
        runningBalance += t.amount;
        monthlyData[month].value = runningBalance;
      }
    });

    return monthlyData;
  }, [transactions]);

  const pieData = useMemo(() => {
    const categories = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
    });

    return Object.entries(categories).map(([name, value]) => ({ name, value: Math.round(value) }));
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10 w-full">
      {/* Area Chart - Growth */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="lg:col-span-2 glass-card p-8 min-h-[450px] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-brand-emerald shadow-[0_0_15px_#10b981]"></div>
        <div className="flex items-center justify-between mb-10">
          <div>
            <h4 className="text-xl font-bold tracking-tight">Net Balance Trend</h4>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Jan-Jun 2025 Financial Performance</p>
          </div>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                dy={15}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                tickFormatter={(value) => `₹${value/1000}k`}
              />
              <Tooltip 
                contentStyle={{ 
                    backgroundColor: 'hsl(var(--brand-surface))', 
                    borderRadius: '12px', 
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(148, 163, 184, 0.1)'
                }}
                itemStyle={{ color: '#10b981', fontWeight: 700, fontSize: '12px' }}
                labelStyle={{ fontWeight: 800, color: '#94a3b8', marginBottom: '8px' }}
                formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Balance']}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-8 min-h-[450px] flex flex-col"
      >
        <div className="mb-8">
          <h4 className="text-xl font-bold tracking-tight">Expense Allocation</h4>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Jan-Jun 2025 Spending Structure</p>
        </div>

        <div className="flex-1 h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                    backgroundColor: 'hsl(var(--brand-surface))', 
                    borderRadius: '12px', 
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(148, 163, 184, 0.1)'
                }}
                itemStyle={{ color: 'hsl(var(--brand-text))', fontWeight: 600, fontSize: '12px' }}
                formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value) => <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};
