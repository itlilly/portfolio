import Link from 'next/link';
import { ExternalLink, Star } from 'lucide-react';
import { GithubIcon } from './icons';
import type { ProjectFrontmatter } from '@/lib/content';

export default function ProjectCard({ project }: { project: ProjectFrontmatter }) {
  return (
    <article className="group relative flex flex-col rounded-xl border border-[var(--color-border)] p-5 transition-colors hover:border-[var(--color-accent)]">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/projects/${project.slug}`}
          className="text-lg font-semibold tracking-tight transition-colors group-hover:text-[var(--color-accent)]"
        >
          {project.title}
        </Link>
        <div className="flex items-center gap-2 text-[var(--color-muted)]">
          {project.featured && (
            <Star
              size={14}
              className="fill-[var(--color-accent)] text-[var(--color-accent)]"
            />
          )}
          {project.repo && (
            <a
              href={project.repo}
              aria-label="Repository"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-accent)]"
            >
              <GithubIcon size={16} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              aria-label="Live demo"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-accent)]"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
      <p className="mt-2 text-sm text-[var(--color-muted)]">{project.summary}</p>
      <div className="mt-auto pt-4">
        {project.tags && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[var(--color-muted-bg)] px-2 py-0.5 font-mono text-[0.7rem] text-[var(--color-muted)]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
