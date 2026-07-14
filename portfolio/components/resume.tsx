"use client";

import { motion } from "framer-motion";
import { Download, FileText, Eye } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function Resume() {
  return (
    <section id="resume" className="relative py-28" aria-label="Resume">
      <div className="container">
        <SectionHeading
          eyebrow="Resume"
          title="Get the full picture"
          description="A concise, recruiter-friendly summary of my experience, skills, and education."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-lg"
        >
          <Card className="overflow-hidden transition-all duration-300 hover:shadow-glow-lg">
            <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-surface-2 to-surface">
              <div className="absolute inset-0 bg-grid opacity-40" />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex h-40 w-32 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface/90 shadow-card backdrop-blur-xl"
              >
                <FileText className="h-10 w-10 text-primary" />
                <span className="font-mono text-[10px] text-muted">resume.pdf</span>
              </motion.div>
            </div>
            <div className="flex flex-col gap-1 p-6 text-center">
              <h3 className="font-display text-lg font-semibold">{portfolioData.name}</h3>
              <p className="text-sm text-muted">{portfolioData.role} · One-page resume</p>
            </div>
            <div className="flex gap-3 p-6 pt-0">
              <Button asChild variant="outline" className="flex-1">
                <a href={portfolioData.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Eye className="h-4 w-4" /> Preview
                </a>
              </Button>
              <Button asChild className="flex-1">
                <a href={portfolioData.resumeUrl} download>
                  <Download className="h-4 w-4" /> Download
                </a>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
