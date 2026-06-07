'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

interface GenieCardProps {
  children: React.ReactNode;
  index: number;
}

export default function GenieCard({ children, index }: GenieCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Genie effect: scale up and fade in as it enters center, then shrink and fade out as it leaves
  const scale = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [0.75, 1, 1, 0.75]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [100, 0, 0, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [25, 0, -25]);
  
  const springScale = useSpring(scale, { stiffness: 100, damping: 30 });
  const springOpacity = useSpring(opacity, { stiffness: 100, damping: 30 });
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <div 
      ref={containerRef}
      className="h-screen w-full flex items-center justify-center snap-center px-4 relative overflow-hidden"
    >
      <motion.div
        style={{
          scale: springScale,
          opacity: springOpacity,
          y: springY,
          rotateX,
          perspective: 1200
        }}
        className="w-full max-w-[90vw] md:max-w-[40vw] glass-card rounded-[2rem] p-8 md:p-12 flex flex-col justify-center items-center shadow-2xl relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[2rem]" />
        
        <div className="relative z-10 w-full">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
