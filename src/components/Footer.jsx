import React from 'react';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';

const RefinedUltraFooter = () => {
  return (
    <footer className="relative w-full bg-slate-50 dark:bg-[#050505] py-12 font-sans transition-colors duration-500">
      
      {/* Dynamic Glow - More vibrant so it actually helps visibility */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-[90%] 
          bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-emerald-500/20 
          blur-[100px] hidden dark:block opacity-50" />
      </div>

      <div className="container relative mx-auto px-4">
        {/* Floating Capsule with stronger borders */}
        <div className="mx-auto max-w-5xl rounded-full border border-black/10 dark:border-white/10 
          bg-white/80 dark:bg-white/[0.03] p-1.5 backdrop-blur-3xl shadow-lg dark:shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          
          <div className="flex flex-col items-center justify-between gap-4 rounded-full border border-black/5 dark:border-white/5 px-8 py-4 md:flex-row">
            
            {/* Left: Status Indicator - Clearer visibility */}
            <div className="group flex items-center gap-3">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </div>
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase cursor-default
                text-slate-600 dark:text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                Available for Projects
              </span>
            </div>

            {/* Middle: Navigation - Bold and Legible */}
            <nav className="flex items-center gap-8">
              {['Works', 'About', 'Stack', 'Lab'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative text-[11px] font-bold uppercase tracking-[0.15em] transition-all group
                    text-slate-500 hover:text-black
                    dark:text-slate-400 dark:hover:text-white"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-cyan-500 dark:bg-white transition-all group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Right: Socials - Defined containers */}
            <div className="flex items-center gap-4">
              <div className="h-4 w-[1px] bg-slate-200 dark:bg-white/10 hidden md:block" />
              <div className="flex items-center gap-3">
                {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 
                      bg-white dark:bg-white/5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:hover:bg-white/10"
                  >
                    <Icon size={15} className="text-slate-600 dark:text-slate-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
                    <ArrowUpRight size={10} className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 text-cyan-500 transition-all" />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Metadata is added- Legible contrast */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 px-10 md:flex-row opacity-60">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Handcrafted by <span className="text-black dark:text-white">Gemechis Sinishaw</span> © 2026
          </p>
          <div className="flex gap-8 text-[10px] font-medium uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            <span className="hover:text-cyan-500 transition-colors cursor-pointer">Local Time: 12:42 PM</span>
            <span className="hover:text-cyan-500 transition-colors cursor-pointer">Built with Next.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default RefinedUltraFooter;