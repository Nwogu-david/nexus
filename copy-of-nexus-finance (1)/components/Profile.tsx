
import React, { useRef } from 'react';
import { UserProfile } from '../types';

interface ProfileProps {
  isDark?: boolean;
  toggleDark?: () => void;
  user: UserProfile;
  onUpdateAvatar: (newAvatar: string) => void;
  onLogout?: () => void;
}

const Profile: React.FC<ProfileProps> = ({ isDark, toggleDark, user, onUpdateAvatar, onLogout }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sections = [
    { title: 'Personal Info', items: ['Edit Profile', 'Verification Status', 'Connect Accounts'] },
    { title: 'Security', items: ['Change Password', 'Two-Factor Auth', 'Biometric Login'] },
    { title: 'Preferences', items: ['Notifications', 'Language', 'Currency (USD)'] },
  ];

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm text-center transition-colors">
        <div className="relative inline-block mb-4">
          <img 
            src={user.avatar} 
            alt="Profile" 
            className="w-24 h-24 rounded-full border-4 border-indigo-50 dark:border-indigo-900/30 shadow-lg object-cover"
          />
          <button 
            onClick={handleAvatarClick}
            className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-all cursor-pointer"
            aria-label="Upload new avatar"
          >
            ✎
          </button>
          <input 
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
        <p className="text-slate-500 dark:text-slate-400">{user.email}</p>
        <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-2">Balance: ${user.balance.toLocaleString()}</p>
        <div className="mt-6 flex justify-center space-x-2">
          <span className="px-4 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold uppercase">Verified</span>
          <span className="px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold uppercase">Premium Member</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <div key={section.title} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">{section.title}</h3>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item}>
                  <button className="w-full text-left py-3 px-4 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-all flex items-center justify-between">
                    {item}
                    <span className="text-slate-300 dark:text-slate-700">›</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        
        {/* Theme Settings Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4">Display Theme</h3>
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
            <div className="flex items-center space-x-3">
              <span className="text-xl">{isDark ? '🌙' : '☀️'}</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">{isDark ? 'Dark' : 'Light'} Mode</span>
            </div>
            <button 
              onClick={toggleDark}
              className={`w-12 h-6 rounded-full transition-all relative ${isDark ? 'bg-indigo-600' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isDark ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </div>
      
      <button 
        onClick={onLogout}
        className="w-full py-4 bg-rose-50 dark:bg-rose-900/10 text-rose-600 dark:text-rose-400 rounded-2xl font-bold hover:bg-rose-100 dark:hover:bg-rose-900/20 transition-all"
      >
        Sign Out
      </button>
    </div>
  );
};

export default Profile;
