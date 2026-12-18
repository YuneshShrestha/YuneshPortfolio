import { ExternalLink, Folder } from "lucide-react";
import { ChipList } from "@/components/ui/Chip";
import { AppPage } from "@/components/ui/Panel";
import { RetroLink } from "@/components/ui/RetroButton";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";

export function ProjectsApp() {
  return (
    <AppPage>
      <h2 className="text-lg font-semibold tracking-tight">Projects</h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {projects.map((project, index) => (
          <li
            key={project.name}
            className={cn(
              "flex flex-col gap-3 border border-line bg-surface p-4 transition-colors hover:border-chrome-shadow",
              index === 0 && "sm:col-span-2",
            )}
          >
            <div className="flex items-start gap-3">
              <Folder aria-hidden className="mt-0.5 size-5 shrink-0 fill-tone-amber/20 text-tone-amber" />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{project.name}</h3>
                {project.tag && (
                  <p className="font-mono text-micro uppercase tracking-widest text-ink-subtle">{project.tag}</p>
                )}
              </div>
            </div>
            <p className="text-ui leading-relaxed text-ink">{project.description}</p>
            {project.context && <p className="text-ui text-ink-muted italic">{project.context}</p>}
            <ChipList items={project.technologies} />
            <RetroLink
              href={project.link.href}
              external
              className="mt-auto self-start"
              aria-label={`${project.link.label}: ${project.name}`}
            >
              {project.link.label}
              <ExternalLink aria-hidden className="size-3.5" />
            </RetroLink>
          </li>
        ))}
      </ul>
    </AppPage>
  );
}
