import type { Metadata } from 'next';
import ProjectFilter from '@/components/project-filter';
import { getAllProjects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Side projects, prototypes, and things Isaac is building.',
};

export default async function ProjectsPage() {
  const items = await getAllProjects();
  const projects = items.map((i) => i.frontmatter);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Side work, prototypes, and things I&apos;m building. Filter by tag, dig into
          whatever piques your interest.
        </p>
      </header>
      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--color-border)] p-8 text-center text-[var(--color-muted)]">
          No projects yet — check back soon.
        </div>
      ) : (
        <ProjectFilter projects={projects} />
      )}
    </div>
  );
}
