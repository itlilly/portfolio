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
    title: 'AI-first interfaces',
    body: 'Watching the design language for AI-native apps still being invented in real time. Loading states, prompt moderation UI, provider/cost transparency — it all feels fresh.',
  },
  {
    title: 'Small, sharp tools',
    body: 'The best software I use weekly is usually ~1000 lines of someone else&apos;s spare-time code. Ripgrep, fzf, bat, caddy. I want to build more things like that.',
  },
  {
    title: 'Coffee, deeply',
    body: 'My home espresso setup is a rabbit hole. Pulls logged in a spreadsheet. Yes, really.',
  },
  {
    title: 'Board sports',
    body: 'Snowboarding in winter, longboarding in summer. Balance > speed.',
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
          I&apos;m a software engineer who likes shipping end-to-end features — the kind
          that cross data model, backend, frontend, and whatever new SDK is relevant
          that week. Lately that&apos;s meant AI-first product work:{' '}
          <Link
            href="/work/vish"
            className="text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
          >
            at Vish
          </Link>{' '}
          I owned the AI Try-On feature from the initial Postgres migration through
          browser-side face detection and watermarked share/export.
        </p>
        <p>
          I tend to prototype in a personal sandbox before committing a risky idea to
          production — it&apos;s how the Vish Try-On feature started, and it&apos;s also how I
          teach myself unfamiliar pieces of a stack. When something ships, I want to
          have seen every edge of it.
        </p>
        <p>
          Outside engineering I read more non-fiction than is healthy, make espresso I
          log in a spreadsheet, and try to spend winters on a snowboard.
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
