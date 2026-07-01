"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Star, ShieldCheck, Briefcase, ExternalLink, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Certificates() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  
  const certifications = [
    {
      name: "Oracle APEX",
      issuer: "Oracle",
      icon: ShieldCheck,
      color: "#f97316", // orange-500
      url: "https://www.linkedin.com/posts/muthu-selvam-m-575219390_thrilled-to-share-that-ive-earned-the-oracle-activity-7404170250700832768-hv8H",
      description: "Enterprise low-code development and database management.",
    },
    {
      name: "Google Certification",
      issuer: "Google",
      icon: Star,
      color: "#ef4444", // red-500
      url: "https://www.linkedin.com/posts/muthu-selvam-m-575219390_happy-to-share-that-ive-successfully-completed-activity-7405866279368245248-2PB-",
      description: "Data analytics and core infrastructure credential.",
    },
    {
      name: "Microsoft Certification",
      issuer: "Microsoft",
      icon: Award,
      color: "#3b82f6", // blue-500
      url: "https://www.linkedin.com/posts/muthu-selvam-m-575219390_happy-to-share-that-ive-successfully-completed-activity-7405866607123562496-avtt",
      description: "Cloud fundamentals and systems engineering certification.",
    },
    {
      name: "Internship Certificate",
      issuer: "Professional Experience",
      icon: Briefcase,
      color: "#10b981", // emerald-500
      url: "https://www.linkedin.com/posts/muthu-selvam-m-575219390_internship-learning-careergrowth-activity-7475465464761139200-DxQI?utm_source=share&utm_medium=member_desktop&rcm=ACoAAGAj6OkBw5siJbavt97iQSWtbNQO-ReT6oQ",
      description: "Professional internship focusing on career growth and applied learning.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );

      // Cards stagger animation
      gsap.fromTo(".cert-card", 
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-[#030303] flex items-center py-32 overflow-hidden z-10"
      id="certificates"
    >
      {/* Cinematic Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-emerald-500/10 rounded-full blur-[120px] -z-10 opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-[0.02] mix-blend-overlay pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        
        <div ref={headingRef} className="text-center mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm font-medium mb-6 backdrop-blur-md">
            <Sparkles size={16} className="text-emerald-400" />
            <span className="tracking-wide">Achievements & Qualifications</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-zinc-500 tracking-tighter mb-6 uppercase">
            Certifications
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Recognized credentials and verified expertise from industry-leading organizations, validating professional competence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 perspective-1000">
          {certifications.map((cert, idx) => (
            <div 
              key={idx}
              className="cert-card group relative rounded-[2rem] p-[1px] overflow-hidden"
            >
              {/* Animated Gradient Border */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br"
                style={{ 
                  backgroundImage: `linear-gradient(to bottom right, ${cert.color}60, transparent, ${cert.color}20)` 
                }}
              />
              <div className="absolute inset-0 bg-white/10 transition-opacity duration-500 group-hover:opacity-0" />

              {/* Card Inner Content */}
              <div className="relative h-full bg-[#0a0a0a]/95 backdrop-blur-3xl rounded-[calc(2rem-1px)] p-8 flex flex-col items-start transition-transform duration-500 group-hover:-translate-y-2 border border-white/5 group-hover:border-transparent">
                
                {/* Background Glow */}
                <div 
                  className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[60px] opacity-10 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none"
                  style={{ backgroundColor: cert.color }}
                />

                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-2xl relative overflow-hidden ring-1 ring-white/10 group-hover:ring-white/20 transition-all duration-300 group-hover:scale-110"
                >
                  <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300" style={{ backgroundColor: cert.color }} />
                  <cert.icon size={32} style={{ color: cert.color }} className="relative z-10" />
                </div>

                <div className="flex-grow w-full">
                  <span 
                    className="text-[10px] font-black uppercase tracking-[0.2em] mb-3 block"
                    style={{ color: cert.color }}
                  >
                    {cert.issuer}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all duration-300">
                    {cert.name}
                  </h3>
                  
                  <p className="text-zinc-400 font-medium text-sm leading-relaxed mb-8">
                    {cert.description}
                  </p>
                </div>

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-sm transition-all duration-300 group/btn overflow-hidden relative mt-auto"
                >
                  <div 
                    className="absolute inset-0 opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300"
                    style={{ backgroundColor: cert.color }}
                  />
                  <span className="relative z-10 tracking-widest text-xs uppercase">View Credential</span>
                  <ExternalLink size={16} className="relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
