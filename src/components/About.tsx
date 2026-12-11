import { funFacts, profile } from '../data';

export default function About() {
  return (
    <section className="grid gap-8 border-t border-line py-14 md:grid-cols-2">
      <div>
        <h2 className="font-pixel text-3xl">About me</h2>
        <p className="mt-1 text-sm text-muted">{profile.school}</p>
        <div className="mt-4 space-y-3 leading-relaxed">
          {profile.bio.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-pixel text-2xl">Fun facts</h3>
        <ul className="mt-4 space-y-2">
          {funFacts.map((fact) => (
            <li key={fact} className="rounded-md border border-line bg-card px-4 py-3 text-sm">
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
