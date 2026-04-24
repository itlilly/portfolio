import WorkTabs from '@/components/work-tabs';
import { getAllWork } from '@/lib/content';

export default async function WorkLayout({ children }: { children: React.ReactNode }) {
  const work = await getAllWork();
  const items = work.map((w) => ({
    slug: w.frontmatter.slug,
    company: w.frontmatter.company,
    role: w.frontmatter.role,
    period: w.frontmatter.period,
  }));

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">Work experience</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Roles and co-ops. Click a tab to dig in.
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
        <aside>
          <WorkTabs items={items} />
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
