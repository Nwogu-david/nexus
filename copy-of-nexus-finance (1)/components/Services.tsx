
import React, { useState } from 'react';

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'AIRTIME' | 'BILLS'>('AIRTIME');

  const billers = [
    { name: 'Grid Power Co.', icon: '⚡', category: 'Electricity' },
    { name: 'Flow Water', icon: '💧', category: 'Utilities' },
    { name: 'SkyNet Broadband', icon: '🌐', category: 'Internet' },
    { name: 'City Waste', icon: '🗑️', category: 'Service' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-2 border border-slate-200 dark:border-slate-800 flex shadow-sm transition-colors">
        <button 
          onClick={() => setActiveTab('AIRTIME')}
          className={`flex-1 py-3 px-4 rounded-2xl font-bold transition-all ${
            activeTab === 'AIRTIME' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400'
          }`}
        >
          Airtime & Data
        </button>
        <button 
          onClick={() => setActiveTab('BILLS')}
          className={`flex-1 py-3 px-4 rounded-2xl font-bold transition-all ${
            activeTab === 'BILLS' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400'
          }`}
        >
          Utility Bills
        </button>
      </div>

      {activeTab === 'AIRTIME' ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 transition-colors">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Recharge Mobile</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['AT&T', 'Verizon', 'T-Mobile', 'Orange'].map(op => (
              <button key={op} className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 transition-all text-center">
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">
                  {op[0]}
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{op}</span>
              </button>
            ))}
          </div>
          <div className="space-y-4">
            <input 
              type="tel" 
              placeholder="Phone Number" 
              className="w-full px-4 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 font-bold placeholder-slate-400 dark:placeholder-slate-600" 
            />
            <div className="grid grid-cols-3 gap-2">
              {['$10', '$20', '$50', '$100', '$200', 'Custom'].map(v => (
                <button key={v} className="py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                  {v}
                </button>
              ))}
            </div>
            <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg hover:bg-indigo-700">Buy Now</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {billers.map((bill) => (
            <div key={bill.name} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center text-2xl">
                  {bill.icon}
                </div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full uppercase tracking-wider">{bill.category}</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{bill.name}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Payment due in 5 days</p>
              <button className="w-full py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl font-bold text-sm group-hover:bg-indigo-600 transition-colors">Pay Bill</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;
