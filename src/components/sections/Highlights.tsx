import { Counter } from "@/components/animations/Counter";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { experience } from "@/data/experience";
import { yearsSince } from "@/lib/utils";

const START_YEAR = 2021;

export function Highlights() {
  const years = Math.max(yearsSince(START_YEAR), 5);

  return (
    <section className="relative border-y border-border bg-surface/40 py-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 sm:grid-cols-3">
          <Reveal className="sm:col-span-1">
            <div className="flex items-baseline gap-1">
              <Counter value={years} className="text-5xl font-semibold text-foreground sm:text-6xl" />
              <span className="text-5xl font-semibold text-foreground sm:text-6xl">+</span>
            </div>
            <p className="mt-2 text-sm text-muted">
              Years of E-commerce &amp; Digital Marketing Experience
            </p>
          </Reveal>

          <Reveal delay={0.1} className="sm:col-span-1">
            <p className="text-lg font-medium text-foreground">AI + Full-Stack</p>
            <p className="mt-2 text-sm text-muted">
              RAG systems, LLM applications, and complete Python + React products.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="sm:col-span-1">
            <p className="text-lg font-medium text-foreground">{experience[0]?.company}</p>
            <p className="mt-2 text-sm text-muted">
              Ongoing role since {experience[0]?.start} — digital marketing meets web development.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
