import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/icons';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'A longer intro to Isaac Lilly — interests, how he works, and how to reach him.',
};

const interests = [
  {
    title: 'Mountain biking',
    body: 'Getting out on the trails whenever I can. Newfoundland has some surprisingly good riding if you know where to look.',
  },
  {
    title: 'Game design (Unity)',
    body: 'Messing around in Unity on the side — usually small experiments more than finished games. Scratches a creative itch that production engineering doesn&apos;t always hit.',
  },
  {
    title: 'Hockey',
    body: 'Played minor hockey through 2024 and high-school hockey for two seasons. Still follow the game closely.',
  },
  {
    title: 'Hardware tinkering',
    body: 'Arduinos, CAD (Onshape), soldering, 3D printing, the occasional RC boat or motorcycle instrument cluster. My mechatronics side shows up here.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <header>
        <p className="font-mono text-sm text-[var(--color-accent)]">// about</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Isaac Lilly</h1>
      </header>

      <section className="mt-8 space-y-4 text-[var(--color-foreground)]/90">
        <p>
          I&apos;m a mechatronics engineering student at Memorial University in St.
          John&apos;s, NL. Mechatronics suits me because I like building things that
          cross hardware and software — one term it&apos;s Arduino sensors and 3D-printed
          enclosures, the next it&apos;s a full-stack AI feature shipping to production.
        </p>
        <p>
          Most recently:{' '}
          <Link
            href="/work/vish"
            className="text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
          >
            a software co-op at Vish
          </Link>
          , where I owned the AI Try-On feature from the initial Postgres migration
          through browser-side face detection and watermarked share/export. Before
          that: an Arduino-based greenhouse monitor with a Flask dashboard, an RC
          boat designed in Onshape and 3D-printed, and a motorcycle instrument
          cluster that taught me why people complain about breadboards.
        </p>
        <p>
          I like to prototype a risky idea in a personal sandbox before committing it
          to production — it&apos;s how the Vish Try-On feature started, and it&apos;s also
          how I teach myself unfamiliar parts of a stack. When something ships, I
          want to have seen every edge of it.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Interests</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {interests.map((i) => (
            <div
              key={i.title}
              className="rounded-xl border border-[var(--color-border)] p-4"
            >
              <h3 className="text-sm font-semibold">{i.title}</h3>
              <p
                className="mt-1 text-sm text-[var(--color-muted)]"
                dangerouslySetInnerHTML={{ __html: i.body }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Get in touch</h2>
        <p className="mt-2 text-[var(--color-muted)]">
          Happy to chat about engineering, AI, or if you want to share notes on
          espresso. Fastest is email.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <Mail size={16} />
            {site.email}
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <GithubIcon size={16} /> GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <Link
            href={site.resumePath}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <FileText size={16} /> Resume
          </Link>
        </div>
      </section>
    </div>
  );
}
