"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "my project AI",
    category: "SaaS Platform",
    description: "Enterprise-grade AI workflow automation with real-time analytics dashboard.",
    tech: ["Next.js 15", "OpenAI", "Prisma"],
    link: "#",
    github: "#",
    size: "lg", // Larger card
    color: "from-blue-600/20",
  },
  {
    title: "Vault Crypto",
    category: "Web3",
    description: "Secure digital asset management with biometric encryption simulation.",
    tech: ["TypeScript", "Tailwind", "Framer"],
    link: "#",
    github: "#",
    size: "sm",
    color: "from-emerald-600/20",
  },
  {
    title: "Aura Design",
    category: "Portfolio",
    description: "Award-winning minimalist aesthetic for luxury digital agencies.",
    tech: ["React", "Three.js", "GSAP"],
    link: "#",
    github: "#",
    size: "sm",
    color: "from-purple-600/20",
  },
];

export default function Projects() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100">
              Selected <span className="text-blue-600 italic font-serif font-light">Works</span>
            </h2>
            <p className="text-zinc-500 max-w-md font-medium">
              A collection of high-impact digital products built with precision and modern engineering.
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} className="hidden md:block">
            <div className="px-6 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 text-sm font-bold flex items-center gap-2 cursor-pointer">
              View All Archive <ArrowUpRight size={16} />
            </div>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${
                project.size === "lg" ? "md:col-span-2" : "md:col-span-1"
              } group relative rounded-[2.5rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden h-[400px] md:h-[500px] flex flex-col justify-end p-8 md:p-12`}
            >
              {/* Image / Background Mockup Area */}
              <div className={`absolute top-0 right-0 w-full h-full bg-gradient-to-br ${project.color} opacity-50 group-hover:scale-110 transition-transform duration-700 ease-out`} />
              
              {/* Project Content */}
              <div className="relative z-10 space-y-4">
                <div className="flex gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-white/50 dark:bg-black/50 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-tighter text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em]">
                    {project.category}
                  </p>
                  <h3 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-sm font-medium leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-4 pt-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <a href={project.link} className="p-4 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                  <a href={project.github} className="p-4 rounded-full bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 shadow-xl hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors">
                    <Github size={20} />
                  </a>
                </div>
              </div>

              {/* Decorative Corner Icon for "LG" size */}
              {project.size === "lg" && (
                <div className="absolute top-12 right-12 hidden md:block">
                   <div className="w-24 h-24 rounded-full border-2 border-dashed border-zinc-300 dark:border-zinc-700 animate-[spin_10s_linear_infinite] flex items-center justify-center">
                      <ArrowUpRight size={32} className="text-zinc-300 dark:text-zinc-700" />
                   </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}