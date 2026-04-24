import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Writing on engineering, AI, and the occasional espresso tangent.',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default async function BlogIndex() {
  const posts = await getAllPosts();
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Notes on engineering, AI, and the occasional espresso tangent.
        </p>
      </header>
      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--color-border)] p-8 text-center text-[var(--color-muted)]">
          No posts yet.
        </div>
      ) : (
        <ul className="divide-y divide-[var(--color-border)]">
          {posts.map(({ frontmatter: p }) => (
            <li key={p.slug} className="py-5">
              <Link
                href={`/blog/${p.slug}`}
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-medium transition-colors group-hover:text-[var(--color-accent)]">
                    {p.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">{p.summary}</p>
                </div>
                <time className="flex-shrink-0 font-mono text-xs text-[var(--color-muted)]">
                  {formatDate(p.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
