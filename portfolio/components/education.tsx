"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";

export function Education() {
  return (
    <section id="education" className="relative py-28" aria-label="Education">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Academic foundation" />

        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          {portfolioData.education.map((edu, i) => (
            <motion.div
              key={edu.degree + edu.institution}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Card className="flex flex-col gap-6 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {edu.degree} — {edu.field}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-widest text-primary">
                      {edu.duration}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3 rounded-xl border border-border bg-surface-2/60 px-5 py-3 sm:flex-col sm:items-end sm:gap-0">
                  <span className="font-display text-2xl font-semibold text-gradient">
                    {edu.score}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    {edu.scoreLabel}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
