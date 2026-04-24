'use client';

import { useMemo, useState } from 'react';
import ProjectCard from './project-card';
import type { ProjectFrontmatter } from '@/lib/content';

export default function ProjectFilter({ projects }: { projects: ProjectFrontmatter[] }) {
  const allTags = useMemo(() => {
    const s = new Set<string>();
    for (const p of projects) (p.tags ?? []).forEach((t) => s.add(t));
    return Array.from(s).sort();
  }, [projects]);

  const [active, setActive] = useState<string | null>(null);

  const filtered = active
    ? projects.filter((p) => p.tags?.includes(active))
    : projects;

  return (
    <>
      {allTags.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActive(null)}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
              active === null
                ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-accent)]'
            }`}
          >
            all
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t === active ? null : t)}
              className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                active === t
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                  : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-accent)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
