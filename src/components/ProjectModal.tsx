import { useEffect } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';
import type { Project } from '../data';
import ProjectImage from './ProjectImage';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-line bg-card shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-10 p-2 rounded-lg border border-line bg-card/90 text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <ProjectImage
          src={project.image}
          alt={project.title}
          emoji={project.emoji}
          fitMode="modal"
          className="w-full border-b border-line p-3"
        />

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-pixel text-2xl">{project.title}</h2>
            <span className="font-mono text-xs uppercase px-2.5 py-1 rounded-md border border-line bg-canvas text-muted">
              {project.category}
            </span>
          </div>

          <p className="text-sm text-muted leading-relaxed">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-2.5 py-1 rounded-md border border-line bg-canvas text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.link || project.repo) && (
            <div className="flex flex-wrap gap-3 pt-2 border-t border-line">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-canvas hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Preview</span>
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas px-4 py-2 text-sm font-semibold hover:border-accent transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}