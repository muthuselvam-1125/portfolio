"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        ".about-image-wrapper",
        { scale: 0.9, opacity: 0, rotationY: -15 },
        {
          scale: 1,
          opacity: 1,
          rotationY: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-section-gap bg-surface border-y border-outline-variant/10 w-full overflow-hidden relative"
      id="about"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-container-max mx-auto px-margin-x relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column (Content) */}
          <div className="space-y-8">
            <div className="about-reveal space-y-4">
              <div className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium tracking-wide uppercase">
                Discover
              </div>
              <h2 className="font-headline-lg text-[2.5rem] leading-tight md:text-headline-lg text-on-surface font-extrabold tracking-tight">
                Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Digital Excellence</span>
              </h2>
            </div>

            <div className="space-y-6 text-on-surface-variant font-body-lg leading-relaxed about-reveal">
              <p>
                I am a dedicated Full Stack Developer with a passion for building
                enterprise-level applications that solve real-world business
                challenges. With expertise in both frontend and backend
                architectures, I create seamless digital experiences from the
                database level to the final pixel.
              </p>
              
              <div className="p-6 rounded-2xl bg-surface-variant/30 border border-outline-variant/20 backdrop-blur-sm">
                <h3 className="text-on-surface font-bold text-xl mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">person</span>
                  More About Myself
                </h3>
                <p className="text-sm md:text-base">
                  Beyond coding, I am deeply curious about how technology intersects with human experience. 
                  I thrive in collaborative environments and am constantly exploring new frameworks, 
                  architectural patterns, and AI integrations to stay ahead of the curve.
                  <br /><br />
                  {/* Placeholder for user-specific details */}
                  <span className="italic text-on-surface-variant/70">
                    (I love tackling complex problems, continuous learning, and contributing to open-source...)
                  </span>
                </p>
              </div>
            </div>
            
            <div className="pt-4 about-reveal grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-outline-variant/10 mt-8">
              <div>
                <div className="text-3xl font-black text-on-surface mb-1">3+</div>
                <div className="text-sm text-on-surface-variant font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-black text-on-surface mb-1">20+</div>
                <div className="text-sm text-on-surface-variant font-medium">Projects Built</div>
              </div>
              <div>
                <div className="text-3xl font-black text-on-surface mb-1">100%</div>
                <div className="text-sm text-on-surface-variant font-medium">Commitment</div>
              </div>
            </div>

            <div className="pt-8 about-reveal">
              <a
                className="inline-flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                href="#contact"
              >
                Let's Work Together
                <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          {/* Right Column (Image) */}
          <div className="relative w-full h-full min-h-[500px] perspective-1000 about-image-wrapper">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-transparent blur-2xl -z-10 translate-x-4 translate-y-4" />
            <div className="relative rounded-[2.5rem] shadow-2xl border border-outline-variant/20 overflow-hidden h-full transform-gpu transition-transform duration-700 hover:rotate-y-0">
              <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent z-10" />
              <Image
                alt="Professional Workspace"
                className="w-full h-full object-cover transform transition-transform duration-1000 hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb0Sa6VKPe0Ns1x5bOOaqV3L3RdwYVX0QLH1a7cRMzUfA-rH8yrJ2DEfjcRCwzp9jOaZRYfp98g5c7BFYVJlRgipDcNPNtNH6ApE_DGnA18MRTIeueyvOO05qCfAMCQfvoQnulS4nlcqjl_ciWB9LM31aVFMLZM5-L71IkeKt2OT3irLgntRTvWMTNpnc5H4RRAkEw2cFrAt9jGmUyUNFWtcsTgnvLuknWLZmuCIN09hb9INL-Il9m-w-UA9CbQrBYh2nwSWEyyg"
                width={800}
                height={1000}
                priority
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 right-8 z-20 bg-surface/80 backdrop-blur-md border border-outline-variant/30 p-4 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-2xl">code</span>
                </div>
                <div>
                  <div className="text-on-surface font-bold text-sm">Full Stack</div>
                  <div className="text-on-surface-variant text-xs font-medium">Developer</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
