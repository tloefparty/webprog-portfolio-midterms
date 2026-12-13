import { useState } from 'react';
import { asset } from '../data';

interface ProjectImageProps {
  src?: string;
  alt: string;
  emoji: string;
  className?: string;
  fitMode?: 'card' | 'modal';
}

export default function ProjectImage({
  src,
  alt,
  emoji,
  className = '',
  fitMode = 'card',
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-canvas py-12 text-5xl select-none ${className}`}
        aria-label={alt}
      >
        {emoji}
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center overflow-hidden bg-canvas/60 ${className}`}
    >
      <img
        src={asset(src)}
        alt={alt}
        onError={() => setFailed(true)}
        loading="lazy"
        className={
          fitMode === 'modal'
            ? 'w-auto h-auto max-w-full max-h-[70vh] object-contain mx-auto block'
            : 'w-full h-auto object-contain block transition-transform duration-300 group-hover:scale-[1.02]'
        }
      />
    </div>
  );
}