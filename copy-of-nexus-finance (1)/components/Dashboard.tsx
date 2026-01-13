
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_TRANSACTIONS } from '../constants.tsx';
import { getFinancialInsights } from '../services/geminiService';
import { TransactionType, UserProfile } from '../types';

interface DashboardProps {
  user: UserProfile;
  onAddMoney: (amount: number) => void;
  onNavigateTransfer: () => void;
}

const data = [
  { name: 'Mon', amount: 4000 },
  { name: 'Tue', amount: 3000 },
  { name: 'Wed', amount: 2000 },
  { name: 'Thu', amount: 2780 },
  { name: 'Fri', amount: 1890 },
  { name: 'Sat', amount: 2390 },
  { name: 'Sun', amount: 3490 },
];

const Dashboard: React.FC<DashboardProps> = ({ user, onAddMoney, onNavigateTransfer }) => {
  const [insights, setInsights] = useState<string[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoadingInsights(true);
      const res = await getFinancialInsights(MOCK_TRANSACTIONS, user.balance);
      setInsights(res);
      setLoadingInsights(false);
    };
    fetchInsights();
  }, [user.balance]);

  const handleQuickAdd = () => {
    // Automatically increase by $1000 as requested
    onAddMoney(1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, {user.name.split(' ')[0]}!</h1>
          <p className="text-slate-500 dark:text-slate-400">Here's what's happening with your accounts today.</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={handleQuickAdd}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-all flex items-center space-x-1"
          >
            <span>Add $1,000</span>
          </button>
          <button 
            onClick={onNavigateTransfer}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-medium shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
          >
            Send
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Card */}
        <div className="lg:col-span-2 bg-indigo-600 dark:bg-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10">
            <p className="text-indigo-100 font-medium mb-1">Total Balance</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">${user.balance.toLocaleString()}</h2>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-indigo-100 text-xs font-semibold uppercase mb-1">Account Number</p>
                <p className="text-lg font-mono tracking-widest">**** **** {user.accountNumber.slice(-4)}</p>
              </div>
              <div className="h-10 w-16 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center font-bold italic">VISA</div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400/20 rounded-full -ml-10 -mb-10 blur-2xl"></div>
        </div>

        {/* AI Financial Insights */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-xl">✨</span>
            <h3 className="font-bold text-slate-900 dark:text-white">AI Financial Coach</h3>
          </div>
          <div className="flex-1 space-y-4">
            {loadingInsights ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="animate-pulse flex space-x-3">
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-full"></div>
                </div>
              ))
            ) : (
              insights.map((insight, idx) => (
                <div key={idx} className="bg-indigo-50/50 dark:bg-indigo-900/20 p-4 rounded-2xl border border-indigo-100/50 dark:border-indigo-800/30">
                  <p className="text-sm text-indigo-900 dark:text-indigo-100 leading-relaxed font-medium">{insight}</p>
                </div>
              ))
            )}
          </div>
          <button className="mt-4 w-full py-2 text-indigo-600 dark:text-indigo-400 text-sm font-semibold hover:underline">Get Detailed Report</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">Spending Overview</h3>
            <select className="text-xs font-semibold bg-slate-50 dark:bg-slate-800 border-none rounded-lg px-2 py-1 text-slate-500 dark:text-slate-400 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}} 
                  dy={10} 
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)'
                  }}
                  itemStyle={{ color: '#4f46e5' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Recent Activity */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">Recent Activity</h3>
            <button className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700">View All</button>
          </div>
          <div className="space-y-4">
            {MOCK_TRANSACTIONS.slice(0, 4).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    tx.type === TransactionType.CREDIT 
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {tx.title[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate w-32 md:w-auto">{tx.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{tx.category}</p>
                  </div>
                </div>
                <p className={`text-sm font-bold ${
                  tx.type === TransactionType.CREDIT ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-200'
                }`}>
                  {tx.type === TransactionType.CREDIT ? '+' : '-'}${tx.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
