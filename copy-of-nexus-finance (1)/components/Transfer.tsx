
import React, { useState } from 'react';

interface TransferProps {
  balance: number;
  onSendMoney: (amount: number) => boolean;
}

const Transfer: React.FC<TransferProps> = ({ balance, onSendMoney }) => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    if (numericAmount > balance) {
      setError('Insufficient balance for this transaction.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const result = onSendMoney(numericAmount);
      setLoading(false);
      if (result) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 5000);
        setAmount('');
        setRecipient('');
      } else {
        setError('Transaction failed. Please try again.');
      }
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send Money</h2>
        
        {success && (
          <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-800/50 flex items-center space-x-3 animate-bounce">
            <span className="text-xl">✅</span>
            <span className="font-medium">Transfer successful! Recipient will receive funds shortly.</span>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 rounded-2xl border border-rose-100 dark:border-rose-800/50 flex items-center space-x-3">
            <span className="text-xl">⚠️</span>
            <span className="font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleSend} className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Recipient Name or Account Number</label>
              <span className="text-xs text-slate-500 dark:text-slate-400">Balance: ${balance.toLocaleString()}</span>
            </div>
            <input 
              type="text"
              required
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="e.g. John Doe or 309485..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-400 dark:placeholder-slate-600"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Amount ($)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 font-bold">$</span>
              <input 
                type="number"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-bold text-lg placeholder-slate-400 dark:placeholder-slate-600"
              />
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-between transition-colors">
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">Transaction Fee</span>
            <span className="text-sm text-slate-900 dark:text-white font-bold">$0.00 (Free)</span>
          </div>

          <button 
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
              loading ? 'bg-slate-400 dark:bg-slate-700 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
            }`}
          >
            {loading ? 'Processing...' : 'Send Money Now'}
          </button>
        </form>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
        <h3 className="font-bold text-slate-900 dark:text-white mb-4">Frequent Recipients</h3>
        <div className="flex space-x-4 overflow-x-auto pb-2 no-scrollbar">
          {['Sarah J.', 'Mike R.', 'David L.', 'Elena W.'].map((name, i) => (
            <button 
              key={i} 
              type="button"
              onClick={() => setRecipient(name)}
              className="flex flex-col items-center space-y-2 flex-shrink-0 group"
            >
              <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg font-bold text-slate-600 dark:text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {name[0]}
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">{name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Transfer;
