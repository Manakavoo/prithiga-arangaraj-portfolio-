"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { AnimatedCounter } from "@/components/animated-counter";
import { Card } from "@/components/ui/card";

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-28" aria-label="About me">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Turning data into decisions"
          description="A quick look at my background, focus areas, and the impact I aim to create with every dataset."
        />

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {about.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card className="p-5 text-center transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                  <p className="font-display text-3xl font-semibold text-gradient">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
                    {stat.label}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}