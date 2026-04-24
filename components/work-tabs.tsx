'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface WorkTabItem {
  slug: string;
  company: string;
  role: string;
  period: string;
}

export default function WorkTabs({ items }: { items: WorkTabItem[] }) {
  const pathname = usePathname();
  const activeSlug = pathname.split('/')[2];

  return (
    <nav aria-label="Work experience roles">
      {/* Mobile: horizontal scroll */}
      <div className="md:hidden">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {items.map((item) => {
            const isActive = item.slug === activeSlug;
            return (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className={`flex-shrink-0 rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                    : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                }`}
              >
                {item.company}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Desktop: vertical sidebar */}
      <ul className="hidden space-y-1 md:block">
        {items.map((item) => {
          const isActive = item.slug === activeSlug;
          return (
            <li key={item.slug}>
              <Link
                href={`/work/${item.slug}`}
                className={`block rounded-lg border-l-2 px-4 py-3 transition-colors ${
                  isActive
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/5 text-[var(--color-foreground)]'
                    : 'border-transparent text-[var(--color-muted)] hover:border-[var(--color-accent)]/40 hover:text-[var(--color-foreground)]'
                }`}
              >
                <p className="font-mono text-[0.7rem] tracking-wide uppercase opacity-70">
                  {item.period}
                </p>
                <p className="mt-0.5 font-medium">{item.company}</p>
                <p className="text-xs opacity-70">{item.role}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
