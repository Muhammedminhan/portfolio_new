"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Code2, Cpu, GraduationCap, Briefcase } from "lucide-react";
import Image from "next/image";

const stats = [
  { value: "1+", label: "Years Experience", icon: Briefcase, color: "cyan" },
  { value: "5", label: "Internships", icon: Code2, color: "violet" },
  { value: "B.Tech", label: "CSE Graduate", icon: GraduationCap, color: "pink" },
  { value: "10+", label: "Technologies", icon: Cpu, color: "cyan" },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#060c1a] to-[#030712] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <p className="section-number mb-3">01 — about</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Who I Am
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full mx-auto" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Photo + Bio */}
          <AnimatedSection delay={0.1}>
            {/* Profile photo */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                {/* Glow ring */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-500 via-violet-600 to-pink-500 opacity-70 blur-sm" />
                <div className="relative w-28 h-28 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-slate-700">
                  <Image
                    src="/minhan.jpg"
                    alt="Muhammed Minhan M"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
            <div className="space-y-5 text-slate-400 text-lg leading-relaxed">
              <p>
                Hey! I&apos;m{" "}
                <span className="text-cyan-400 font-medium">Muhammed Minhan M</span>, a
                highly motivated{" "}
                <span className="text-white font-medium">B.Tech Computer Science</span>{" "}
                graduate from APJ Abdul Kalam Technological University, based in{" "}
                <span className="text-violet-400 font-medium">Madinat Zayed, UAE</span>.
              </p>
              <p>
                I have a strong foundation in{" "}
                <span className="text-cyan-400 font-medium">Python and full stack development</span>,
                with experience across front-end technologies (HTML5, CSS3, JavaScript,
                React, Angular) and back-end development using{" "}
                <span className="text-white font-medium">Python, Django, and MySQL</span>.
              </p>
              <p>
                I&apos;m skilled at building{" "}
                <span className="text-violet-400 font-medium">scalable web applications</span>,
                designing RESTful APIs, and applying Agile methodologies to deliver
                efficient, maintainable software solutions. I&apos;m also experienced in
                Android development and{" "}
                <span className="text-pink-400 font-medium">machine learning & data analysis</span>.
              </p>

              {/* Soft skills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["Communication", "Problem-Solving", "Analytical Thinking", "Adaptability", "Quick Learning", "Team Collaboration"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full text-sm bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-3">
                <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
                  Let&apos;s Connect
                </a>
                <a
                  href="https://linkedin.com/in/muhammed-minhan-m"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-500 hover:text-cyan-400 transition-colors font-mono"
                >
                  linkedin/muhammed-minhan-m →
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={0.15 + i * 0.1} direction="none">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="glass-card rounded-2xl p-6 text-center cyber-border"
                >
                  <div
                    className={`w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center ${
                      stat.color === "cyan"
                        ? "bg-cyan-500/15 text-cyan-400"
                        : stat.color === "violet"
                        ? "bg-violet-500/15 text-violet-400"
                        : "bg-pink-500/15 text-pink-400"
                    }`}
                  >
                    <stat.icon size={22} />
                  </div>
                  <div
                    className={`text-3xl font-bold mb-1 ${
                      stat.color === "cyan"
                        ? "text-cyan-400"
                        : stat.color === "violet"
                        ? "text-violet-400"
                        : "text-pink-400"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-slate-500 text-sm">{stat.label}</div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
