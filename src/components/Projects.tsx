"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Brain, ShieldAlert, CalendarCheck, DollarSign, Bell } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const projects = [
  {
    id: "01",
    title: "Venue Scheduler",
    icon: Brain,
    description:
      "An AI-powered venue scheduling system with predictive event duration, personalized recommendations, and real-time availability dashboards. Built using machine learning and analytics to optimize venue utilization and user experience.",
    tech: ["Python", "Machine Learning", "Data Analytics", "Django", "REST API", "MySQL"],
    gradient: "from-cyan-500/20 to-blue-600/20",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-500/30",
    featured: true,
    highlights: [
      "Predictive event duration using ML models",
      "Personalized venue recommendations engine",
      "Real-time availability dashboards",
    ],
    demo: null,
    github: "https://github.com/Muhammedminhan",
  },
  {
    id: "02",
    title: "Software Vulnerability Detection",
    icon: ShieldAlert,
    description:
      "An ML-based security tool for automatically detecting code vulnerabilities including SQL injection, XSS, and buffer overflow attacks. Achieved 92% detection accuracy while reducing false positives by 30%.",
    tech: ["Python", "Machine Learning", "Security", "SQL Injection Detection", "XSS", "Data Analysis"],
    gradient: "from-violet-500/20 to-purple-600/20",
    accentColor: "text-violet-400",
    borderColor: "border-violet-500/30",
    featured: true,
    highlights: [
      "92% accuracy in vulnerability detection",
      "Detects SQL injection, XSS & buffer overflow",
      "Reduced false positives by 30%",
    ],
    demo: null,
    github: "https://github.com/Muhammedminhan",
  },
  {
    id: "03",
    title: "YouAttendance",
    icon: CalendarCheck,
    description:
      "A React-based attendance management frontend for tracking and managing employee attendance. Provides a clean dashboard interface for viewing attendance records, leave management, and reporting.",
    tech: ["React", "JavaScript", "HTML5", "CSS3", "REST API"],
    gradient: "from-emerald-500/20 to-cyan-600/20",
    accentColor: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    featured: false,
    highlights: [
      "Employee attendance tracking dashboard",
      "Leave management interface",
      "Responsive and clean UI",
    ],
    demo: null,
    github: "https://github.com/Muhammedminhan",
  },
  {
    id: "04",
    title: "YouPayroll",
    icon: DollarSign,
    description:
      "A full-stack payroll management system built with Django and React. Features a complete PayRun workflow (Due → In Progress → Completed → Approved), ZohoPeople integration, AWS S3 storage, background task processing with Celery & Redis, and a GraphQL API.",
    tech: ["Python", "Django", "React", "Celery", "Redis", "GraphQL", "AWS S3", "Docker", "PostgreSQL"],
    gradient: "from-sky-500/20 to-blue-600/20",
    accentColor: "text-sky-400",
    borderColor: "border-sky-500/30",
    featured: false,
    highlights: [
      "End-to-end PayRun approval workflow",
      "ZohoPeople & Google OAuth integration",
      "Async background tasks via Celery + Redis",
    ],
    demo: null,
    github: "https://github.com/Muhammedminhan",
  },
  {
    id: "05",
    title: "NotifyHub",
    icon: Bell,
    description:
      "A centralized notification hub service that manages and dispatches notifications across multiple channels. Handles real-time alerting, notification routing, and delivery tracking for internal platform events.",
    tech: ["Python", "Django", "REST API", "Redis", "Celery", "WebSocket"],
    gradient: "from-orange-500/20 to-pink-600/20",
    accentColor: "text-orange-400",
    borderColor: "border-orange-500/30",
    featured: false,
    highlights: [
      "Multi-channel notification dispatch",
      "Real-time alerting and event routing",
      "Delivery status tracking",
    ],
    demo: null,
    github: "https://github.com/Muhammedminhan",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#060c1a] to-[#030712] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="section-number mb-3">03 — projects</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Selected Work
          </h2>
          <p className="text-slate-500 max-w-md mx-auto">
            Projects that demonstrate my skills in ML, full stack development, and security
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-violet-600 rounded-full mx-auto mt-4" />
        </AnimatedSection>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 0.12}>
              <motion.article
                whileHover={{ scale: 1.01 }}
                className={`group relative overflow-hidden glass-card rounded-2xl p-6 md:p-8 border ${project.borderColor} transition-all duration-300`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                  {/* Left */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${project.accentColor} bg-white/5`}>
                        <project.icon size={20} />
                      </div>
                      <span className={`font-mono text-sm ${project.accentColor} opacity-60`}>
                        {project.id}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${project.borderColor} ${project.accentColor} font-medium`}>
                        Featured
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed mb-4 max-w-2xl">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-1.5 mb-5">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-slate-400 text-sm">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${project.accentColor.replace("text-", "bg-")}`} />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/50"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Links */}
                  <div className="flex md:flex-col gap-3 shrink-0 w-full md:w-auto">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border ${project.borderColor} ${project.accentColor} text-sm font-medium hover:bg-white/5 transition-all duration-200`}
                      >
                        <ExternalLink size={15} />
                        Demo
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 text-sm font-medium hover:border-slate-500 hover:text-slate-200 transition-all duration-200 flex-1 md:flex-none"
                    >
                      <GithubIcon />
                      Code
                    </a>
                  </div>
                </div>

                <div className={`absolute top-6 right-6 ${project.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                  <ArrowUpRight size={20} />
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <a
            href="https://github.com/Muhammedminhan"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-mono text-sm group"
          >
            View more on GitHub
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
