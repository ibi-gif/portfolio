import type { Certification, EducationEntry } from "@/types";

export const education: EducationEntry[] = [
  {
    degree: "BS Artificial Intelligence",
    institution: "SZABIST University",
    campus: "Islamabad Campus",
    status: "Currently in 7th Semester",
  },
];

/**
 * Add new certifications here as they're earned. Optional fields
 * (`date`, `credentialUrl`) are only rendered when present — no
 * placeholder verification buttons are shown without a real link.
 */
export const certifications: Certification[] = [
  {
    name: "Data Science",
    organization: "SZABIST University",
  },
];
