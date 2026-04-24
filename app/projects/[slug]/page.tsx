import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/icons';
import { getAllProjects, getProject } from '@/lib/content';
import { renderMdx } from '@/lib/mdx';

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { frontmatter } = await getProject(slug);
    return { title: frontmatter.title, description: frontmatter.summary };
  } catch {
    return { title: 'Project' };
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let item;
  try {
    item = await getProject(slug);
  } catch {
    notFound();
  }
  const { frontmatter, body } = item;
  const content = await renderMdx(body);

  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
      >
        <ArrowLeft size={14} /> all projects
      </Link>
      <header className="mt-6 border-b border-[var(--color-border)] pb-6">
        <h1 className="text-3xl font-semibold tracking-tight">{frontmatter.title}</h1>
        <p className="mt-3 text-[var(--color-muted)]">{frontmatter.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {frontmatter.year && (
            <span className="font-mono text-xs text-[var(--color-muted)]">
              {frontmatter.year}
            </span>
          )}
          {frontmatter.repo && (
            <a
              href={frontmatter.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              <GithubIcon size={14} /> repo
            </a>
          )}
          {frontmatter.demo && (
            <a
              href={frontmatter.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              <ExternalLink size={14} /> live
            </a>
          )}
        </div>
        {frontmatter.tags && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {frontmatter.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--color-border)] px-2 py-0.5 font-mono text-[0.7rem] text-[var(--color-muted)]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </header>
      <div className="mt-8">{content}</div>
    </article>
  );
}
