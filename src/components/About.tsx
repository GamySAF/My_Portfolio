"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Cpu, Globe2, Sparkles, Zap, Trophy } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const width = rect.width;
      const height = rect.height;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      x.set(mouseX / width - 0.5);
      y.set(mouseY / height - 0.5);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative py-24 bg-zinc-50 dark:bg-zinc-950 overflow-hidden perspective-1000">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Narrative Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/20">
              <Sparkles size={12} strokeWidth={3} />
              The Profile
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter leading-[0.85]">
              Gemechis <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 text-blue-600 font-serif italic font-light">Full-Stack</span>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  className="absolute bottom-2 left-0 h-3 bg-blue-500/10 -z-10"
                />
              </span>
            </h2>
            
            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
              I specialize in building **high-integrity** software. From scalable cloud architecture to fluid frontend motion, I ensure every line of code serves a purpose.
            </p>

            <div className="flex flex-wrap gap-2">
              {['Next.js', 'Postgres', 'TypeScript', 'AWS'].map((tag) => (
                <div key={tag} className="px-3 py-1 text-[10px] font-bold rounded-md bg-white dark:bg-zinc-900 text-zinc-400 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                  {tag}
                </div>
              ))}
            </div>
          </motion.div>

          {/* THE GOD-TIER BENTO GRID */}
          <motion.div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="lg:col-span-7 grid grid-cols-2 gap-4 relative"
          >
            {/* Status Card */}
            <motion.div 
              style={{ translateZ: 50 }}
              className="col-span-2 p-6 rounded-[2rem] bg-zinc-900 dark:bg-blue-600 text-white shadow-2xl relative overflow-hidden group"
            >
              <div className="relative z-10 flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <p className="text-[9px] uppercase tracking-[0.3em] font-black text-blue-200">Live Status</p>
                  </div>
                  <h3 className="text-xl font-black tracking-tight">Ready for Innovation</h3>
                </div>
                <Trophy size={24} className="text-blue-300" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.div>

            {/* Metric Cards */}
           {[
  { label: "Exp.", value: "2+", icon: <Cpu size={18} />, color: "from-blue-500/20" },
  { label: "Done", value: "15+", icon: <Code2 size={18} />, color: "from-emerald-500/20" },
  { label: "Speed", value: "100", icon: <Zap size={18} />, color: "from-amber-500/20" },
  { label: "Global", value: "Remote", icon: <Globe2 size={18} />, color: "from-purple-500/20" }
].map((stat, i) => (
  <motion.div 
    key={i}
    style={{ translateZ: 30 }}
    className="relative p-5 rounded-[1.5rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between h-32 overflow-hidden group/card shadow-sm hover:shadow-2xl transition-all duration-500"
  >
    {/* 1. THE SPOTLIGHT EFFECT: A radial gradient that follows the mouse */}
    <div className={`absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_var(--x)_var(--y),_var(--tw-gradient-from)_0%,_transparent_70%)] ${stat.color}`} 
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty("--x", `${x}px`);
        e.currentTarget.style.setProperty("--y", `${y}px`);
      }}
    />

    {/* 2. BACKGROUND GRAIN/NOISE (Subtle Texture) */}
    <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

    {/* Content */}
    <div className="relative z-10">
      <div className="text-zinc-400 group-hover/card:text-zinc-900 dark:group-hover/card:text-white transition-colors duration-300">
        {stat.icon}
      </div>
    </div>
    
    <div className="relative z-10">
      <motion.p 
        initial={{ opacity: 0.8 }}
        whileHover={{ opacity: 1, scale: 1.05 }}
        className="text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter"
      >
        {stat.value}
      </motion.p>
      <p className="text-[10px] font-black text-zinc-400 group-hover/card:text-zinc-500 uppercase tracking-widest mt-1">
        {stat.label}
      </p>
    </div>

    {/* 3. BORDER GLOW: A faint line that appears on hover */}
    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
  </motion.div>
))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}