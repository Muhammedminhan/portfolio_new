"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Mail, Download, MapPin } from "lucide-react";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Cyber grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-60" />

      {/* Gradient orbs */}
      <div
        className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)",
          animation: "orb1 18s ease-in-out infinite",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute top-1/3 -right-60 w-[600px] h-[600px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)",
          animation: "orb2 22s ease-in-out infinite",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute -bottom-20 left-1/3 w-[500px] h-[500px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)",
          animation: "orb3 26s ease-in-out infinite",
          filter: "blur(70px)",
        }}
      />

      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.6), transparent)",
          animation: "scan 4s ease-in-out infinite",
          top: 0,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-4"
            >
              <span className="text-white">Muhammed</span>
              <br />
              <span className="gradient-text">Minhan M</span>
            </motion.h1>

            {/* Typewriter subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex items-center gap-2 mb-4 min-w-0"
            >
              <span className="text-slate-400 text-base font-mono shrink-0">&gt;</span>
              <span className="text-lg md:text-2xl font-medium text-slate-300 truncate">
                <TypeAnimation
                  sequence={[
                    "Full Stack Developer",
                    2500,
                    "Python Django Developer",
                    2500,
                    "React Developer",
                    2500,
                    "Problem Solver",
                    2500,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  cursor
                />
              </span>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex items-center gap-2 text-slate-500 text-sm mb-6"
            >
              <MapPin size={13} />
              <span>Kerala, India</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg"
            >
              B.Tech CSE graduate building scalable web apps with{" "}
              <span className="text-cyan-400">Python & Django</span> on the back-end
              and <span className="text-violet-400">React</span> on the front-end.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <a href="#projects" className="btn-primary flex items-center justify-center gap-2 relative z-10 w-full sm:w-auto">
                <span className="relative z-10">View My Work</span>
                <ArrowRight size={16} className="relative z-10" />
              </a>
              <a href="#contact" className="btn-secondary flex items-center justify-center gap-2 w-full sm:w-auto">
                <Download size={16} />
                Contact Me
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-5"
            >
              <span className="text-slate-600 text-sm font-mono">find me on</span>
              <div className="flex items-center gap-4">
                {[
                  { icon: GithubIcon, href: "https://github.com/Muhammedminhan", label: "GitHub" },
                  { icon: LinkedinIcon, href: "https://linkedin.com/in/muhammed-minhan-m", label: "LinkedIn" },
                  { icon: Mail, href: "https://mail.google.com/mail/?view=cm&to=mhdminhan2002@gmail.com", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-lg border border-slate-700 flex items-center justify-center text-slate-500 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-200"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Code card decoration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Floating code card */}
              <div
                className="relative glass-card rounded-2xl p-6 font-mono text-sm"
                style={{ animation: "float 6s ease-in-out infinite" }}
              >
                {/* Window chrome */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-700/50">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-slate-500 text-xs">minhan.py</span>
                </div>
                {/* Code content */}
                <div className="space-y-2 leading-relaxed">
                  <div>
                    <span className="text-violet-400">class</span>{" "}
                    <span className="text-cyan-300">Minhan</span>
                    <span className="text-slate-400">:</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-violet-400">def</span>{" "}
                    <span className="text-sky-300">__init__</span>
                    <span className="text-slate-400">(self):</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">self.</span>
                    <span className="text-sky-300">role</span>
                    <span className="text-slate-400"> = </span>
                    <span className="text-emerald-300">&quot;Full Stack Dev&quot;</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">self.</span>
                    <span className="text-sky-300">stack</span>
                    <span className="text-slate-400"> = [</span>
                  </div>
                  <div className="pl-12">
                    <span className="text-emerald-300">&quot;Python&quot;</span>
                    <span className="text-slate-400">, </span>
                    <span className="text-emerald-300">&quot;Django&quot;</span>
                    <span className="text-slate-400">,</span>
                  </div>
                  <div className="pl-12">
                    <span className="text-emerald-300">&quot;React&quot;</span>
                    <span className="text-slate-400">, </span>
                    <span className="text-emerald-300">&quot;MySQL&quot;</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">]</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">self.</span>
                    <span className="text-sky-300">available</span>
                    <span className="text-slate-400"> = </span>
                    <span className="text-orange-400">True</span>
                    <span className="animate-blink text-cyan-400 ml-1">|</span>
                  </div>
                </div>
              </div>

              {/* Stat badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute -top-6 -right-6 glass-card rounded-xl px-4 py-3 border-cyan-500/30"
                style={{ animation: "float 6s ease-in-out 1s infinite" }}
              >
                <div className="text-2xl font-bold gradient-text-cyan">1+</div>
                <div className="text-xs text-slate-500">Years Exp</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.85, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 glass-card rounded-xl px-4 py-3 border-violet-500/30"
                style={{ animation: "float 9s ease-in-out 2s infinite" }}
              >
                <div className="text-2xl font-bold text-violet-400">5</div>
                <div className="text-xs text-slate-500">Internships</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-slate-600"
        >
          <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
          <div className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-1.5 rounded-full bg-cyan-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
