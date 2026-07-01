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
  const boxRef = useRef<HTMLDivElement>(null);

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

      gsap.from(boxRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.8
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center overflow-hidden bg-white pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Top 3-Column Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start relative z-20">
          
          {/* Left: Name and Socials */}
          <div ref={textLeftRef} className="flex flex-col gap-8 md:mt-20">
            <div>
              <p className="text-zinc-500 font-medium text-lg mb-2">Hi, I am</p>
              <h1 className="text-5xl md:text-6xl font-black text-zinc-900 tracking-tight">
                Muthu<br/>Selvam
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
                  className="social-icon w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300"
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

          {/* Right: Role and Buttons */}
          <div ref={textRightRef} className="flex flex-col gap-6 md:mt-20 md:items-end text-left md:text-right">
            <h2 className="text-2xl font-bold text-zinc-900 max-w-[250px]">
              Full Stack Developer based in India.
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-[280px]">
              I design and develop modern, scalable, and high-performance websites from frontend to backend with precision and enterprise-grade reliability.
            </p>
            
            <div className="flex gap-4 mt-2">
              <a href="#contact" className="px-6 py-3 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition-colors">
                Hire Me
              </a>
              <a href="#" className="px-6 py-3 border border-zinc-200 text-zinc-700 rounded-full font-medium hover:bg-zinc-50 transition-colors flex items-center gap-2">
                Download CV
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Box: Why hire me */}
        <div ref={boxRef} className="mt-20 md:-mt-10 relative z-30 w-full max-w-5xl mx-auto bg-[#31333E] rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center gap-12 shadow-2xl">
          <div className="w-full md:w-1/2 flex justify-center">
            {/* Placeholder for illustration */}
            <div className="w-full max-w-[300px] aspect-square bg-white rounded-full flex items-center justify-center p-8 relative">
              <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-20"></div>
              {/* Using a simple placeholder text for illustration since we don't have the exact vector */}
              <p className="text-zinc-800 text-xl font-bold text-center z-10">Illustration Here</p>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex flex-col gap-4">
            <p className="text-orange-400 font-medium text-sm">About</p>
            <h3 className="text-3xl font-bold leading-tight">
              Why hire me for your next project?
            </h3>
            <div className="text-zinc-300 text-sm leading-relaxed space-y-4 mt-4">
              <p>
                I work with a solid background in Web and Mobile Apps development as a software engineer in India.
                I help clients to solve their business problems on the web/mobile app.
              </p>
              <p>
                I have a principle that "clean code is maintainable code". I believe clean code helps a good deal of complexity and thoroughness. I feel very subject to complex and hard to solve problems.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
