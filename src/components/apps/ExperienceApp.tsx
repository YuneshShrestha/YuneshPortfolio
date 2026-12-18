import { AppPage } from "@/components/ui/Panel";
import { experience } from "@/data/experience";

export function ExperienceApp() {
  return (
    <AppPage>
      <h2 className="text-lg font-semibold tracking-tight">Experience</h2>
      <ol className="flex flex-col">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.company}`}
            className="flex flex-col gap-1 border-t border-line py-4 first:border-t-0 first:pt-0 sm:flex-row sm:gap-6"
          >
            <p className="flex shrink-0 items-start gap-2 font-mono text-micro text-ink-subtle sm:w-36 sm:pt-0.5">
              <span>
                {item.start} – {item.end}
              </span>
              {item.current && (
                <span className="bg-live px-1 font-sans font-semibold text-surface">Now</span>
              )}
            </p>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{item.role}</h3>
              <p className="text-ui text-ink-muted">
                {item.company} · {item.location}
              </p>
              <ul className="mt-2 flex list-disc flex-col gap-1 pl-4 text-ui leading-relaxed marker:text-ink-subtle">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </AppPage>
  );
}
