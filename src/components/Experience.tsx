"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    company: "YouGotAGift",
    role: "Python Django Development Intern",
    period: "Apr 2025 — Aug 2026",
    location: "Remote (UAE)",
    type: "internship",
    color: "cyan",
    description:
      "Completed a Django development internship focused on back-end integration and RESTful API design. Contributed to social media-related projects with an emphasis on user interaction and scalability.",
    tech: ["Python", "Django", "React", "REST API", "MySQL"],
  },
  {
    company: "Luminar Technolab",
    role: "Full Stack Development Intern",
    period: "Apr 2024 — Oct 2024",
    location: "Kozhikode, Kerala",
    type: "internship",
    color: "violet",
    description:
      "Completed an intensive full stack development training program, building real-world projects with Python, Django, JavaScript, and React. Developed proficiency in REST API design and MySQL.",
    tech: ["Python", "Django", "JavaScript", "React", "MySQL", "REST API"],
  },
  {
    company: "Kwicklab Infotech",
    role: "Android Development Intern",
    period: "May 2023 — Jun 2023",
    location: "Kerala",
    type: "internship",
    color: "pink",
    description:
      "Developed Android applications using Java and Kotlin, integrating Firebase for real-time database and authentication. Gained hands-on experience with the Android SDK and mobile app lifecycle.",
    tech: ["Android", "Java", "Kotlin", "Firebase", "Android SDK"],
  },
  {
    company: "Nyeste",
    role: "React Development Intern",
    period: "Apr 2023 — May 2023",
    location: "Remote",
    type: "internship",
    color: "cyan",
    description:
      "Built and enhanced UI components using React. Collaborated with the team to deliver responsive web interfaces and improved frontend performance.",
    tech: ["React", "JavaScript", "HTML5", "CSS3"],
  },
  {
    company: "Nyeste",
    role: "Data & AI Intern",
    period: "Apr 2022 — May 2022",
    location: "Remote",
    type: "internship",
    color: "violet",
    description:
      "Gained practical experience in data analysis and machine learning concepts. Worked on data preprocessing, model building, and applying AI techniques for real-world datasets.",
    tech: ["Python", "Machine Learning", "Data Analysis", "Pandas", "NumPy"],
  },
];

const education = {
  degree: "B.Tech in Computer Science & Engineering",
  institution: "APJ Abdul Kalam Technological University",
  period: "2020 — 2024",
  cgpa: "6.0",
};

const colorMap: Record<string, { dot: string; badge: string; label: string }> = {
  cyan: {
    dot: "bg-cyan-500",
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    label: "text-cyan-400",
  },
  violet: {
    dot: "bg-violet-500",
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/20",
    label: "text-violet-400",
  },
  pink: {
    dot: "bg-pink-500",
    badge: "bg-pink-500/10 text-pink-300 border-pink-500/20",
    label: "text-pink-400",
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#060c1a] to-[#030712] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="section-number mb-3">04 — experience</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work History
          </h2>
          <p className="text-slate-500 max-w-md mx-auto">
            Internships where I&apos;ve built real products and grown as a developer
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full mx-auto mt-4" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline — takes 2/3 width */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Vertical timeline line */}
              <div className="absolute left-4 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-500/40 via-violet-500/30 to-transparent" />

              <div className="space-y-6">
                {experiences.map((exp, i) => (
                  <AnimatedSection key={`${exp.company}-${exp.role}`} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="relative pl-12"
                    >
                      {/* Timeline dot */}
                      <div className={`absolute left-2.5 top-5 w-3 h-3 rounded-full -translate-x-1/2 ${colorMap[exp.color].dot} ring-4 ring-[#030712]`} />

                      <div className="glass-card rounded-2xl p-5 hover:border-slate-600/50 transition-all duration-300">
                        {/* Header row */}
                        <div className="mb-3">
                          <h3 className="text-white font-semibold text-base leading-tight">{exp.role}</h3>
                          <p className={`${colorMap[exp.color].label} font-medium text-sm mt-0.5`}>
                            {exp.company}
                          </p>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-slate-400 text-xs font-mono">{exp.period}</span>
                            <span className="text-slate-700 text-xs">·</span>
                            <span className="text-slate-600 text-xs">{exp.location}</span>
                          </div>
                        </div>

                        <p className="text-slate-400 text-sm leading-relaxed mb-3">
                          {exp.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className={`text-xs px-2.5 py-1 rounded-full border font-medium ${colorMap[exp.color].badge}`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar — Education + Stats */}
          <div className="space-y-5">
            {/* Education card */}
            <AnimatedSection delay={0.15} direction="right">
              <div className="glass-card rounded-2xl p-6 border-violet-500/20">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 text-violet-400 flex items-center justify-center">
                    <GraduationCap size={20} />
                  </div>
                  <h3 className="text-white font-semibold">Education</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-white font-medium text-sm leading-snug">{education.degree}</p>
                  <p className="text-violet-400 text-sm font-medium">{education.institution}</p>
                  <div className="pt-2">
                    <span className="text-slate-500 text-sm font-mono">{education.period}</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Quick stats */}
            <AnimatedSection delay={0.25} direction="right">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
                    <Briefcase size={20} />
                  </div>
                  <h3 className="text-white font-semibold">At a Glance</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "5", label: "Internships" },
                    { value: "1+", label: "Years Exp" },
                    { value: "2", label: "Projects" },
                    { value: "92%", label: "ML Accuracy" },
                  ].map(({ value, label }) => (
                    <div key={label} className="bg-slate-800/50 rounded-xl p-3 text-center">
                      <div className="text-xl font-bold gradient-text">{value}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
