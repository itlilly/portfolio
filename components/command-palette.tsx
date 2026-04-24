'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import {
  Briefcase,
  FolderGit2,
  BookOpen,
  User,
  FileText,
  Mail,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { site } from '@/lib/site';

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        if (
          document.activeElement?.tagName === 'INPUT' ||
          document.activeElement?.tagName === 'TEXTAREA'
        ) {
          return;
        }
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const go = (href: string, external = false) => {
    setOpen(false);
    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      router.push(href);
    }
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      className="fixed inset-0 z-50 grid place-items-start justify-items-center pt-24 data-[state=closed]:pointer-events-none"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div className="relative w-[min(90vw,36rem)] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] shadow-2xl">
        <Command.Input
          placeholder="Jump to…"
          className="w-full border-b border-[var(--color-border)] bg-transparent px-4 py-3 text-sm outline-none placeholder:text-[var(--color-muted)]"
        />
        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-[var(--color-muted)]">
            Nothing found.
          </Command.Empty>
          <Command.Group
            heading="Navigate"
            className="px-2 py-1 text-xs text-[var(--color-muted)]"
          >
            <PaletteItem icon={Briefcase} label="Work experience" onSelect={() => go('/work')} />
            <PaletteItem icon={FolderGit2} label="Projects" onSelect={() => go('/projects')} />
            <PaletteItem icon={BookOpen} label="Blog" onSelect={() => go('/blog')} />
            <PaletteItem icon={User} label="About" onSelect={() => go('/about')} />
            <PaletteItem
              icon={FileText}
              label="Resume (PDF)"
              onSelect={() => go(site.resumePath)}
            />
          </Command.Group>
          <Command.Group
            heading="Connect"
            className="px-2 py-1 text-xs text-[var(--color-muted)]"
          >
            <PaletteItem
              icon={GithubIcon}
              label={`GitHub · @${site.githubHandle}`}
              onSelect={() => go(site.github, true)}
            />
            <PaletteItem
              icon={LinkedinIcon}
              label="LinkedIn"
              onSelect={() => go(site.linkedin, true)}
            />
            <PaletteItem
              icon={Mail}
              label={site.email}
              onSelect={() => go(`mailto:${site.email}`, true)}
            />
          </Command.Group>
        </Command.List>
        <div className="flex items-center justify-between border-t border-[var(--color-border)] px-4 py-2 font-mono text-[0.7rem] text-[var(--color-muted)]">
          <span>
            <kbd className="rounded bg-[var(--color-muted-bg)] px-1.5 py-0.5">⌘K</kbd> to open
          </span>
          <span>
            <kbd className="rounded bg-[var(--color-muted-bg)] px-1.5 py-0.5">↵</kbd> to select
          </span>
        </div>
      </div>
    </Command.Dialog>
  );
}

function PaletteItem({
  icon: Icon,
  label,
  onSelect,
}: {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-[var(--color-foreground)] data-[selected=true]:bg-[var(--color-accent)]/10 data-[selected=true]:text-[var(--color-accent)]"
    >
      <Icon size={16} />
      <span>{label}</span>
    </Command.Item>
  );
}
