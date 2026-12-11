import { Link } from 'react-router-dom';
import { profile } from '../data';

export default function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <p className="font-mono text-sm text-muted">
        {profile.role} · {profile.school}
      </p>
      <h1 className="mt-3 font-pixel text-4xl leading-tight sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">{profile.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/projects"
          className="rounded-md bg-accent px-5 py-3 font-semibold text-canvas hover:opacity-90 transition-opacity"
        >
          See my projects
        </Link>
        <Link
          to="/contact"
          className="rounded-md border border-line px-5 py-3 font-semibold hover:border-accent transition-colors"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}