'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface PhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PhotoModal({ isOpen, onClose }: PhotoModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-2xl"
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative max-w-lg w-full glass-card rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.7)] flex flex-col z-10 border border-white/10"
          >
            <div className="absolute top-6 right-6 z-20">
              <button
                onClick={onClose}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white backdrop-blur-md border border-white/20"
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="relative w-full aspect-[3/4] bg-neutral-900 flex items-center justify-center overflow-hidden">
              <Image
                src="/sharif.jpg"
                alt="Sharif Md. Arefin"
                width={900}
                height={1200}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            
            <div className="p-8 text-center bg-[#1c1c1e]">
              <h2 className="font-gonzaga text-3xl font-black text-white tracking-tight">
                Sharif Md. Arefin
              </h2>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
