'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SUGGESTIONS = [
  { href: '/', label: '~' },
  { href: '/work', label: 'work' },
  { href: '/projects', label: 'projects' },
  { href: '/blog', label: 'blog' },
  { href: '/about', label: 'about' },
];

export default function NotFound() {
  const pathname = usePathname();
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-muted-bg)]">
        <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-2">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <span className="ml-auto font-mono text-xs text-[var(--color-muted)]">404.log</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 whitespace-pre-wrap">
          <span className="text-[var(--color-accent)]">$</span> cat {pathname}
          {'\n'}
          <span className="text-red-500 dark:text-red-400">
            cat: {pathname}: No such file or directory
          </span>
          {'\n\n'}
          <span className="text-[var(--color-accent)]">$</span> ls ~
          {'\n'}
          <span className="text-[var(--color-muted)]">
            {SUGGESTIONS.map((s) => s.label).join('  ')}
          </span>
          {'\n\n'}
          <span className="text-[var(--color-accent)]">$</span>{' '}
          <span className="caret" />
        </pre>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-md border border-[var(--color-border)] px-3 py-1.5 font-mono text-sm transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            cd {s.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
