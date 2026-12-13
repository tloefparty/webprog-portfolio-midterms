import { useMemo, useState } from 'react';
import { projects, type Project } from '../data';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import GithubRepos from './GithubRepos';

const categories = ['all', 'coding', 'art'] as const;
type Category = (typeof categories)[number];

export default function Projects() {
  const [category, setCategory] = useState<Category>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        `${p.title} ${p.tags.join(' ')}`.toLowerCase().includes(q)
    );
  }, [category, query]);

  return (
    <>
      <section className="py-12">
        <h1 className="font-pixel text-4xl">Projects</h1>
        <p className="mt-2 text-muted">Code and art, side by side.</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-md border px-4 py-2 text-sm font-semibold capitalize transition-colors cursor-pointer ${
                  category === c
                    ? 'border-accent bg-accent text-canvas'
                    : 'border-line hover:border-accent'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or tag"
            aria-label="Search projects"
            className="w-full rounded-md border border-line bg-card px-3 py-2 text-sm focus:outline-none focus:border-accent transition-colors sm:w-64"
          />
        </div>

        {visible.length === 0 ? (
          <p className="mt-8 text-muted">No projects match. Try a different tag or clear the search.</p>
        ) : (
          <ul className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} />
            ))}
          </ul>
        )}
      </section>

      <GithubRepos />
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}