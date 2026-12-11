import { Code2, Wrench, Palette, Brush, Grid2x2 } from 'lucide-react';
import { skills, Skill } from '../data';

const GROUPS: Array<{
  name: Skill['group'];
  icon: typeof Code2;
}> = [
  { name: 'Frontend', icon: Code2 },
  { name: 'Tools', icon: Wrench },
  { name: 'Creative', icon: Palette },
];

export default function Skills() {
  const renderCreativeIcon = (id: string) => {
    if (id === 's9') return <Brush className="w-4 h-4 text-zinc-600 dark:text-zinc-300 shrink-0" />;
    return <Grid2x2 className="w-4 h-4 text-zinc-600 dark:text-zinc-300 shrink-0" />;
  };

  return (
    <section id="skills" className="border-t border-line py-12">
      <h2 className="font-pixel text-2xl">Skillset</h2>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {GROUPS.map(({ name: groupName, icon: GroupIcon }) => {
          const groupSkills = skills.filter((s) => s.group === groupName);

          return (
            <div key={groupName} className="space-y-3">
              <h3 className="flex items-center gap-2 font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                <GroupIcon className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>{groupName}</span>
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {groupSkills.map(({ id, name, icon }) => (
                  <span
                    key={id}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-card font-mono text-xs text-zinc-800 dark:text-zinc-200 shadow-2xs hover:border-accent transition-colors"
                  >
                    {icon ? (
                      <img
                        src={icon}
                        alt={`${name} logo`}
                        className="w-4 h-4 object-contain shrink-0"
                        loading="lazy"
                      />
                    ) : (
                      renderCreativeIcon(id)
                    )}
                    <span>{name}</span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}