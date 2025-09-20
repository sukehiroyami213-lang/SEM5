import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
             (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)')?.matches);
    }
    return false;
  });

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    
    if (typeof window !== 'undefined') {
      const theme = newTheme ? 'dark' : 'light';
      localStorage.setItem('theme', theme);
      document.documentElement?.classList?.toggle('dark', newTheme);
    }
  };

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement?.classList?.toggle('dark', isDarkMode);
    }
  }, [isDarkMode]);

  return (
    <header className="w-full bg-background border-b border-border shadow-educational sticky top-0 z-50">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Icon 
              name="Cpu" 
              size={24} 
              color="var(--color-primary-foreground)" 
              strokeWidth={2}
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              ProcessScheduler
            </h1>
            <p className="text-xs text-muted-foreground font-medium">
              CPU Scheduling Simulator
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="hidden md:flex items-center space-x-1">
          <Button
            variant="ghost"
            className="text-foreground hover:text-primary hover:bg-muted/50 px-4 py-2 rounded-md transition-educational"
          >
            <Icon name="Play" size={16} className="mr-2" />
            Simulator
          </Button>
          
          {/* <Button
            variant="ghost"
            className="text-muted-foreground hover:text-primary hover:bg-muted/50 px-4 py-2 rounded-md transition-educational"
          >
            <Icon name="BookOpen" size={16} className="mr-2" />
            Algorithms
          </Button> */}
          
          {/* <Button
            variant="ghost"
            className="text-muted-foreground hover:text-primary hover:bg-muted/50 px-4 py-2 rounded-md transition-educational"
          >
            <Icon name="BarChart3" size={16} className="mr-2" />
            Analysis
          </Button> */}
          
            {/* <Button
              variant="ghost"
              className="text-muted-foreground hover:text-primary hover:bg-muted/50 px-4 py-2 rounded-md transition-educational"
            >
              <Icon name="Download" size={16} className="mr-2" />
              Export
            </Button> */}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-10 h-10 rounded-md hover:bg-muted/50 transition-educational"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Icon 
              name={isDarkMode ? 'Sun' : 'Moon'} 
              size={20} 
              color="var(--color-muted-foreground)"
              strokeWidth={2}
            />
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden w-10 h-10 rounded-md hover:bg-muted/50 transition-educational"
            aria-label="Open menu"
          >
            <Icon 
              name="Menu" 
              size={20} 
              color="var(--color-muted-foreground)"
              strokeWidth={2}
            />
          </Button>

          {/* Help Button */}
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex items-center space-x-2 px-3 py-2 text-sm font-medium border-border hover:bg-muted/50 transition-educational"
          >
            <Icon name="HelpCircle" size={16} />
            <span>Help</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Overlay - Hidden by default, would be shown with state management */}
      <div className="hidden md:hidden bg-background border-t border-border">
        <nav className="px-6 py-4 space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-foreground hover:text-primary hover:bg-muted/50 px-4 py-3 rounded-md transition-educational"
          >
            <Icon name="Play" size={16} className="mr-3" />
            Simulator
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-muted/50 px-4 py-3 rounded-md transition-educational"
          >
            <Icon name="BookOpen" size={16} className="mr-3" />
            Algorithms
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-muted/50 px-4 py-3 rounded-md transition-educational"
          >
            <Icon name="BarChart3" size={16} className="mr-3" />
            Analysis
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-muted/50 px-4 py-3 rounded-md transition-educational"
          >
            <Icon name="Download" size={16} className="mr-3" />
            Export
          </Button>
          
          <div className="border-t border-border pt-2 mt-2">
            <Button
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-muted/50 px-4 py-3 rounded-md transition-educational"
            >
              <Icon name="HelpCircle" size={16} className="mr-3" />
              Help & Documentation
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;