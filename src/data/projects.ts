import type { Project } from "@/types";

/**
 * Project entries are intentionally lean — only what's verified.
 * `github` / `demo` are left undefined until real links exist; every
 * project card and detail page hides those buttons rather than
 * pointing at a fake link. Add screenshots to /public/images/projects
 * and reference them here once available.
 */
export const projects: Project[] = [
  {
    slug: "rag-system",
    title: "RAG System",
    category: "AI / LLM Applications",
    description:
      "A retrieval-augmented generation system built in Python, connecting large language models with custom knowledge sources so answers are grounded in real, retrievable context instead of the model's memory alone.",
    solution:
      "Combines a retrieval layer over custom data with an LLM generation layer, so responses are grounded in retrieved context rather than relying purely on the model's training data.",
    stack: ["Python", "RAG", "LLM APIs"],
    featured: true,
    accent: "violet",
  },
  {
    slug: "full-stack-web-applications",
    title: "Full-Stack Web Applications",
    category: "Full-Stack Development",
    description:
      "Complete web applications built with React on the frontend and Python on the backend — covering everything from UI to API to data handling.",
    solution:
      "A React frontend paired with a Python backend, built as a complete, end-to-end application rather than a front-end-only prototype.",
    stack: ["Python", "React"],
    featured: true,
    accent: "cyan",
  },
  {
    slug: "workflow-automations",
    title: "Workflow Automations",
    category: "Automation",
    description:
      "Python-based automations that remove repetitive manual work from business and operational workflows.",
    solution:
      "Scripts and automated workflows written in Python to handle repetitive tasks that would otherwise require manual, recurring effort.",
    stack: ["Python", "Automation"],
    featured: true,
    accent: "amber",
  },
];
