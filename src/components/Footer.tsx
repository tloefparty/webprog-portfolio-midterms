import { profile } from '../data';

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
        <p>© 2026 {profile.name} | WEBPROG</p>
        <a
          href={profile.website}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs hover:text-accent transition-colors"
        >
          symjuan.buzz
        </a>
      </div>
    </footer>
  );
}