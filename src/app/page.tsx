'use client';

import { useState } from "react";
import Header from "@/components/Header";
import GenieCard from "@/components/GenieCard";
import PhotoModal from "@/components/PhotoModal";
import Image from "next/image";

export default function Home() {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen">
      <Header onOpenPhoto={() => setIsPhotoModalOpen(true)} />
      
      {/* Photo Modal rendered at a higher level to avoid stacking issues */}
      <PhotoModal 
        isOpen={isPhotoModalOpen} 
        onClose={() => setIsPhotoModalOpen(false)} 
      />

      {/* Intro Section */}
      <GenieCard index={0}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full text-left font-gwen">
          <div className="flex-1 space-y-4">
            <span className="inline-block font-salina text-[0.95rem] font-bold tracking-wider uppercase text-accent bg-[var(--tag-bg)] border border-[var(--tag-border)] rounded-full px-3 py-1">
              About Me
            </span>
            <p className="text-[clamp(1.05rem,2.5vw,1.18rem)] leading-[1.8] text-[var(--text-secondary)]">
              Hello there, <strong className="text-[var(--text-primary)] font-bold">Assalamu alaikum</strong>. This is 
              <span className="text-accent font-bold"> Sharif</span>, I am currently pursuing 
              bachelor's in computer science at the 
              <span className="text-accent font-bold"> University of Dhaka</span> (<strong>CSEDU</strong>). 
              I'm a running first year undergrad of <strong>CSEDU 31st batch</strong>.
            </p>
          </div>
          <a 
            href="https://eco.du.ac.bd/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-shrink-0 transition-transform hover:scale-110"
            title="University of Dhaka"
          >
            <Image 
              src="/logo-du.png" 
              alt="University of Dhaka" 
              width={100} 
              height={100} 
              className="object-contain"
            />
          </a>
        </div>
      </GenieCard>

      {/* Education Section */}
      <GenieCard index={1}>
        <div className="space-y-6 w-full text-left font-gwen">
          <span className="inline-block font-salina text-[0.95rem] font-bold tracking-wider uppercase text-accent bg-[var(--tag-bg)] border border-[var(--tag-border)] rounded-full px-3 py-1">
            Education
          </span>
          <div className="flex flex-col gap-4">
            {/* HSC */}
            <a 
              href="https://sjs.edu.bd/new/index.php" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-start gap-4 p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] group transition-all hover:-translate-y-1 hover:shadow-md hover:border-accent"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] flex items-center justify-center overflow-hidden">
                <Image src="/logo-sjhss.png" alt="SJHSS" width={48} height={48} className="object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-[var(--text-primary)] mb-1 flex items-center">
                  St. Joseph Higher Secondary School 
                  <span className="ml-1 text-xs opacity-0 -translate-x-1 group-hover:opacity-80 group-hover:translate-x-0 transition-all text-accent">↗</span>
                </h3>
                <p className="text-[0.88rem] text-[var(--text-secondary)] leading-relaxed">Ex Josephite — HSC 2024</p>
                <span className="inline-block mt-2 font-bold text-[0.72rem] tracking-wider text-[var(--badge-color)] bg-[var(--badge-bg)] border border-[var(--badge-border)] rounded-full px-2.5 py-0.5">GPA 5.00</span>
              </div>
            </a>

            {/* SSC */}
            <a 
              href="http://www.annadaghs.edu.bd/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-start gap-4 p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] group transition-all hover:-translate-y-1 hover:shadow-md hover:border-accent"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] flex items-center justify-center overflow-hidden">
                <Image src="/logo-annada.png" alt="Annada" width={48} height={48} className="object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-[var(--text-primary)] mb-1 flex items-center">
                  Annada Govt. High School 
                  <span className="ml-1 text-xs opacity-0 -translate-x-1 group-hover:opacity-80 group-hover:translate-x-0 transition-all text-accent">↗</span>
                </h3>
                <p className="text-[0.88rem] text-[var(--text-secondary)] leading-relaxed">Ex Annadian — SSC 2022</p>
                <div className="flex gap-2 mt-2">
                  <span className="font-bold text-[0.72rem] tracking-wider text-[var(--badge-color)] bg-[var(--badge-bg)] border border-[var(--badge-border)] rounded-full px-2.5 py-0.5">GPA 5.00</span>
                  <span className="font-bold text-[0.72rem] tracking-wider text-accent bg-[var(--tag-bg)] border border-[var(--tag-border)] rounded-full px-2.5 py-0.5">Scholarship</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </GenieCard>

      {/* Hobbies Section */}
      <GenieCard index={2}>
        <div className="space-y-6 w-full text-left font-gwen">
          <span className="inline-block font-salina text-[0.95rem] font-bold tracking-wider uppercase text-accent bg-[var(--tag-bg)] border border-[var(--tag-border)] rounded-full px-3 py-1">
            Hobbies & Interests
          </span>
          <p className="text-[clamp(1rem,2.5vw,1.12rem)] text-[var(--text-secondary)] leading-[1.85] max-w-[640px]">
            I do casual <strong className="text-[var(--text-primary)] font-bold">competitive programming</strong>, <strong className="text-[var(--text-primary)] font-bold">CTF</strong>, randomly do 
            problem solving on <span className="text-accent font-bold">Leetcode</span>, 
            <span className="text-accent font-bold"> CF</span>, 
            <span className="text-accent font-bold"> CSES</span>, 
            <span className="text-accent font-bold"> Hackerrank</span>. I am a passionate 
            <strong className="text-[var(--text-primary)] font-bold"> eFootball</strong> lover and love to push through the ranks on 
            division or ranked matches.
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {[
              { name: "picoCTF", icon: "🏴‍☠️", url: "https://learn.cylabacademy.org/profile" },
              { name: "Leetcode", icon: "💡", url: "https://leetcode.com/u/lowkey_xoder/" },
              { name: "Codeforces", icon: "🔥", url: "https://codeforces.com/profile/SMA_SHanto" },
              { name: "CSES", icon: "📘", url: "https://cses.fi/user/403100" },
              { name: "HackerRank", icon: "💻", url: "https://www.hackerrank.com/profile/iconiclm30" },
            ].map((hobby) => (
              <a 
                key={hobby.name}
                href={hobby.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--tag-text)] text-[0.8rem] font-semibold hover:-translate-y-0.5 hover:bg-[var(--accent-glow)] hover:border-accent transition-all group"
              >
                <span>{hobby.icon}</span>
                <span>{hobby.name}</span>
                <span className="text-[0.7rem] opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0 transition-all">↗</span>
              </a>
            ))}
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--tag-text)] text-[0.8rem] font-semibold cursor-help relative group/ef">
              <span>⚽</span>
              <span>eFootball</span>
              <div className="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 bg-[var(--bg-card)] backdrop-blur-[10px] border border-[var(--border)] rounded-lg px-3 py-1.5 text-[0.72rem] font-bold text-[var(--text-primary)] opacity-0 pointer-events-none group-hover/ef:opacity-100 group-hover/ef:translate-y-[-4px] transition-all shadow-md z-10">
                the_SMASHboy
              </div>
            </div>
          </div>
        </div>
      </GenieCard>

      {/* Footer */}
      <GenieCard index={3}>
        <div className="text-center space-y-4 pt-8 border-t border-[var(--border)] w-full">
          <p className="text-[0.78rem] text-[var(--text-muted)] tracking-wider">
            &copy; 2026 <span className="font-gonzaga font-bold text-[var(--text-primary)]">Sharif Md. Arefin</span> &middot; University of Dhaka
          </p>
          <div className="flex justify-center gap-4 opacity-50 hover:opacity-100 transition-opacity pt-4">
             <Image 
                src="/logo-du.png" 
                alt="University of Dhaka" 
                width={60} 
                height={60} 
                className="object-contain"
              />
          </div>
        </div>
      </GenieCard>

    </main>
  );
}
