import type { Experience } from "@/types/content";

// Source: Yunesh_Shrestha___Resume.pdf (order preserved).
export const experience: readonly Experience[] = [
  {
    role: "Flutter Developer",
    company: "Karobar Digital Pvt. Ltd.",
    location: "Nepal",
    start: "Sep 2025",
    end: "Present",
    current: true,
    highlights: [
      "Contribute to the development and maintenance of Briz, a cross-platform mobile application.",
      "Implement Clean Architecture and state management using BLoC and Freezed.",
      "Utilize dependency injection, GoRouter, and Dio to build scalable and maintainable application features.",
      "Integrate REST APIs and develop application workflows involving authentication, shopping carts, checkout, and notifications.",
      "Implement real-time communication using Server-Sent Events (SSE) and WebSockets.",
      "Troubleshoot bugs, optimize application functionality, and contribute to ongoing improvements.",
    ],
  },
  {
    role: "Coding Instructor",
    company: "Code Mantra",
    location: "Remote (US and Canadian Students)",
    start: "Aug 2024",
    end: "Present",
    current: true,
    highlights: [
      "Teach programming fundamentals through interactive and project-based learning.",
      "Guide students in Python, JavaScript, Roblox game development, and beginner-friendly web and mobile application development.",
      "Develop structured lesson plans, coding activities, quizzes, and practical projects tailored to students’ learning levels.",
      "Mentor students in problem-solving, logical thinking, debugging, and programming concepts.",
    ],
  },
  {
    role: "Flutter Developer",
    company: "Voyager IT Nepal",
    location: "Remote",
    start: "Sep 2024",
    end: "Dec 2024",
    current: false,
    highlights: [
      "Contributed to the development of a ride-sharing application, implementing complex and responsive user interface components.",
      "Integrated Baato Maps to support location-based features and navigation.",
      "Implemented local data storage using SQLite.",
      "Collaborated with the BusSewa team on the integration of a bus seat-planning platform.",
    ],
  },
  {
    role: "Flutter Instructor",
    company: "Code IT",
    location: "Dharan, Nepal",
    start: "Feb 2024",
    end: "Jan 2026",
    current: false,
    highlights: [
      "Delivered Flutter training to a group of over 100 students.",
      "Conducted dedicated training sessions on Git and GitHub, covering version control and collaborative development.",
      "Guided students through hands-on Flutter projects, helping them strengthen practical development skills.",
      "Supported students in understanding Flutter concepts, application development workflows, and project implementation.",
    ],
  },
];
