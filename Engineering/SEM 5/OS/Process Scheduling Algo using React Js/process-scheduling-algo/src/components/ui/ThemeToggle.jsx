import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const ThemeToggle = ({ className = "" }) => {
  // Determine initial theme
  const getInitialTheme = () => {
    if (typeof window === 'undefined') return false;
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) return storedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setIsDarkMode(prev => !prev)}
      className={`fixed top-4 right-4 z-50 w-11 h-11 rounded-lg bg-background/80 backdrop-blur-sm border border-border shadow-educational-md hover:bg-muted/50 transition-educational ${className}`}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Icon
        name={isDarkMode ? 'Sun' : 'Moon'}
        size={20}
        color="var(--color-foreground)"
        strokeWidth={2}
        className="transition-educational"
      />
    </Button>
  );
};

export default ThemeToggle;
