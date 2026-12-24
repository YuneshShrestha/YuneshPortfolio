import type { Profile, Stat } from "@/types/content";

// Source: Yunesh_Shrestha_Resume.pdf. Phone number intentionally omitted.
export const profile: Profile = {
  name: "Yunesh Shrestha",
  headline: "Flutter Developer & Coding Instructor",
  location: "Kathmandu, Nepal",
  email: "yuneshshrestha24@gmail.com",
  summary:
    "Highly motivated and detail-oriented Flutter Developer and Coding Instructor with a strong passion for scalable system design and building innovative and user-friendly mobile applications. Familiar with Agentic Development, Agent Stack (Poteto), and AI-assisted software development workflows. Experienced in project-based programming instruction, collaborative software development, and creating reliable cross-platform applications.",
  avatar: {
    src: "/yunesh_image.jpeg",
    alt: "Yunesh Shrestha",
  },
  proficiencies: [
    "Flutter & Dart",
    "Go",
    "REST / GraphQL APIs",
    "gRPC",
    "Google Services",
    "Databases",
    "Socket Programming",
    "CI/CD",
  ],
  license: {
    title: "Licensed Engineer",
    issuer: "Nepal Engineering Council",
    href: "https://nec.gov.np/",
  },
  links: {
    github: { label: "github.com/YuneshShrestha", href: "https://github.com/YuneshShrestha" },
    linkedin: {
      label: "linkedin.com/in/yunesh-shrestha-618465208",
      href: "https://www.linkedin.com/in/yunesh-shrestha-618465208",
    },
  },
  resume: {
    fileName: "Resume.pdf",
    href: "/Resume.pdf",
  },
};

export const highlightStat: Stat = {
  value: "100+",
  label: "students trained in Flutter at Code IT",
};
