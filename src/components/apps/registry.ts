import type { ComponentType } from "react";
import { AboutApp } from "@/components/apps/AboutApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { EducationApp } from "@/components/apps/EducationApp";
import { ExperienceApp } from "@/components/apps/ExperienceApp";
import { ProjectsApp } from "@/components/apps/ProjectsApp";
import { ResumeApp } from "@/components/apps/ResumeApp";
import { SettingsApp } from "@/components/apps/SettingsApp";
import { SkillsApp } from "@/components/apps/SkillsApp";
import type { AppId, AppProps } from "@/types/os";

export const appComponents: Record<AppId, ComponentType<AppProps>> = {
  about: AboutApp,
  experience: ExperienceApp,
  projects: ProjectsApp,
  skills: SkillsApp,
  education: EducationApp,
  contact: ContactApp,
  resume: ResumeApp,
  settings: SettingsApp,
};
