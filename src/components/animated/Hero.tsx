"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Animations
      gsap.from([textLeftRef.current, textRightRef.current], {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      });

      gsap.from(".social-icon", {
        x: -20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.7)",
        delay: 0.6
      });

      gsap.from(imageRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.4
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative flex flex-col items-center overflow-hidden bg-white dark:bg-[#09090b] pt-28 md:pt-32 pb-12 md:pb-16 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 w-full relative z-10">
        
        {/* Top 3-Column Section */}
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr_1fr] gap-8 lg:gap-10 items-start relative z-20">
          
          {/* Left: Name and Socials */}
          <div ref={textLeftRef} className="min-w-0 w-full flex flex-col gap-8 md:mt-12">
            <div className="w-full">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#17171A] border border-zinc-800 w-fit mb-5">
                <span className="w-2 h-2 rounded-full bg-[#F0C414]"></span>
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#F0C414]">
                  FULL STACK DEVELOPER
                </span>
              </div>

              <h1 className="font-sans font-black uppercase tracking-tight leading-[0.95] select-none">
                <span className="block text-4xl sm:text-5xl md:text-[2.6rem] lg:text-[3.35rem] xl:text-6xl text-zinc-900 dark:text-white mb-1 transition-colors duration-300">
                  HELLO, I&apos;M
                </span>
                <span
                  className="block text-4xl sm:text-5xl md:text-[2.6rem] lg:text-[3.35rem] xl:text-6xl text-transparent"
                  style={{
                    WebkitTextFillColor: "transparent",
                    WebkitTextStroke: "2px #F0C414",
                  }}
                >
                  MUTHU
                </span>
                <span
                  className="block text-4xl sm:text-5xl md:text-[2.6rem] lg:text-[3.35rem] xl:text-6xl text-transparent"
                  style={{
                    WebkitTextFillColor: "transparent",
                    WebkitTextStroke: "2px #F0C414",
                  }}
                >
                  SELVAM
                </span>
              </h1>
            </div>
            
            <div className="flex md:flex-col gap-4 mt-4">
              {[
                { Icon: FaLinkedin, href: "https://www.linkedin.com/in/muthu-selvam-m-575219390/?skipRedirect=true" },
                { Icon: FaGithub, href: "https://github.com/muthuselvam-1125" },
                { Icon: FaWhatsapp, href: "https://wa.me/917695973074" }, 
                { Icon: FaInstagram, href: "#" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-[#F0C414] hover:text-white dark:hover:text-zinc-950 hover:border-zinc-900 dark:hover:border-[#F0C414] transition-all duration-300"
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Center: Profile Image */}
          <div ref={imageRef} className="relative flex justify-center items-center order-first md:order-none z-10">
            <div className="relative w-full max-w-[350px] aspect-[4/5] rounded-[2rem] overflow-hidden bg-zinc-100">
              {/* User Profile Photo */}
              <Image
                alt="Muthu Selvam"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                src="/profile.jpg" 
                width={400}
                height={500}
                quality={100}
                priority
              />
            </div>
          </div>

          {/* Right: Bio */}
          <div ref={textRightRef} className="min-w-0 flex flex-col justify-center gap-6 md:mt-24 md:ml-auto w-full max-w-[360px] text-left">
            <p className="text-slate-700 dark:text-zinc-300 text-base md:text-[17px] leading-relaxed font-medium transition-colors duration-300">
              I build modern, scalable, and{" "}
              <span className="whitespace-nowrap">high-performance</span> web
              applications—crafting responsive frontends and reliable backends
              with clean architecture.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
