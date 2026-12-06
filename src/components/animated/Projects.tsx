"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  number: string;
  featured?: boolean;
  title: string;
  domain: string;
  image: string;
  desc: string;
  liveUrl?: string;
  githubUrl?: string;
}

const projects: ProjectItem[] = [
  {
    number: "01",
    featured: true,
    title: "Aegis (SkySense AI) — Weather Forecasting & Disaster Management Platform",
    domain: "aegis-tau-blue.vercel.app",
    image: "/aegis_dashboard.jpg",
    desc: "Real-time hyper-local weather telemetry, 13-hazard alert engine, emergency go-bag preparation tracker, community responder coordination, and AI disaster assistant.",
    liveUrl: "https://aegis-tau-blue.vercel.app",
    githubUrl: "https://github.com/muthuselvam-1125/Aegis",
  },
  {
    number: "02",
    title: "Pharmacy Billing & Accounting",
    domain: "pharmacy-billing-pro.com",
    image: "/dashboard_mockup.png",
    desc: "End-to-end pharmaceutical management system with automated billing, real-time medicine inventory and expiry tracking, and GST compliance reporting.",
  },
  {
    number: "03",
    title: "FastEat Food Delivery App",
    domain: "fasteat-delivery.com",
    image: "/food_delivery.png",
    desc: "High-performance food delivery mobile web application featuring live delivery tracking, restaurant discovery, and seamless cart checkout.",
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".project-row");
      rows.forEach((row) => {
        gsap.from(row, {
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative w-full bg-[#f7f6f2] dark:bg-[#09090b] py-24 md:py-32 px-6 sm:px-8 md:px-12 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[70vw] max-w-[700px] h-[350px] bg-[#f4c400]/15 dark:bg-[#F0C414]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#17171A] border border-zinc-800 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F0C414]" />
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#F0C414]">
              Featured Projects
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight transition-colors duration-300">
            Selected Work &amp; Case Studies
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-base md:text-lg mt-3 leading-relaxed transition-colors duration-300">
            Production-focused applications built end-to-end across frontend, backend, database architecture, and AI integrations.
          </p>
        </div>

        {/* Alternating Split Showcase Rows */}
        <div className="space-y-20 md:space-y-28">
          {projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const liveUrl = project.liveUrl;
            const githubUrl = project.githubUrl;

            const screenshot = (
              <Image
                src={project.image}
                alt={project.title}
                width={960}
                height={600}
                className="w-full h-full object-cover object-left-top group-hover:scale-[1.03] transition-transform duration-700"
              />
            );

            return (
              <div
                key={project.number}
                className="project-row grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center"
              >
                {/* Browser Frame Visual (Always on top on mobile) */}
                <div className={isReversed ? "lg:order-2" : "lg:order-1"}>
                  <div className="group rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xl shadow-zinc-900/5 dark:shadow-black/40 transition-all duration-300 hover:shadow-2xl hover:border-zinc-300 dark:hover:border-zinc-700">
                    {/* Browser Chrome */}
                    <div className="h-9 bg-zinc-100 dark:bg-zinc-950/90 flex items-center px-4 gap-2 border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      </div>
                      <div className="mx-auto px-3 py-0.5 rounded-md bg-white/80 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate max-w-[240px]">
                        {project.domain}
                      </div>
                    </div>

                    {/* Screenshot */}
                    {liveUrl ? (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative aspect-[16/10] overflow-hidden bg-zinc-950"
                        aria-label={`Open ${project.title} live demo`}
                      >
                        {screenshot}
                      </a>
                    ) : (
                      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                        {screenshot}
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Details */}
                <div
                  className={`flex flex-col gap-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {project.featured && (
                    <div className="flex items-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 dark:bg-[#F0C414]/15 text-amber-800 dark:text-[#F0C414] border border-amber-300/60 dark:border-[#F0C414]/30">
                        Featured Project
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight leading-snug transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-zinc-300 text-base md:text-[17px] leading-relaxed transition-colors duration-300">
                    {project.desc}
                  </p>

                  {/* Action Buttons (Only when links exist) */}
                  {(liveUrl || githubUrl) && (
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-[#F0C414] text-white dark:text-zinc-950 text-sm font-bold hover:bg-zinc-800 dark:hover:bg-amber-300 transition-colors shadow-sm"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                      {githubUrl && (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-sm font-semibold border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                          <FaGithub size={16} />
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
