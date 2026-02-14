"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const words = ["Web Developer", "Next.js Expert", "UI/UX Minded", "Full-Stack"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950" />;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      
      {/* 1. Animated Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-emerald-500/10 dark:bg-emerald-600/5 blur-[120px]" />
      </div>

      {/* 2. Main Content */}
      <div className="max-w-4xl w-full text-center space-y-8"> {/* Reduced space-y-10 to 8 */}
        
        {/* Availability Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/50 dark:bg-zinc-800/50 border border-zinc-300/50 dark:border-zinc-700/50 text-xs font-medium text-zinc-600 dark:text-zinc-400"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Available for new opportunities
        </motion.div>

        {/* Headline */}
        <div className="space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]" 
          > {/* Reduced text sizes from 5xl/8xl to 4xl/7xl */}
            Turning Ideas  <span className="text-blue-600">into</span> <br /> 
            <div className="h-[1.1em] relative flex justify-center overflow-hidden">
               <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    className="absolute"
                  >
                    Web Products.<span className="text-blue-600">.</span>
                  </motion.span>
               </AnimatePresence>
            </div>
          </motion.h1>
        </div>

        {/* Sub-headline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto text-base md:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium"
        > {/* Reduced text size and max-width for a tighter look */}
          I'm <span className="text-zinc-900 dark:text-zinc-100 font-bold">Gemechis Sinishaw</span>. 
         I build fast, accessible, and scalable web applications focusing on clean code and seamless user experiences.
        </motion.p>

        {/* Actions - Now Horizontal and Compact */}
     <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-row items-center justify-center gap-3 md:gap-4" 
        > 
          <button className="group relative px-5 py-2.5 md:px-8 md:py-4 bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 text-sm md:text-base font-bold rounded-xl md:rounded-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-zinc-900/10 dark:shadow-none">
            {/* Kept small sizes, added md:px-8, md:py-4, and md:text-base */}
            <span>Start Exploring</span>
            <ArrowRight size={16} className="md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex items-center gap-2">
            <button className="p-2.5 md:p-4 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 rounded-xl md:rounded-2xl hover:text-blue-600 transition-all shadow-sm">
              {/* Kept small padding, added md:p-4 and md:rounded-2xl */}
              <Github className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" />
            </button>
          </div>
        </motion.div>
      </div>

    </section>
  );
}