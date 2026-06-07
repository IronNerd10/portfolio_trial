'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';

interface PhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PhotoModal({ isOpen, onClose }: PhotoModalProps) {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Background Dimmer */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-3xl"
        onClick={onClose}
      />
      
      {/* Modal Box */}
      <div className="relative max-w-lg w-full bg-[#1c1c1e] rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] z-10 border border-white/10">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all border border-white/10"
          aria-label="Close"
        >
          <X size={24} />
        </button>
        
        {/* Simple img tag for maximum reliability */}
        <div className="w-full aspect-[3/4] bg-neutral-900 overflow-hidden">
          <img
            src="/profile.jpg"
            alt="Sharif Md. Arefin"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="p-8 text-center bg-[#1c1c1e]">
          <h2 className="font-gonzaga text-3xl font-black text-white tracking-tight">
            Sharif Md. Arefin
          </h2>
        </div>
      </div>
    </div>
  );
}
