import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GithubIcon } from "@/components/ui/icons";
import { profile } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { ArrowLeft, Bot, Layers, Workflow } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const ICONS = {
  "rag-system": Bot,
  "full-stack-web-applications": Layers,
  "workflow-automations": Workflow,
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: { title: `${project.title} | ${profile.name}`, description: project.description },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const Icon = ICONS[project.slug as keyof typeof ICONS] ?? Layers;

  return (
    <article className="py-28 sm:py-36">
      <Container className="max-w-3xl">
        <Reveal>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border-strong bg-surface-elevated text-accent">
            <Icon className="h-7 w-7" />
          </span>
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
              {project.category}
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {project.title}
            </h1>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex flex-col gap-8">
          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.1em] text-foreground">
              Overview
            </h2>
            <p className="leading-relaxed text-muted">{project.description}</p>
          </section>

          {project.solution && (
            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.1em] text-foreground">
                Approach
              </h2>
              <p className="leading-relaxed text-muted">{project.solution}</p>
            </section>
          )}

          {project.features && project.features.length > 0 && (
            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.1em] text-foreground">
                Features
              </h2>
              <ul className="flex flex-col gap-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Reveal>

        {(project.github || project.demo) && (
          <Reveal delay={0.26} className="mt-12 flex flex-wrap gap-4 border-t border-border pt-8">
            {project.github && (
              <LinkButton href={project.github} variant="secondary">
                <GithubIcon className="h-4 w-4" />
                View on GitHub
              </LinkButton>
            )}
            {project.demo && (
              <LinkButton href={project.demo} variant="primary">
                Live Demo
              </LinkButton>
            )}
          </Reveal>
        )}
      </Container>
    </article>
  );
}
