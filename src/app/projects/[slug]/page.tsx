import { ProjectScreen } from "@/components/sections/ProjectScreen";
import { ArrowLeftIcon, ArrowUpRightIcon, GithubIcon } from "@/components/ui/icons";
import { profile } from "@/data/portfolio";
import { projects } from "@/data/projects";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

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

  const blocks = [
    { title: "Overview", body: project.description },
    ...(project.problem ? [{ title: "Problem", body: project.problem }] : []),
    ...(project.solution ? [{ title: "Approach", body: project.solution }] : []),
  ];

  return (
    <article className="section">
      <div className="wrap" style={{ maxWidth: "60rem" }}>
        <Link href="/#projects" className="link inline-flex items-center gap-2 font-semibold">
          <ArrowLeftIcon className="h-4 w-4" />
          Back to projects
        </Link>

        <p className="mt-12 text-sm font-semibold uppercase tracking-[0.14em] text-aqua">
          {project.category}
        </p>
        <h1 className="display mt-3 text-[clamp(3rem,1.5rem+5vw,6.5rem)] text-balance">
          {project.title}
        </h1>
        <p className="mt-5 text-aqua">{project.stack.join(", ")}</p>

        <div className="screen mt-12">
          {project.image ? (
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={1280}
              height={800}
              sizes="(min-width: 1024px) 60rem, 92vw"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <ProjectScreen slug={project.slug} title={project.title} />
          )}
        </div>

        <div className="mt-14 space-y-10">
          {blocks.map((block) => (
            <section key={block.title}>
              <h2 className="display text-3xl">{block.title}</h2>
              <p className="mt-3 max-w-[44rem] text-xl leading-relaxed">{block.body}</p>
            </section>
          ))}

          {project.features && project.features.length > 0 && (
            <section>
              <h2 className="display text-3xl">Features</h2>
              <ul className="mt-4 space-y-3 text-lg">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.8em] h-[2px] w-4 shrink-0 bg-lamp" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {(project.github || project.demo) && (
          <div className="mt-14 flex flex-wrap gap-3 border-t border-foam/30 pt-8">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-main">
                Open live site
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                <GithubIcon className="h-4 w-4" />
                View code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
