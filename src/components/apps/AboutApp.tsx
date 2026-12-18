import { BadgeCheck, Download, GraduationCap, MapPin } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ChipList } from "@/components/ui/Chip";
import { BentoTile } from "@/components/ui/Panel";
import { RetroButton, RetroLink } from "@/components/ui/RetroButton";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { highlightStat, profile } from "@/data/profile";
import type { AppProps } from "@/types/os";

const currentRoles = experience.filter((item) => item.current);
const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("");

export function AboutApp({ openApp }: AppProps) {
  return (
    <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-6 sm:p-4">
      <BentoTile className="sm:col-span-4 sm:row-span-2">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-14 shrink-0 place-items-center titlebar-active font-mono text-xl font-bold text-surface bevel-raised"
          >
            {initials}
          </span>
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-tight">{profile.name}</h2>
            <p className="text-ui text-ink-muted">{profile.headline}</p>
          </div>
        </div>
        <p className="flex items-center gap-1.5 text-ui text-ink-muted">
          <MapPin aria-hidden className="size-3.5" />
          {profile.location}
        </p>
        <p className="text-sm leading-relaxed text-ink">{profile.summary}</p>
      </BentoTile>

      <BentoTile label="Currently" className="sm:col-span-2">
        <ul className="flex flex-col gap-2.5">
          {currentRoles.map((role) => (
            <li key={`${role.role}-${role.company}`} className="flex gap-2">
              <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-live" />
              <span className="text-ui leading-snug">
                <span className="block font-semibold">{role.role}</span>
                <span className="text-ink-muted">{role.company}</span>
              </span>
            </li>
          ))}
        </ul>
      </BentoTile>

      <BentoTile label="Teaching" className="sm:col-span-2">
        <p className="text-4xl font-semibold tracking-tight text-title">{highlightStat.value}</p>
        <p className="text-ui text-ink-muted">{highlightStat.label}</p>
      </BentoTile>

      <BentoTile label="Proficient in" className="sm:col-span-3">
        <ChipList items={profile.proficiencies} />
      </BentoTile>

      <BentoTile label="Credentials" className="sm:col-span-3">
        <ul className="flex flex-col gap-2.5 text-ui">
          <li className="flex gap-2">
            <BadgeCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-title" />
            <span>
              <span className="block font-semibold">{profile.license.title}</span>
              <a
                href={profile.license.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted underline-offset-2 hover:underline"
              >
                {profile.license.issuer}
              </a>
            </span>
          </li>
          {education.map((item) => (
            <li key={item.institution} className="flex gap-2">
              <GraduationCap aria-hidden className="mt-0.5 size-4 shrink-0 text-title" />
              <span>
                <span className="block font-semibold">{item.degree}</span>
                <span className="text-ink-muted">
                  {item.institution} · {item.start}–{item.end}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </BentoTile>

      <BentoTile label="Explore" className="sm:col-span-6">
        <div className="flex flex-wrap gap-2">
          <RetroButton onClick={() => openApp("experience")}>Experience</RetroButton>
          <RetroButton onClick={() => openApp("projects")}>Projects</RetroButton>
          <RetroButton onClick={() => openApp("contact")}>Contact</RetroButton>
          <RetroLink href={profile.resume.href} download={profile.resume.fileName}>
            <Download aria-hidden className="size-3.5" />
            {profile.resume.fileName}
          </RetroLink>
          <RetroLink href={profile.links.github.href} external aria-label="GitHub profile">
            <BrandIcon brand="github" className="size-3.5" />
            GitHub
          </RetroLink>
          <RetroLink href={profile.links.linkedin.href} external aria-label="LinkedIn profile">
            <BrandIcon brand="linkedin" className="size-3.5" />
            LinkedIn
          </RetroLink>
        </div>
      </BentoTile>
    </div>
  );
}
