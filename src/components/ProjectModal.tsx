import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Project } from '../data';
import ProjectImage from './ProjectImage';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { title, description, tags, emoji, image, link, repo } = project;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-line bg-card p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <h3 className="font-pixel text-2xl">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 hover:bg-canvas">
            <X size={18} />
          </button>
        </div>
        <ProjectImage image={image} emoji={emoji} title={title} className="mt-4 h-48 rounded-md" />
        <p className="mt-4 text-sm leading-relaxed">{description}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li key={tag} className="rounded border border-line px-2 py-0.5 font-mono text-xs">
              {tag}
            </li>
          ))}
        </ul>
        {(link || repo) && (
          <div className="mt-5 flex gap-3">
            {link && (
              <a href={link} target="_blank" rel="noreferrer" className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-canvas">
                View live
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer" className="rounded-md border border-line px-4 py-2 text-sm font-semibold">
                View code
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
