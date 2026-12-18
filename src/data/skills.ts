import type { SkillGroup } from "@/types/content";

// Source: "Technologies" section of Yunesh_Shrestha___Resume.pdf.
// Grouping is presentational only; every item appears on the resume.
export const skills: readonly string[] = [
  "Mobile Development",
  "Cross-Platform Expertise",
  "State Management (BLoC, Riverpod, Provider)",
  "Blockchain",
  "Smart Contracts",
  "REST APIs",
  "WebSockets",
  "Technical Teaching & Mentorship",
];

export const technologyGroups: readonly SkillGroup[] = [
  { title: "Mobile", items: ["Flutter", "Dart", "Firebase", "SQLite"] },
  { title: "Languages & Backend", items: ["Go", "Python", "PHP", "Laravel"] },
  { title: "Blockchain", items: ["Solidity", "Hardhat"] },
  { title: "Game & AR", items: ["Unity", "C#", "Roblox"] },
  { title: "Maps & Location", items: ["Google Maps", "Baato Maps"] },
  { title: "Tooling", items: ["Git", "GitHub", "Postman", "CI/CD"] },
];
