'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

interface HeaderProps {
  onOpenPhoto: () => void;
}

export default function Header({ onOpenPhoto }: HeaderProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between py-6 px-8 max-w-[780px] mx-auto w-full pointer-events-none">
      <div className="relative group pointer-events-auto">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onOpenPhoto}
          className="font-gonzaga text-[clamp(1.75rem,5vw,2.75rem)] font-extrabold tracking-tight cursor-pointer transition-colors text-foreground relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-10 after:h-[3px] after:bg-accent after:rounded-full after:transition-all hover:after:w-full"
        >
          Sharif Md. Arefin
        </motion.h1>
      </div>
      
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleTheme}
        className="p-2 rounded-full glass-card hover:bg-accent hover:text-white transition-all duration-300 shadow-md flex items-center justify-center pointer-events-auto"
        aria-label="Toggle theme"
      >
        {resolvedTheme === 'light' ? <Moon size={20} className="text-[#c0a050]" /> : <Sun size={20} className="text-[#ffd700]" />}
      </motion.button>
    </header>
  );
}
