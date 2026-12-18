import type { Project } from "@/types/content";

// Source: Yunesh_Shrestha___Resume.pdf. Links are the resume's own hyperlinks.
export const projects: readonly Project[] = [
  {
    name: "Briz App",
    tag: "Commercial",
    description:
      "Commercial e-commerce and marketplace mobile application featuring product inquiries, real-time chat, order management, and location-based services.",
    context: "Contributed as Flutter Developer at Karobar Digital Pvt. Ltd.",
    technologies: ["Flutter", "Dart", "BLoC", "Clean Architecture", "Firebase", "GoRouter", "Maestro"],
    link: { label: "View Project", href: "https://www.brizmarket.com/" },
  },
  {
    name: "Mental Health Companion",
    tag: "Hackathon",
    description:
      "Hackathon project providing AI-powered counseling, anonymous posting and commenting, and personalized meeting suggestions based on user interests and needs.",
    technologies: ["Flutter", "AI"],
    link: {
      label: "View Project",
      href: "https://github.com/YuneshShrestha/mental-health-companion/",
    },
  },
  {
    name: "AR Bug Hunt",
    tag: "College club",
    description: "Augmented reality treasure-hunt game developed as part of a college club organizing team.",
    technologies: ["Unity", "Augmented Reality (AR)", "C#"],
    link: {
      label: "Demo Video",
      href: "https://www.linkedin.com/posts/yunesh-shrestha-618465208_unity-augmentedreality-artreasurehunt-ugcPost-7152982317177659392-N0ke/",
    },
  },
  {
    name: "BrainF-ck Machine",
    description: "Interpreter and execution environment built for the Brainfuck esoteric programming language.",
    technologies: ["Go", "Interpreter Design", "Algorithms", "Data Structures"],
    link: { label: "View Project", href: "https://github.com/YuneshShrestha/BrainF-ck-Machine" },
  },
  {
    name: "Torrent Client",
    description:
      "Custom peer-to-peer BitTorrent client implementing torrent parsing and file downloading protocols.",
    technologies: ["Go", "Networking", "P2P Protocols", "File I/O"],
    link: { label: "View Project", href: "https://github.com/YuneshShrestha/Torrent-Client" },
  },
];
