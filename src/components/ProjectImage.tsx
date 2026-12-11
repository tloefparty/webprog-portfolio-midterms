import { useState } from 'react';
import { asset } from '../data';

interface ProjectImageProps {
  image?: string;
  emoji: string;
  title: string;
  className?: string;
}

// Shows the project image; falls back to the emoji if the file is missing.
export default function ProjectImage({ image, emoji, title, className = '' }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);
  if (!image || failed) {
    return (
      <span className={`flex items-center justify-center bg-lcd text-5xl ${className}`} aria-hidden="true">
        {emoji}
      </span>
    );
  }
  return (
    <img
      src={asset(image)}
      alt={`Screenshot of ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-full object-cover ${className}`}
    />
  );
}
