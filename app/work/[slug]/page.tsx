import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllWork, getWork } from '@/lib/content';
import { renderMdx } from '@/lib/mdx';

export async function generateStaticParams() {
  const work = await getAllWork();
  return work.map((w) => ({ slug: w.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { frontmatter } = await getWork(slug);
    return {
      title: `${frontmatter.role} · ${frontmatter.company}`,
      description: frontmatter.summary,
    };
  } catch {
    return { title: 'Work' };
  }
}

export default async function WorkRolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let item;
  try {
    item = await getWork(slug);
  } catch {
    notFound();
  }
  const { frontmatter, body } = item;
  const content = await renderMdx(body);

  return (
    <article>
      <header className="border-b border-[var(--color-border)] pb-6">
        <p className="font-mono text-xs tracking-wide text-[var(--color-muted)] uppercase">
          {frontmatter.period} {frontmatter.location ? `· ${frontmatter.location}` : ''}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {frontmatter.role} <span className="text-[var(--color-muted)]">@</span>{' '}
          <span className="text-[var(--color-accent)]">{frontmatter.company}</span>
        </h2>
        <p className="mt-3 text-[var(--color-muted)]">{frontmatter.summary}</p>
        {frontmatter.stack && frontmatter.stack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {frontmatter.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-[var(--color-border)] px-2 py-0.5 font-mono text-[0.7rem] text-[var(--color-muted)]"
              >
                {s}
              </span>
            ))}
          </div>
        )}
        {frontmatter.highlights && frontmatter.highlights.length > 0 && (
          <ul className="mt-5 space-y-1.5 text-sm">
            {frontmatter.highlights.map((h, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-[var(--color-accent)]">▹</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
      </header>
      <div className="prose-sized mt-8 max-w-none">{content}</div>
    </article>
  );
}
