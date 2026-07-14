"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { socialIconMap } from "@/lib/icons";
import { Button } from "@/components/ui/button";
import { useTypingEffect } from "@/hooks/use-typing-effect";

const roles = ["Data Analyst", "SQL Developer", "BI Specialist", "ETL Engineer"];

export function Hero() {
  const typed = useTypingEffect({ words: roles });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
      aria-label="Introduction"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
        <div className="absolute inset-0 bg-radial-fade" />
        <motion.div
          className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/20 blur-[110px]"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-accent/15 blur-[130px]"
          animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: copy */}
        <div className="flex flex-col items-start gap-7">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-primary backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for opportunities
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{portfolioData.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex h-9 items-center font-display text-xl font-medium text-muted sm:text-2xl"
          >
            <span>{typed}</span>
            <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-primary" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-xl text-balance text-base leading-relaxed text-muted md:text-lg"
          >
            {portfolioData.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <a href={portfolioData.resumeUrl} download>
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#projects">View Projects</a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href="#contact">
                <Mail className="h-4 w-4" /> Contact Me
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center gap-3 pt-2"
          >
            {portfolioData.socialLinks.map((link) => {
              const Icon = socialIconMap[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/50 text-muted backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Right: signature live-dashboard visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden w-full max-w-md lg:block"
        >
          <DashboardVisual />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full border border-border bg-surface/50 p-2 text-muted backdrop-blur-sm sm:flex"
      >
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}

function DashboardVisual() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-2xl" />
      <div className="glass-strong relative rounded-[1.75rem] p-5 shadow-glow-lg">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
            live_metrics.pbix
          </span>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-3">
          {[
            { label: "MRR", value: "$48.2k" },
            { label: "Churn", value: "2.1%" },
            { label: "NPS", value: "72" },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl border border-border bg-surface-2/60 p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {kpi.label}
              </p>
              <p className="font-display text-lg font-semibold">{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* Animated line chart */}
        <div className="mb-4 rounded-xl border border-border bg-surface-2/60 p-4">
          <svg viewBox="0 0 300 100" className="w-full" role="img" aria-label="Revenue trend chart">
            <defs>
              <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,80 L30,60 L60,68 L90,40 L120,50 L150,28 L180,35 L210,18 L240,26 L270,10 L300,15 L300,100 L0,100 Z"
              fill="url(#lineFill)"
            />
            <motion.path
              d="M0,80 L30,60 L60,68 L90,40 L120,50 L150,28 L180,35 L210,18 L240,26 L270,10 L300,15"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>
        </div>

        {/* Mini bar chart */}
        <div className="flex items-end gap-2 rounded-xl border border-border bg-surface-2/60 p-4">
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <motion.span
              key={i}
              className="w-full rounded-t-md bg-gradient-to-t from-primary to-accent"
              style={{ height: `${h * 0.5}px` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.08, ease: "easeOut" }}
            />
          ))}
        </div>
      </div>

      {/* Floating tech chips */}
      <motion.div
        className="absolute -left-8 top-10 hidden rounded-xl border border-border bg-surface/80 px-3 py-2 font-mono text-xs shadow-card backdrop-blur-xl sm:block"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        SELECT * FROM insights
      </motion.div>
      <motion.div
        className="absolute -right-6 bottom-16 hidden rounded-xl border border-border bg-surface/80 px-3 py-2 font-mono text-xs shadow-card backdrop-blur-xl sm:block"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        df.groupby(&quot;region&quot;)
      </motion.div>
    </div>
  );
}
