"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const skillGroups = [
  {
    category: "Frontend",
    color: "cyan",
    skills: ["React", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    color: "violet",
    skills: ["Python", "Django", "REST API Design", "Full Stack Development"],
  },
  {
    category: "Database & Mobile",
    color: "pink",
    skills: ["MySQL", "Android (Java/Kotlin)", "Firebase"],
  },
  {
    category: "Tools & Methodologies",
    color: "cyan",
    skills: ["Git", "Agile", "Version Control", "Machine Learning"],
  },
  {
    category: "Vibe Coding",
    color: "pink",
    skills: ["Claude Code", "Cursor", "GitHub Copilot", "ChatGPT", "Prompt Engineering", "AI-Assisted Development"],
  },
];

const colorMap: Record<string, string> = {
  cyan: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]",
  violet:
    "bg-violet-500/10 text-violet-300 border-violet-500/25 hover:bg-violet-500/20 hover:border-violet-400/50 hover:shadow-[0_0_15px_rgba(124,58,237,0.3)]",
  pink: "bg-pink-500/10 text-pink-300 border-pink-500/25 hover:bg-pink-500/20 hover:border-pink-400/50 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]",
};

const headingColorMap: Record<string, string> = {
  cyan: "text-cyan-400",
  violet: "text-violet-400",
  pink: "text-pink-400",
};

const dotColorMap: Record<string, string> = {
  cyan: "bg-cyan-500",
  violet: "bg-violet-500",
  pink: "bg-pink-500",
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none opacity-5"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,1) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="section-number mb-3">02 — skills</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tech Stack
          </h2>
          <p className="text-slate-500 max-w-md mx-auto">
            The technologies I&apos;ve worked with across internships and projects
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full mx-auto mt-4" />
        </AnimatedSection>

        {/* Skill groups */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => (
            <AnimatedSection key={group.category} delay={gi * 0.1}>
              <div className="glass-card rounded-2xl p-6 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-2.5 h-2.5 rounded-full ${dotColorMap[group.color]}`} />
                  <h3 className={`text-sm font-semibold tracking-wider uppercase font-mono ${headingColorMap[group.color]}`}>
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.08 }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium border cursor-default transition-all duration-200 ${colorMap[group.color]}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-14 text-center">
          <p className="text-slate-600 text-sm font-mono">
            + always exploring new technologies
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
