import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroCard from '@/components/hero-card';
import { getAllWork, getAllProjects } from '@/lib/content';
import { site } from '@/lib/site';

export default async function Home() {
  const [work, projects] = await Promise.all([getAllWork(), getAllProjects()]);
  const featuredProjects = projects.filter((p) => p.frontmatter.featured).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <section className="grid gap-10 md:grid-cols-5 md:items-center">
        <div className="md:col-span-3">
          <p className="text-sm text-[var(--color-accent)]">Hi, I&apos;m Isaac.</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Mechatronics engineering student. Hardware some terms, software others.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--color-muted)]">
            I&apos;m in my second year of mechatronics engineering at Memorial University.
            My last term was a software co-op at{' '}
            <Link
              href="/work/vish"
              className="text-[var(--color-foreground)] underline decoration-[var(--color-accent)]/50 underline-offset-4 hover:decoration-[var(--color-accent)]"
            >
              Vish
            </Link>
            , where I built the AI Try-On feature — Postgres schema, backend, frontend,
            and browser-side face detection. Looking for my next engineering term now.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              See my work <ArrowRight size={16} />
            </Link>
            <Link
              href={site.resumePath}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Resume
            </Link>
            <span className="font-mono text-xs text-[var(--color-muted)]">
              press <kbd className="rounded bg-[var(--color-muted-bg)] px-1.5 py-0.5">⌘K</kbd>{' '}
              anywhere
            </span>
          </div>
        </div>
        <div className="md:col-span-2">
          <HeroCard />
        </div>
      </section>

      {work.length > 0 && (
        <section className="mt-24">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
            <Link
              href="/work"
              className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
            >
              all roles →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {work.map((w) => (
              <Link
                key={w.frontmatter.slug}
                href={`/work/${w.frontmatter.slug}`}
                className="group rounded-xl border border-[var(--color-border)] p-5 transition-colors hover:border-[var(--color-accent)]"
              >
                <p className="font-mono text-xs text-[var(--color-muted)]">
                  {w.frontmatter.period}
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight">
                  {w.frontmatter.role} · {w.frontmatter.company}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{w.frontmatter.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {featuredProjects.length > 0 && (
        <section className="mt-24">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Featured projects</h2>
            <Link
              href="/projects"
              className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
            >
              all projects →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p) => (
              <article
                key={p.frontmatter.slug}
                className="rounded-xl border border-[var(--color-border)] p-5"
              >
                <h3 className="text-lg font-semibold tracking-tight">{p.frontmatter.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{p.frontmatter.summary}</p>
                {p.frontmatter.tags && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.frontmatter.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[var(--color-muted-bg)] px-2 py-0.5 font-mono text-[0.7rem] text-[var(--color-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
