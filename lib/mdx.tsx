import { compileMDX } from 'next-mdx-remote/rsc';
import type { MDXComponents } from 'mdx/types';
import { codeToHtml } from 'shiki';
import PrCard from '@/components/pr-card';
import Callout from '@/components/callout';

async function Code({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const lang = className?.replace('language-', '') ?? 'plaintext';
  const source = String(children ?? '').replace(/\n$/, '');
  const html = await codeToHtml(source, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
  });
  return (
    <div
      className="overflow-x-auto rounded-lg border border-zinc-200 text-sm dark:border-zinc-800 [&>pre]:p-4"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

const mdxComponents: MDXComponents = {
  PrCard,
  Callout,
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children, ...rest }) => {
    if (className) {
      return <Code className={className}>{children}</Code>;
    }
    return (
      <code
        className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-zinc-800"
        {...rest}
      >
        {children}
      </code>
    );
  },
  h1: (props) => <h1 className="mt-10 mb-4 text-3xl font-semibold tracking-tight" {...props} />,
  h2: (props) => (
    <h2
      className="mt-10 mb-3 border-b border-zinc-200 pb-1 text-2xl font-semibold tracking-tight dark:border-zinc-800"
      {...props}
    />
  ),
  h3: (props) => <h3 className="mt-8 mb-2 text-xl font-semibold tracking-tight" {...props} />,
  p: (props) => <p className="my-4 leading-7" {...props} />,
  ul: (props) => <ul className="my-4 list-disc space-y-1 pl-6" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-1 pl-6" {...props} />,
  a: (props) => (
    <a
      className="text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 transition-colors hover:decoration-[var(--color-accent)]"
      target={props.href?.startsWith('http') ? '_blank' : undefined}
      rel={props.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-4 border-[var(--color-accent)]/40 pl-4 text-zinc-600 italic dark:text-zinc-400"
      {...props}
    />
  ),
  hr: (props) => <hr className="my-10 border-zinc-200 dark:border-zinc-800" {...props} />,
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-zinc-300 px-3 py-2 font-semibold dark:border-zinc-700"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-800" {...props} />
  ),
};

export async function renderMdx(source: string) {
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: { parseFrontmatter: false },
  });
  return content;
}
