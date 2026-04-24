import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { site } from '@/lib/site';

export default function HeroCard() {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-muted-bg)] p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)]/15 text-lg font-semibold tracking-tight text-[var(--color-accent)]">
          IL
        </div>
        <div>
          <p className="text-base font-semibold tracking-tight">{site.name}</p>
          <p className="text-sm text-[var(--color-muted)]">{site.role}</p>
        </div>
      </div>

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex items-center gap-2 text-[var(--color-muted)]">
          <MapPin size={14} className="shrink-0" />
          <span>{site.location}</span>
        </div>
        <div className="text-[var(--color-muted)]">
          <span className="text-[var(--color-foreground)]">Memorial University</span> · B.Eng
          Mechatronics
        </div>
      </dl>

      <div className="mt-5 flex items-center gap-2 rounded-md border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-sm">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="text-[var(--color-foreground)]">Available for Fall 2026 co-op</span>
      </div>

      <div className="mt-5 flex items-center gap-1 border-t border-[var(--color-border)] pt-4">
        <Link
          href={site.github}
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md p-2 text-[var(--color-muted)] transition-colors hover:bg-[var(--color-background)] hover:text-[var(--color-foreground)]"
        >
          <GithubIcon size={16} />
        </Link>
        <Link
          href={site.linkedin}
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md p-2 text-[var(--color-muted)] transition-colors hover:bg-[var(--color-background)] hover:text-[var(--color-foreground)]"
        >
          <LinkedinIcon size={16} />
        </Link>
        <Link
          href={`mailto:${site.email}`}
          aria-label="Email"
          className="rounded-md p-2 text-[var(--color-muted)] transition-colors hover:bg-[var(--color-background)] hover:text-[var(--color-foreground)]"
        >
          <Mail size={16} />
        </Link>
      </div>
    </div>
  );
}
