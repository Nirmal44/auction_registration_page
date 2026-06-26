import React, { useState } from 'react';
import ThemeLight from './ThemeLight';
import ThemeDark from './ThemeDark';
import { Moon, Sun } from 'lucide-react';

export default function App() {
  // Default to dark theme as requested for CrickBro aesthetic
  const [isDark, setIsDark] = useState(true);

  // Toggle body background immediately to prevent flash during swap
  React.useEffect(() => {
    document.body.style.backgroundColor = isDark ? '#040714' : '#f8fafc';
    document.body.style.colorScheme = isDark ? 'dark' : 'light';
  }, [isDark]);

  return (
    <>
      {/* Floating Theme Toggle Button */}
      <button 
        onClick={() => setIsDark(!isDark)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
          isDark 
            ? 'bg-amber-400 text-indigo-950 shadow-amber-400/20' 
            : 'bg-indigo-900 text-white shadow-indigo-900/30'
        }`}
        aria-label="Toggle Theme"
      >
        {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>

      {/* Render selected theme */}
      {isDark ? <ThemeDark /> : <ThemeLight />}
    </>
  );
}