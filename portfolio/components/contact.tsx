"use client";

import { Mail, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { socialIconMap } from "@/lib/icons";
import { Card } from "@/components/ui/card";

export function Contact() {
  const { email, phone, socialLinks } = portfolioData;

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/\s+/g, "")}`,
    },
  ];

  return (
    <section id="contact" className="relative py-28" aria-label="Contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something data-driven"
          description="Have a role, project, or dashboard idea in mind? Feel free to connect with me."
        />

        <div className="mx-auto max-w-xl flex flex-col gap-4">
          {contactCards.map((c) => (
            <a key={c.label} href={c.href}>
              <Card className="flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted">
                    {c.label}
                  </p>
                  <p className="font-medium">{c.value}</p>
                </div>
              </Card>
            </a>
          ))}

          <Card className="p-5">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
              Find me elsewhere
            </p>

            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = socialIconMap[link.icon];

                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2/60 text-muted transition-all hover:-translate-y-1 hover:text-primary"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}