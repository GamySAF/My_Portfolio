"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";

interface NavLink {
  name: string;
  href: string;
}

export default function UltraNavbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState<boolean>(false);
  const { scrollY } = useScroll();
  
  const [hidden, setHidden] = useState<boolean>(false);
  const [isTop, setIsTop] = useState<boolean>(true);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest: number) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) setHidden(true);
    else setHidden(false);
    setIsTop(latest <= 20);
  });

  const navLinks: NavLink[] = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 z-[100] w-full transition-all duration-300 ${
          isTop 
            ? "py-6 bg-transparent" 
            : "py-4 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/50 shadow-sm"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-zinc-900 dark:text-zinc-100">
          {/* Logo */}
          <Link href="/" className="font-black text-2xl tracking-tighter hover:opacity-80 transition-opacity">
            Full Stack<span className="text-blue-600"> Developer.</span>
          </Link>

          {/* Desktop Tools */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center space-x-1 bg-zinc-200/50 dark:bg-zinc-800/50 p-1 rounded-full border border-zinc-300/50 dark:border-zinc-700/50">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className="px-5 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:ring-2 ring-blue-500/50 transition-all"
            >
              {!mounted ? <div className="w-[18px] h-[18px]" /> : resolvedTheme === "dark" ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} className="text-blue-600" />}
            </button>
          </div>

          {/* Mobile UI */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="p-2 text-zinc-600 dark:text-zinc-400"
            >
              {mounted && (resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />)}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-lg"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* REFINED MOBILE MENU (Compact & Sophisticated) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Darken background overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[90] bg-black/20 backdrop-blur-sm md:hidden"
            />
            
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-20 left-6 right-6 z-[95] bg-zinc-50/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-2xl md:hidden"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="block text-xl font-semibold text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 py-2"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}