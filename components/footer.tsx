import Link from 'next/link';
import { Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[var(--color-muted)]">
            <span className="text-[var(--color-accent)]">//</span> {site.now}
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            © {new Date().getFullYear()} {site.name}. Built with Next.js + shipped on Vercel.
          </p>
        </div>
        <div className="flex items-center gap-4 text-[var(--color-muted)]">
          <a
            href={site.github}
            aria-label="GitHub"
            className="transition-colors hover:text-[var(--color-accent)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={site.linkedin}
            aria-label="LinkedIn"
            className="transition-colors hover:text-[var(--color-accent)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            <Mail size={18} />
          </a>
          <Link
            href={site.resumePath}
            aria-label="Resume"
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            <FileText size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
