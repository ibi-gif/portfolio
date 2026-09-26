import type { ProcessStep, Service } from "@/types";

export const services: Service[] = [
  {
    title: "AI & LLM Applications",
    description:
      "Building intelligent applications using modern LLM technologies and AI-powered workflows.",
    icon: "brain-circuit",
  },
  {
    title: "RAG Systems",
    description:
      "Creating retrieval-augmented generation systems that connect LLMs with custom knowledge sources.",
    icon: "network",
  },
  {
    title: "Full-Stack Development",
    description:
      "Developing complete applications using React frontends and Python backends.",
    icon: "code-2",
  },
  {
    title: "Workflow Automation",
    description:
      "Automating repetitive tasks and business workflows using Python and AI.",
    icon: "workflow",
  },
  {
    title: "E-commerce Development",
    description:
      "Building and managing Shopify stores and online business infrastructure.",
    icon: "shopping-bag",
  },
  {
    title: "Digital Marketing",
    description:
      "Working with Google Ads, Meta Ads and TikTok Ads for online businesses.",
    icon: "megaphone",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Understand",
    description: "Get clear on the real problem — technical constraints and business goals both.",
  },
  {
    step: "02",
    title: "Research",
    description: "Explore approaches, tools, and prior art before committing to a direction.",
  },
  {
    step: "03",
    title: "Design",
    description: "Plan the architecture and experience before writing production code.",
  },
  {
    step: "04",
    title: "Build",
    description: "Implement with clean, maintainable code — iterating in short cycles.",
  },
  {
    step: "05",
    title: "Test",
    description: "Validate against real use cases, not just the happy path.",
  },
  {
    step: "06",
    title: "Optimize",
    description: "Refine for performance, usability, and long-term maintainability.",
  },
];
