"use client";

import React from "react";
import { motion } from "framer-motion";

const technologies = [
  { name: "React", color: "text-blue-400", shadow: "shadow-blue-500/20" },
  { name: "Next.js", color: "text-zinc-900 dark:text-zinc-100", shadow: "shadow-zinc-500/20" },
  { name: "TypeScript", color: "text-blue-600", shadow: "shadow-blue-700/20" },
  { name: "Tailwind", color: "text-cyan-400", shadow: "shadow-cyan-400/20" },
  { name: "Node.js", color: "text-green-500", shadow: "shadow-green-500/20" },
  { name: "Framer", color: "text-purple-500", shadow: "shadow-purple-500/20" },
  { name: "PostgreSQL", color: "text-indigo-400", shadow: "shadow-indigo-400/20" },
  { name: "MongoDB", color: "text-emerald-500", shadow: "shadow-emerald-500/20" },
  { name: "Git", color: "text-orange-600", shadow: "shadow-orange-600/20" },
];

export default function TechStack() {
  const duplicatedTech = [...technologies, ...technologies, ...technologies];

  return (
    <section className="py-16 md:py-24 bg-zinc-50 dark:bg-zinc-950 overflow-hidden perspective-1000">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 mb-10 md:mb-16"
      >
        <div className="flex flex-col items-center text-center">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] border border-blue-500/20 mb-4">
            Stack & Tools
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100">
            Powered by the <span className="text-blue-600">Best.</span>
          </h2>
        </div>
      </motion.div>

      {/* Marquee Container */}
      <div className="relative flex w-full group py-4 md:py-8">
        {/* Portal Shadows (More subtle on mobile) */}
        <div className="absolute inset-y-0 left-0 w-[10%] md:w-[15%] bg-gradient-to-r from-zinc-50 dark:from-zinc-950 to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-[10%] md:w-[15%] bg-gradient-to-l from-zinc-50 dark:from-zinc-950 to-transparent z-20 pointer-events-none" />

        <motion.div
          className="flex whitespace-nowrap gap-4 md:gap-6"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            duration: 25, // Slightly faster for smaller items
            ease: "linear",
            repeat: Infinity,
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {duplicatedTech.map((tech, index) => (
            <motion.div
              key={index}
              whileHover={{ 
                y: -5, 
                scale: 1.02,
                rotateX: 5,
                rotateY: -2
              }}
              className={`
                flex items-center gap-2 md:gap-3 px-5 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl 
                bg-white dark:bg-zinc-900 
                border border-zinc-200 dark:border-zinc-800 
                hover:border-blue-500/50 hover:shadow-xl ${tech.shadow}
                transition-all duration-300 cursor-default group/card
              `}
            >
              {/* Smaller Dot decoration */}
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 group-hover/card:bg-blue-500 transition-colors" />
              
              <span className={`text-sm md:text-lg font-bold ${tech.color} tracking-tight`}>
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mt-8 text-zinc-400 dark:text-zinc-600 text-[10px] md:text-xs font-medium italic"
      >
        (Hover to inspect)
      </motion.p>
    </section>
  );
}