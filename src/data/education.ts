import type { Certification, Education } from "@/types/content";

// Source: Yunesh_Shrestha___Resume.pdf.
export const education: readonly Education[] = [
  {
    institution: "Tribhuvan University",
    degree: "Bachelor’s degree in Computer Engineering",
    start: "2021",
    end: "2025",
  },
];

export const certifications: readonly Certification[] = [
  {
    name: "Blockchain Fellowship (IX Cohort)",
    issuer: "eSatya, Rumsan",
    description:
      "Certificate of Completion for active participation in the Blockchain Fellowship IX Cohort conducted by eSatya, an initiative by Rumsan.",
    link: {
      label: "View Certificate",
      href: "https://drive.google.com/file/d/1sxO07sGEu8cOmI9B8HKtZeI6xLHMP-fs/view",
    },
  },
];
