"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Monitor, PenTool, Database, Layout } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const servicesData = [
    {
      title: "Frontend\nWeb Developer",
      Icon: Monitor,
      description: "I build modern and responsive user interfaces that provide seamless user experiences.",
    },
    {
      title: "UI/UX\nDesigner",
      Icon: PenTool,
      description: "I create intuitive, visually appealing designs with a focus on user-centered principles.",
    },
    {
      title: "Backend\nArchitecture",
      Icon: Database,
      description: "Designing robust server-side systems and efficient database structures.",
    },
    {
      title: "Responsive\nLayouts",
      Icon: Layout,
      description: "Ensuring applications look perfect across all devices and screen sizes.",
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animations
      gsap.from(textRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });

      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          y: 60,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-20 px-6 md:px-12"
      id="services"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-8">
        
        {/* Left Column: Heading */}
        <div ref={textRef} className="w-full md:w-1/3 flex flex-col gap-4">
          <p className="text-orange-400 font-medium text-sm">Services</p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 leading-tight pr-8">
            Best solution to boost your project and business
          </h2>
          <p className="text-zinc-500 text-sm leading-relaxed mt-2">
            Do you have problems with your web app or business? I will help you solve your business problems by providing web and mobile app solutions.
          </p>
        </div>

        {/* Right Column: Cards */}
        <div ref={cardsRef} className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service, idx) => (
            <div
              key={idx}
              className="bg-white border border-zinc-200 rounded-3xl p-8 hover:shadow-lg hover:border-transparent transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 bg-zinc-100 rounded-2xl flex items-center justify-center text-zinc-700 mb-8">
                <service.Icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-4 whitespace-pre-line leading-tight">
                {service.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed mt-auto">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
