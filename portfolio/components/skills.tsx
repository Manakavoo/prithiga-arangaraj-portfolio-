"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { skillIconMap } from "@/lib/icons";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function Skills() {
  return (
    <section id="skills" className="relative py-28" aria-label="Skills">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to find the signal"
          description="A blend of programming, analytics, and business-intelligence tooling built through real project work."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((group, groupIndex) => {
            const Icon = skillIconMap[group.icon];
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: groupIndex * 0.08 }}
                className={group.category === "Core" ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
              >
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-glow">
                  <CardHeader className="flex-row items-center gap-3 space-y-0">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{group.category}</h3>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    {group.skills.map((skill, i) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="font-medium">{skill.name}</span>
                          <span className="font-mono text-xs text-muted">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.8, delay: i * 0.06, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
