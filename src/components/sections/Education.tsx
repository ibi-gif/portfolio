import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education } from "@/data/education";
import { Award, GraduationCap } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            {education.map((entry) => (
              <Reveal key={entry.degree}>
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 transition-colors hover:border-accent/40">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated text-accent">
                      <GraduationCap className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {entry.institution}
                        {entry.campus ? ` — ${entry.campus}` : ""}
                      </p>
                      <span className="mt-3 inline-flex items-center rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
                        {entry.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <Reveal delay={0.1}>
              <h3 className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Certifications
              </h3>
            </Reveal>
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={0.15 + i * 0.05}>
                <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface/60 p-6 transition-colors hover:border-accent/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated text-accent-2">
                    <Award className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground sm:text-base">
                      {cert.name}
                    </p>
                    <p className="text-xs text-muted sm:text-sm">
                      {cert.organization}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </p>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-accent hover:underline"
                    >
                      Verify
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
