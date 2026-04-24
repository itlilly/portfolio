'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
  return (
    <Link
      href={href}
      className={`relative text-sm transition-colors ${
        isActive
          ? 'text-[var(--color-foreground)]'
          : 'text-[var(--color-muted)] hover:text-[var(--color-foreground)]'
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute -bottom-1 left-0 h-px w-full bg-[var(--color-accent)]" />
      )}
    </Link>
  );
}
