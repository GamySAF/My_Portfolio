"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Price Watch",
    category: "Price Tracking Web App",
    description:
      "A web-based platform that allows users to add product links, set target prices, and automatically track price changes.",
    tech: ["React.Js", "Playwright", "Node.js", "Tailwind CSS"],
    link: "https://price-watch-teal.vercel.app/",
    github: "https://github.com/GamySAF/PriceWatch",
    size: "sm",
    darkImage: "Price_watch.png", // 👈 add this
    image:"Price_watch_whitemode.png"
  },
  {
    title: "EthioChinet",
    category: "Freight Logistics Platform",
    description: "Ethiochinet connects freight owners with reliable vehicle drivers through dedicated mobile applications across Ethiopia.",
    tech: ["Next JS", "Typescript", "Tailwind"],
    link: "https://ethiochinet.vercel.app/en",
    github: "#",
    size: "sm",
    color: "from-emerald-600/20",
    darkImage : "/ethiochinet.png",
       image:"ethiochinet_whitemode.png"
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
              Project  <span className="text-blue-600 italic font-serif font-light">Showcase</span>
            </h2>
            <p className="text-zinc-500 max-w-md font-medium">
              A look at what I’ve been building and experimenting with.
            </p>
          </div>
        
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
          // ... inside projects.map ...
<motion.div
  key={i}
  className={`${
    project.size === "lg" ? "md:col-span-2" : "md:col-span-1"
  } group relative rounded-[2.5rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden h-[500px] flex flex-col`}
>
 {/* Dedicated Image Area */}
{/* Dedicated Image Area */}
<div className="relative h-[280px] md:h-[320px] w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0b] flex items-center justify-center p-4 transition-colors duration-500">
  
  {/* Light Mode Image */}
  <img
    src={project.image}
    alt={`${project.title} Light Mode`}
    className="w-full h-full object-contain scale-125 md:scale-110 transition-all duration-700 group-hover:scale-125 block dark:hidden"
  />

  {/* Dark Mode Image */}
  <img
    src={project.darkImage || project.image} // Fallback to light if no dark version provided
    alt={`${project.title} Dark Mode`}
    className="w-full h-full object-contain scale-125 md:scale-110 transition-all duration-700 group-hover:scale-125 hidden dark:block drop-shadow-[0_0_30px_rgba(37,99,235,0.3)]"
  />
  
  {/* Tech Badges */}
  <div className="absolute top-4 right-4 flex flex-wrap justify-end gap-2">
    {project.tech.map((t) => (
      <span key={t} className="px-2 py-1 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded border border-zinc-200 dark:border-zinc-700 text-[9px] font-bold uppercase text-zinc-600 dark:text-zinc-300">
        {t}
      </span>
    ))}
  </div>
</div>

  {/* Content Area */}
  <div className="p-8 flex flex-col justify-between flex-grow bg-white dark:bg-zinc-900">
    <div>
      <p className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em] mb-1">
        {project.category}
      </p>
      <h3 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter">
        {project.title}
      </h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2">
        {project.description}
      </p>
    </div>

    {/* Actions - Always visible or hover */}
    <div className="flex gap-3 mt-4">
      <a href={project.link} className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors">
        View Project <ExternalLink size={14} />
      </a>
      <a href={project.github} className="p-2 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
        <Github size={18} />
      </a>
    </div>
  </div>
</motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}