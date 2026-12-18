import { Award, BadgeCheck, ExternalLink, GraduationCap } from "lucide-react";
import { AppPage, GroupBox } from "@/components/ui/Panel";
import { RetroLink } from "@/components/ui/RetroButton";
import { certifications, education } from "@/data/education";
import { profile } from "@/data/profile";

export function EducationApp() {
  return (
    <AppPage>
      <h2 className="text-lg font-semibold tracking-tight">Education &amp; Certifications</h2>

      <GroupBox legend="Education">
        <ul className="flex flex-col gap-3">
          {education.map((item) => (
            <li key={item.institution} className="flex gap-3">
              <GraduationCap aria-hidden className="mt-0.5 size-5 shrink-0 text-tone-green" />
              <div>
                <h3 className="font-semibold">{item.institution}</h3>
                <p className="text-ui text-ink-muted">{item.degree}</p>
                <p className="font-mono text-micro text-ink-subtle">
                  {item.start} – {item.end}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </GroupBox>

      <GroupBox legend="License">
        <div className="flex gap-3">
          <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-title" />
          <div>
            <h3 className="font-semibold">{profile.license.title}</h3>
            <a
              href={profile.license.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ui text-ink-muted underline-offset-2 hover:underline"
            >
              {profile.license.issuer}
            </a>
          </div>
        </div>
      </GroupBox>

      <GroupBox legend="Certifications">
        <ul className="flex flex-col gap-3">
          {certifications.map((item) => (
            <li key={item.name} className="flex gap-3">
              <Award aria-hidden className="mt-0.5 size-5 shrink-0 text-tone-amber" />
              <div className="flex min-w-0 flex-col gap-1.5">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-ui text-ink-muted">{item.issuer}</p>
                </div>
                <p className="text-ui leading-relaxed">{item.description}</p>
                <RetroLink
                  href={item.link.href}
                  external
                  className="self-start"
                  aria-label={`${item.link.label}: ${item.name}`}
                >
                  {item.link.label}
                  <ExternalLink aria-hidden className="size-3.5" />
                </RetroLink>
              </div>
            </li>
          ))}
        </ul>
      </GroupBox>
    </AppPage>
  );
}
