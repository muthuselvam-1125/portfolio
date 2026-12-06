"use client";

import React from "react";
import { Code2, Server, Database, Wrench } from "lucide-react";

interface MasteryCard {
  badge: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ size?: number }>;
  cardClass: string;
  iconBoxClass: string;
  badgeClass: string;
}

const masteryCards: MasteryCard[] = [
  {
    badge: "CLIENT-SIDE",
    title: "Frontend\nDevelopment",
    description:
      "HTML/CSS, JavaScript, TypeScript, Angular, React, Next.js.",
    Icon: Code2,
    cardClass:
      "bg-white dark:bg-[#13131b] border-zinc-200 dark:border-white/10 hover:border-blue-400/50 dark:hover:border-blue-500/40",
    iconBoxClass:
      "bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400",
    badgeClass:
      "border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-500/5",
  },
  {
    badge: "SERVER-SIDE",
    title: "Backend\nSystems",
    description:
      "C, Python (Django, Flask), Java, REST APIs architecture.",
    Icon: Server,
    cardClass:
      "bg-gradient-to-br from-violet-50 via-white to-indigo-50/70 dark:from-[#1d1633] dark:via-[#141122] dark:to-[#111018] border-violet-200 dark:border-violet-500/25 hover:border-violet-400/60 dark:hover:border-violet-400/50",
    iconBoxClass:
      "bg-violet-500/15 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400",
    badgeClass:
      "border-violet-500/30 text-violet-600 dark:text-violet-300 bg-violet-500/10",
  },
  {
    badge: "DATA",
    title: "Database\nArchitecture",
    description: "PostgreSQL, MySQL, PL/SQL, Query Optimization.",
    Icon: Database,
    cardClass:
      "bg-white dark:bg-[#13131b] border-zinc-200 dark:border-white/10 hover:border-emerald-400/50 dark:hover:border-emerald-500/40",
    iconBoxClass:
      "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    badgeClass:
      "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5",
  },
  {
    badge: "INFRASTRUCTURE",
    title: "Dev Tools &\nDeployment",
    description: "Oracle APEX, Git, GitHub, Postman.",
    Icon: Wrench,
    cardClass:
      "bg-white dark:bg-[#13131b] border-zinc-200 dark:border-white/10 hover:border-amber-400/50 dark:hover:border-amber-500/40",
    iconBoxClass:
      "bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
    badgeClass:
      "border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/5",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full bg-[#fafafa] dark:bg-[#0b0b12] py-24 md:py-28 px-6 sm:px-8 md:px-12 overflow-hidden transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Header */}
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-zinc-900 dark:text-white transition-colors duration-300">
            Technical Mastery
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base mt-3 max-w-xl mx-auto transition-colors duration-300">
            Tools and technologies I use to build robust solutions
          </p>
        </div>

        {/* 4-Card Technical Mastery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {masteryCards.map((card) => (
            <div
              key={card.badge}
              className={`rounded-3xl border px-8 py-10 min-h-[340px] flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-black/40 ${card.cardClass}`}
            >
              {/* Top Row: Icon & Category Pill */}
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${card.iconBoxClass}`}
                >
                  <card.Icon size={26} />
                </div>
                <span
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] border ${card.badgeClass}`}
                >
                  {card.badge}
                </span>
              </div>

              {/* Title & Technologies */}
              <div className="mt-8">
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white whitespace-pre-line leading-tight mb-4 transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-slate-600 dark:text-zinc-400 text-base leading-relaxed transition-colors duration-300">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
