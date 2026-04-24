import { ExternalLink, GitPullRequest } from 'lucide-react';

interface PrCardProps {
  number: number;
  title: string;
  merged?: string;
  url?: string;
  note?: string;
  children?: React.ReactNode;
}

export default function PrCard({ number, title, merged, url, note, children }: PrCardProps) {
  const Wrapper = url ? 'a' : 'div';
  const wrapperProps = url
    ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
    : {};
  return (
    <Wrapper
      {...wrapperProps}
      className="group my-4 block rounded-lg border border-[var(--color-border)] p-4 transition-colors hover:border-[var(--color-accent)]"
    >
      <div className="flex items-start gap-3">
        <GitPullRequest
          size={16}
          className="mt-1 flex-shrink-0 text-[var(--color-accent)]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-mono text-sm font-medium">#{number}</span>
            <span className="font-medium">{title}</span>
            {merged && (
              <span className="font-mono text-xs text-[var(--color-muted)]">
                merged {merged}
              </span>
            )}
            {url && (
              <ExternalLink
                size={12}
                className="ml-auto text-[var(--color-muted)] opacity-0 transition-opacity group-hover:opacity-100"
              />
            )}
          </div>
          {note && (
            <p className="mt-1 text-xs text-[var(--color-muted)] italic">{note}</p>
          )}
          {children && (
            <div className="mt-2 text-sm text-[var(--color-muted)]">{children}</div>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
