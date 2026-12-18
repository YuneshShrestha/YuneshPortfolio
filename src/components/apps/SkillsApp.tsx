import { ChipList } from "@/components/ui/Chip";
import { AppPage, GroupBox } from "@/components/ui/Panel";
import { profile } from "@/data/profile";
import { skills, technologyGroups } from "@/data/skills";

export function SkillsApp() {
  return (
    <AppPage>
      <h2 className="text-lg font-semibold tracking-tight">Skills &amp; Technologies</h2>
      <GroupBox legend="Proficient in">
        <ChipList items={profile.proficiencies} variant="strong" />
      </GroupBox>
      <GroupBox legend="Skills">
        <ChipList items={skills} />
      </GroupBox>
      <GroupBox legend="Technologies">
        <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          {technologyGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-1.5">
              <dt className="font-mono text-micro uppercase tracking-widest text-ink-subtle">{group.title}</dt>
              <dd>
                <ChipList items={group.items} />
              </dd>
            </div>
          ))}
        </dl>
      </GroupBox>
    </AppPage>
  );
}
