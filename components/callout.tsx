export default function Callout({
  type = 'info',
  children,
}: {
  type?: 'info' | 'warn' | 'success';
  children: React.ReactNode;
}) {
  const color =
    type === 'warn'
      ? 'border-amber-500/40 bg-amber-500/5 text-amber-900 dark:text-amber-200'
      : type === 'success'
        ? 'border-emerald-500/40 bg-emerald-500/5 text-emerald-900 dark:text-emerald-200'
        : 'border-[var(--color-accent)]/40 bg-[var(--color-accent)]/5';
  return (
    <div className={`my-6 rounded-lg border px-4 py-3 text-sm ${color}`}>{children}</div>
  );
}
