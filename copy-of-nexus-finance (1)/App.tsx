
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Market from './components/Market';
import Profile from './components/Profile';
import Transfer from './components/Transfer';
import Services from './components/Services';
import { View, UserProfile } from './types';
import { MOCK_USER } from './constants.tsx';

const App: React.FC = () => {
  const [currentView, setView] = useState<View>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState<UserProfile>(MOCK_USER);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('nexus-theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Load existing session and users
  useEffect(() => {
    const sessionEmail = localStorage.getItem('nexus_session');
    const storedUsers = JSON.parse(localStorage.getItem('nexus_users') || '[]');
    
    if (sessionEmail) {
      const activeUser = storedUsers.find((u: any) => u.email === sessionEmail);
      if (activeUser) {
        setUser(activeUser);
        setIsLoggedIn(true);
      }
    }
  }, []);

  // Sync user changes to "database" (localStorage)
  useEffect(() => {
    if (isLoggedIn && user) {
      const storedUsers = JSON.parse(localStorage.getItem('nexus_users') || '[]');
      const userIndex = storedUsers.findIndex((u: any) => u.email === user.email);
      if (userIndex !== -1) {
        storedUsers[userIndex] = user;
      } else {
        storedUsers.push(user);
      }
      localStorage.setItem('nexus_users', JSON.stringify(storedUsers));
    }
  }, [user, isLoggedIn]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('nexus-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleDark = () => setIsDark(prev => !prev);

  const handleAddMoney = (amount: number) => {
    setUser(prev => ({ ...prev, balance: prev.balance + amount }));
  };

  const handleSendMoney = (amount: number) => {
    if (user.balance >= amount) {
      setUser(prev => ({ ...prev, balance: prev.balance - amount }));
      return true;
    }
    return false;
  };

  const handleUpdateAvatar = (newAvatar: string) => {
    setUser(prev => ({ ...prev, avatar: newAvatar }));
  };

  const handleLogout = () => {
    localStorage.removeItem('nexus_session');
    setIsLoggedIn(false);
    setAuthMode('login');
    setShowPassword(false);
  };

  const onAuthSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const name = formData.get('name') as string;

    const storedUsers = JSON.parse(localStorage.getItem('nexus_users') || '[]');

    if (authMode === 'register') {
      if (storedUsers.some((u: any) => u.email === email)) {
        alert('User already exists!');
        return;
      }
      const newUser: UserProfile & { password?: string } = {
        name,
        email,
        password,
        accountNumber: Math.floor(1000000000 + Math.random() * 9000000000).toString(),
        balance: 1000, // Starting bonus
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
      };
      storedUsers.push(newUser);
      localStorage.setItem('nexus_users', JSON.stringify(storedUsers));
      localStorage.setItem('nexus_session', email);
      setUser(newUser);
      setIsLoggedIn(true);
    } else {
      const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password);
      if (foundUser) {
        localStorage.setItem('nexus_session', email);
        setUser(foundUser);
        setIsLoggedIn(true);
      } else if (email === MOCK_USER.email && password === 'password') {
        localStorage.setItem('nexus_session', email);
        setUser(MOCK_USER);
        setIsLoggedIn(true);
      } else {
        alert('Invalid credentials');
      }
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 transition-colors duration-300">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl p-10 border border-slate-100 dark:border-slate-800">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mb-4 shadow-lg shadow-indigo-200 dark:shadow-none">N</div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Nexus Finance</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
              {authMode === 'login' ? 'Welcome back to your vault.' : 'Create your financial ecosystem.'}
            </p>
          </div>
          
          <form className="space-y-5" onSubmit={onAuthSubmit}>
            {authMode === 'register' && (
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
                <input 
                  name="name"
                  type="text" 
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-900/20 outline-none transition-all font-medium" 
                  placeholder="John Doe"
                />
              </div>
            )}
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
              <input 
                name="email"
                type="email" 
                required
                defaultValue={authMode === 'login' ? "manny.david@nexus.io" : ""}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-900/20 outline-none transition-all font-medium" 
                placeholder="email@example.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Password</label>
              <div className="relative">
                <input 
                  name="password"
                  type={showPassword ? "text" : "password"} 
                  required
                  defaultValue={authMode === 'login' ? "password" : ""}
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-900/20 outline-none transition-all font-medium pr-12" 
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            
            {authMode === 'login' && (
              <div className="flex items-center justify-between text-sm px-1">
                <label className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input type="checkbox" className="rounded-md border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-transparent" defaultChecked />
                  <span>Remember me</span>
                </label>
                <button type="button" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Forgot password?</button>
              </div>
            )}

            <button 
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 dark:shadow-none hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm">
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {authMode === 'login' ? (
                <>Don't have an account? <button onClick={() => setAuthMode('register')} className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Join Nexus</button></>
              ) : (
                <>Already have an account? <button onClick={() => setAuthMode('login')} className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Sign In</button></>
              )}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard user={user} onAddMoney={handleAddMoney} onNavigateTransfer={() => setView('transfer')} />;
      case 'transactions': return <Transactions />;
      case 'transfer': return <Transfer balance={user.balance} onSendMoney={handleSendMoney} />;
      case 'market': return <Market />;
      case 'profile': return <Profile isDark={isDark} toggleDark={toggleDark} user={user} onUpdateAvatar={handleUpdateAvatar} onLogout={handleLogout} />;
      case 'services': return <Services />;
      default: return <Dashboard user={user} onAddMoney={handleAddMoney} onNavigateTransfer={() => setView('transfer')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20 md:pb-0 transition-colors duration-300">
      <Sidebar user={user} currentView={currentView} setView={setView} isDark={isDark} toggleDark={toggleDark} onLogout={handleLogout} />
      
      <main className="md:ml-64 p-4 md:p-8 lg:p-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>

      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/3 bg-indigo-50/50 dark:bg-indigo-900/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-1/4 h-1/4 bg-blue-50/50 dark:bg-blue-900/10 blur-[80px] rounded-full pointer-events-none"></div>
    </div>
  );
};

export default App;
