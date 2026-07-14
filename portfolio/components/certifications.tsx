"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-28" aria-label="Certifications">
      <div className="container">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials that back the craft"
          align="center"
        />

        <div className="relative mx-auto max-w-2xl">
          <div
            className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-border to-transparent sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden
          />
          <div className="flex flex-col gap-10">
            {portfolioData.certificates.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="relative flex items-start gap-6 sm:justify-center"
              >
                <span className="relative z-10 mt-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-surface text-primary shadow-glow sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                  <Award className="h-6 w-6" />
                </span>
                <div className="w-full pl-[4.5rem] sm:pl-0">
                  <Card
                    className={cn(
                      "p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow sm:w-[calc(50%-3rem)]",
                      i % 2 === 0 ? "sm:mr-auto" : "sm:ml-auto"
                    )}
                  >
                    <p className="font-mono text-xs uppercase tracking-widest text-primary">
                      {cert.date}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold">{cert.title}</h3>
                    <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
