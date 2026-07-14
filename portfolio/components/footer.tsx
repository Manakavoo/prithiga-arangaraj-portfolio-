import { portfolioData } from "@/data/portfolio";
import { socialIconMap } from "@/lib/icons";

export function Footer() {
  const { name, initials, navItems, socialLinks } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border py-12">
      <div className="container flex flex-col items-center gap-8 text-center">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-sm text-primary-foreground">
            {initials}
          </span>
          {name}
        </a>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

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
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface/50 text-muted transition-colors hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        <p className="font-mono text-xs text-muted">
          © {year} {name}. Built with Next.js, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
