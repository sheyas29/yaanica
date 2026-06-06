"use client";

import { useState, useEffect } from 'react';


export default function ThemeToggle() {
  const [theme, setTheme] = useState('midnight');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('yaanica-theme') || 'midnight';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'midnight' ? 'silver' : 'midnight';
    setTheme(newTheme);
    localStorage.setItem('yaanica-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  if (!mounted) return <div className="w-12 h-6" />;

  return (
    <button 
      onClick={toggleTheme}
      className="pointer-events-auto w-12 h-6 rounded-full bg-border-light flex items-center p-1 cursor-pointer hover:bg-border-light/80 transition-colors ease-decisive"
      aria-label={theme === 'midnight' ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={theme === 'silver'}
    >
      <div className={`w-4 h-4 rounded-full bg-text-primary transition-transform duration-500 ease-decisive flex items-center justify-center ${theme === 'silver' ? 'translate-x-6' : 'translate-x-0'}`}>
      </div>
    </button>
  );
}
