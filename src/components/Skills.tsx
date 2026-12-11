import { skills } from '../data';

export default function Skills() {
  const groups = ['Languages', 'Frontend', 'Tools', 'Creative'] as const;

  return (
    <section className="border-t border-line py-12 space-y-6">
      <div className="flex items-baseline justify-between">
        <h2 className="font-pixel text-2xl">Skills & Craft</h2>
        <span className="font-mono text-xs text-muted">Code + Art</span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {groups.map((group) => {
          const items = skills.filter((s) => s.group === group);
          if (items.length === 0) return null;

          return (
            <div key={group} className="space-y-2.5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                {group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map(({ id, name, icon }) => (
                  <li
                    key={id}
                    className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-3.5 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-xs select-none"
                  >
                    {icon &&
                      (icon.startsWith('http') ? (
                        <img
                          src={icon}
                          alt=""
                          className="w-4 h-4 shrink-0"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-base leading-none" aria-hidden="true">
                          {icon}
                        </span>
                      ))}
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}