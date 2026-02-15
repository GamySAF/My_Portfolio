"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Send } from 'lucide-react';

const ContactSection = () => {
  const platforms = [
    {
      name: "Email Me",
      handle: "gammiigamy@gmail.com",
      icon: <Mail className="w-6 h-6 md:w-8 md:h-8 text-pink-600 dark:text-pink-400" />,
      color: "from-pink-500/20 to-purple-500/20 dark:from-pink-600/20 dark:to-purple-600/20",
      accent: "bg-pink-500",
      href: "mailto:gammiigamy@gmail.com"
    },
    {
      name: "Call Me",
      handle: "+251 945721686",
      icon: <Phone className="w-6 h-6 md:w-8 md:h-8 text-blue-600 dark:text-blue-400" />,
      color: "from-blue-500/20 to-indigo-500/20 dark:from-blue-600/20 dark:to-indigo-600/20",
      accent: "bg-blue-500",
      href: "tel:+251945721686"
    },
    {
      name: "GitHub",
      handle: "github.com/Gamy_SAF",
      icon: <Github className="w-6 h-6 md:w-8 md:h-8 text-slate-800 dark:text-slate-300" />,
      color: "from-slate-400/20 to-slate-600/20 dark:from-slate-600/20 dark:to-slate-900/20",
      accent: "bg-slate-950 dark:bg-white",
      href: "https://github.com/Gamy_SAF"
    },
    {
      name: "Telegram",
      handle: "@Gamy_SAF",
      icon: <Send className="w-6 h-6 md:w-8 md:h-8 text-cyan-600 dark:text-cyan-400" />,
      color: "from-cyan-500/20 to-blue-500/20 dark:from-cyan-600/20 dark:to-blue-600/20",
      accent: "bg-cyan-500",
      href: "https://t.me/Gamy_SAF"
    }
  ];

  return (
    <section className="relative min-h-screen bg-[#f8fafc] dark:bg-[#020111] flex flex-col items-center justify-center px-6 py-20 overflow-hidden transition-colors duration-500">
      
      {/* Background Particles/Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-200/40 dark:bg-purple-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200/40 dark:bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-12 md:mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-700 dark:from-white dark:via-blue-200 dark:to-purple-200 italic tracking-tighter"
        >
          Get in Touch
        </motion.h2>
        <p className="text-zinc-600 dark:text-blue-200/60 mt-4 text-base md:text-lg font-medium dark:font-light tracking-wide">
          Let's connect through any of these platforms.
        </p>
      </div>

      {/* Platforms Grid */}
      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 w-full max-w-7xl">
        {platforms.map((item, idx) => (
          <motion.a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative flex flex-col items-center"
          >
            {/* The 3D Floating Pedestal Effect - Sized responsively */}
            <div className="relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center">
              {/* Floating Icon Orb - Sized responsively */}
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 }}
                className={`z-20 w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-gradient-to-br ${item.color} backdrop-blur-md border border-white dark:border-white/20 flex items-center justify-center shadow-2xl shadow-zinc-200 dark:shadow-none group-hover:border-zinc-300 dark:group-hover:border-white/40 transition-all`}
              >
                {item.icon}
                <div className="absolute -inset-1 bg-white dark:bg-white/5 blur-sm rounded-2xl md:rounded-3xl -z-10 opacity-50 dark:opacity-100" />
              </motion.div>

              {/* The "Platform" Base - Sized responsively */}
              <div className="absolute bottom-2 md:bottom-4 w-20 md:w-32 h-8 md:h-12 bg-zinc-900/5 dark:bg-white/5 rounded-[50%] blur-xl opacity-40 dark:opacity-50 group-hover:opacity-70 dark:group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 md:bottom-6 w-16 md:w-24 h-3 md:h-4 bg-gradient-to-r from-transparent via-zinc-400/30 dark:via-white/20 to-transparent skew-x-12" />
            </div>

            <div className="mt-2 md:mt-4 text-center px-2">
              <h3 className="text-[10px] md:text-sm font-black text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors uppercase tracking-[0.1em] md:tracking-[0.2em]">
                {item.name}
              </h3>
              <p className="text-zinc-500 dark:text-white/50 font-mono text-[9px] md:text-xs mt-1 lowercase font-semibold dark:font-normal break-all max-w-[120px] md:max-w-none">
                {item.handle}
              </p>
              
              {/* Animated Underline */}
              <div className="mt-3 md:mt-4 h-[2px] w-full bg-zinc-200 dark:bg-white/10 relative overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 ${item.accent} shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.8)]`}
                />
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Decorative Space Junk */}
      <div className="absolute top-20 right-20 opacity-40 dark:opacity-20 hidden lg:block">
        <div className="w-16 h-1 bg-blue-600/30 dark:bg-blue-500 rounded-full rotate-45 animate-pulse" />
        <div className="w-8 h-8 border-2 border-purple-600/30 dark:border-purple-500 rounded-full mt-4 ml-8 animate-bounce" />
      </div>
    </section>
  );
};

export default ContactSection;