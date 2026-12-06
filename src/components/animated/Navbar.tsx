"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { X, Menu, Sun, Moon } from "lucide-react";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("theme-change", callback);
  };
}

function getThemeSnapshot() {
  return localStorage.getItem("theme") === "dark";
}

function getServerThemeSnapshot() {
  return false;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const next = !isDark;
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
    window.dispatchEvent(new Event("theme-change"));
  };

  const navLinks = [
    { name: "Blog", href: "#blog" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Technology", href: "#services" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "#blog") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsOpen(false);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      gsap.to(mobileMenuRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    } else {
      gsap.to(mobileMenuRef.current, {
        autoAlpha: 0,
        y: -10,
        duration: 0.2,
        ease: "power2.in"
      });
    }
  }, [isOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-md py-4 shadow-sm dark:shadow-zinc-900/50"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2 transition-colors duration-300">
             <div className="w-8 h-8 rounded-full bg-zinc-900 dark:bg-[#F0C414] flex items-center justify-center transition-colors duration-300">
                <span className="text-white dark:text-zinc-950 text-xs font-bold">M</span>
             </div>
             Muthu Selvam
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white font-medium text-sm transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="hidden md:flex items-center gap-4">
             <button
               type="button"
               onClick={toggleTheme}
               aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
               aria-pressed={isDark}
               className={`relative w-14 h-7 rounded-full p-1 cursor-pointer transition-colors duration-300 flex items-center border ${
                 isDark
                   ? "bg-zinc-900 border-zinc-700"
                   : "bg-zinc-200 border-zinc-300/70"
               }`}
             >
               <Sun size={12} className={`absolute left-2 transition-opacity duration-300 ${isDark ? "opacity-40 text-zinc-400" : "opacity-0"}`} />
               <Moon size={12} className={`absolute right-2 transition-opacity duration-300 ${isDark ? "opacity-0" : "opacity-40 text-zinc-500"}`} />
               <div
                 className={`w-5 h-5 rounded-full shadow-sm flex items-center justify-center transition-all duration-300 ${
                   isDark
                     ? "translate-x-7 bg-[#F0C414] text-zinc-950"
                     : "translate-x-0 bg-white text-amber-500"
                 }`}
               >
                 {isDark ? <Moon size={12} /> : <Sun size={12} />}
               </div>
             </button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-3 z-[60]">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-pressed={isDark}
              className={`relative w-12 h-6 rounded-full p-0.5 cursor-pointer transition-colors duration-300 flex items-center border ${
                isDark
                  ? "bg-zinc-900 border-zinc-700"
                  : "bg-zinc-200 border-zinc-300/70"
              }`}
            >
              <div
                className={`w-4.5 h-4.5 rounded-full shadow-sm flex items-center justify-center transition-all duration-300 ${
                  isDark
                    ? "translate-x-6 bg-[#F0C414] text-zinc-950"
                    : "translate-x-0 bg-white text-amber-500"
                }`}
              >
                {isDark ? <Moon size={10} /> : <Sun size={10} />}
              </div>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-900 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        ref={mobileMenuRef}
        className="fixed inset-0 bg-white dark:bg-[#09090b] z-40 flex flex-col items-center justify-center invisible opacity-0 transition-colors duration-300"
      >
        <div className="flex flex-col items-center gap-6 text-2xl font-semibold">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-zinc-800 dark:text-zinc-100 hover:text-orange-500 dark:hover:text-[#F0C414] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
