import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { getAllPosts, getPost } from '@/lib/content';
import { renderMdx } from '@/lib/mdx';

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { frontmatter } = await getPost(slug);
    return { title: frontmatter.title, description: frontmatter.summary };
  } catch {
    return { title: 'Post' };
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let item;
  try {
    item = await getPost(slug);
  } catch {
    notFound();
  }
  const { frontmatter, body } = item;
  const content = await renderMdx(body);

  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
      >
        <ArrowLeft size={14} /> all posts
      </Link>
      <header className="mt-6 border-b border-[var(--color-border)] pb-6">
        <p className="font-mono text-xs text-[var(--color-muted)]">
          {formatDate(frontmatter.date)}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          {frontmatter.title}
        </h1>
        <p className="mt-3 text-[var(--color-muted)]">{frontmatter.summary}</p>
      </header>
      <div className="mt-8">{content}</div>
    </article>
  );
}
