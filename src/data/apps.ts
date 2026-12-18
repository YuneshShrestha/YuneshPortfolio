import { Briefcase, Cpu, FileText, FolderGit2, GraduationCap, Mail, Settings, User } from "lucide-react";
import { certifications, education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills, technologyGroups } from "@/data/skills";
import type { AppDefinition, AppId } from "@/types/os";

const technologyCount = technologyGroups.reduce((total, group) => total + group.items.length, 0);

export const apps: readonly AppDefinition[] = [
  {
    id: "about",
    title: "About Me",
    label: "About Me",
    icon: User,
    tone: "navy",
    size: { width: 780, height: 600 },
    status: profile.location,
  },
  {
    id: "experience",
    title: "Experience",
    label: "Experience",
    icon: Briefcase,
    tone: "amber",
    size: { width: 720, height: 580 },
    status: `${experience.length} position(s)`,
  },
  {
    id: "projects",
    title: "Projects",
    label: "Projects",
    icon: FolderGit2,
    tone: "teal",
    size: { width: 760, height: 580 },
    status: `${projects.length} object(s)`,
  },
  {
    id: "skills",
    title: "Skills & Technologies",
    label: "Skills",
    icon: Cpu,
    tone: "violet",
    size: { width: 680, height: 560 },
    status: `${skills.length} skills · ${technologyCount} technologies`,
  },
  {
    id: "education",
    title: "Education & Certifications",
    label: "Education",
    icon: GraduationCap,
    tone: "green",
    size: { width: 620, height: 500 },
    status: `${education.length + certifications.length + 1} record(s)`,
  },
  {
    id: "contact",
    title: "Contact",
    label: "Contact",
    icon: Mail,
    tone: "rose",
    size: { width: 600, height: 560 },
    status: profile.email,
  },
  {
    id: "resume",
    title: profile.resume.fileName,
    label: profile.resume.fileName,
    icon: FileText,
    tone: "red",
    size: { width: 760, height: 640 },
    status: "Portable Document Format",
  },
  {
    id: "settings",
    title: "Settings",
    label: "Settings",
    icon: Settings,
    tone: "slate",
    size: { width: 520, height: 600 },
    status: "Appearance",
  },
];

export const appsById = Object.fromEntries(apps.map((app) => [app.id, app])) as Record<
  AppId,
  AppDefinition
>;

/** Apps pinned to the dock / favourites row on the phone home screens. */
export const mobileDockIds: readonly AppId[] = ["about", "projects", "contact", "resume"];
