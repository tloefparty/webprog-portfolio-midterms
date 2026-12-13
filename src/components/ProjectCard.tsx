import type { Project } from '../data';
import ProjectImage from './ProjectImage';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <li className="break-inside-avoid">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="group w-full text-left rounded-xl border border-line bg-card overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md cursor-pointer"
      >
        <ProjectImage
          src={project.image}
          alt={project.title}
          emoji={project.emoji}
          fitMode="card"
          className="w-full border-b border-line"
        />

        <div className="p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-base group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <span className="font-mono text-[11px] uppercase px-2 py-0.5 rounded-md border border-line bg-canvas text-muted shrink-0">
              {project.category}
            </span>
          </div>

          <p className="text-sm text-muted line-clamp-3">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-canvas text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </button>
    </li>
  );
}