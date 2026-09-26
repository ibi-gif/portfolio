import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { profile, socialLinks } from "@/data/portfolio";
import { Mail } from "lucide-react";

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon, email: Mail };

export function Footer() {
  const year = new Date().getFullYear();
  const links = socialLinks.filter((link) => link.url);

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-foreground">{profile.name}</p>
          <p className="text-xs text-subtle">
            © {year} {profile.name}. Built with Next.js.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {links.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <a
                key={link.label}
                href={link.url}
                target={link.icon !== "email" ? "_blank" : undefined}
                rel={link.icon !== "email" ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                data-cursor-hover
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </Container>
    </footer>
  );
}
