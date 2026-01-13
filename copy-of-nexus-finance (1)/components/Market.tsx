
import React, { useState } from 'react';
import { MOCK_MARKET } from '../constants.tsx';
import { MarketItem } from '../types';
import { getMarketAnalysis } from '../services/geminiService';

const Market: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<MarketItem | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const fetchAnalysis = async (item: MarketItem) => {
    setSelectedItem(item);
    setAnalyzing(true);
    const res = await getMarketAnalysis(item.name);
    setAnalysis(res || 'Analysis failed.');
    setAnalyzing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Market Pulse</h2>
          <div className="space-y-4">
            {MOCK_MARKET.map((item) => (
              <div 
                key={item.id} 
                onClick={() => fetchAnalysis(item)}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedItem?.id === item.id 
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800' 
                    : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl shadow-sm flex items-center justify-center text-xl font-bold">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{item.name}</h4>
                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">{item.symbol}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">${item.price.toLocaleString()}</p>
                  <p className={`text-xs font-bold ${item.change24h > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {item.change24h > 0 ? '↑' : '↓'} {Math.abs(item.change24h)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24 transition-colors">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-xl">🤖</span>
            <h3 className="font-bold text-slate-900 dark:text-white">AI Market Insights</h3>
          </div>
          {selectedItem ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-2xl">{selectedItem.icon}</span>
                <span className="font-bold text-slate-900 dark:text-white">{selectedItem.name} Analysis</span>
              </div>
              {analyzing ? (
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-full"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-5/6"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-4/6"></div>
                </div>
              ) : (
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-2xl">
                  {analysis}
                </p>
              )}
              <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-indigo-700 transition-all">
                Trade {selectedItem.symbol}
              </button>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-sm text-slate-400 dark:text-slate-500">Select an asset to see AI market sentiment analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Market;
