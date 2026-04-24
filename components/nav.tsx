import Link from 'next/link';
import NavLink from './nav-link';
import ThemeToggle from './theme-toggle';
import { site } from '@/lib/site';

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-sm font-medium"
        >
          <span className="text-[var(--color-accent)]">$</span>
          <span className="transition-colors group-hover:text-[var(--color-accent)]">
            {site.githubHandle}
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <NavLink href="/work">work</NavLink>
          <NavLink href="/projects">projects</NavLink>
          <NavLink href="/blog">blog</NavLink>
          <NavLink href="/about">about</NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
