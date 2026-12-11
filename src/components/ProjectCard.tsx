import type { Project } from '../data';
import ProjectImage from './ProjectImage';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { title, category, description, tags, emoji, image } = project;
  return (
    <li>
      <button
        onClick={() => onOpen(project)}
        className="flex h-full w-full flex-col rounded-lg border border-line bg-card p-5 text-left hover:border-accent"
      >
        <ProjectImage image={image} emoji={emoji} title={title} className="h-36 rounded-md" />
        <span className="mt-4 font-semibold">{title}</span>
        <span className="font-mono text-xs text-muted">{category}</span>
        <span className="mt-2 line-clamp-2 text-sm text-muted">{description}</span>
        <span className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span key={tag} className="rounded border border-line px-2 py-0.5 font-mono text-xs">
              {tag}
            </span>
          ))}
        </span>
      </button>
    </li>
  );
}
