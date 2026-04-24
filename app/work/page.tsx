import { redirect } from 'next/navigation';
import { getAllWork } from '@/lib/content';

export default async function WorkIndex() {
  const work = await getAllWork();
  if (work.length > 0) {
    redirect(`/work/${work[0].frontmatter.slug}`);
  }
  return (
    <div className="rounded-lg border border-dashed border-[var(--color-border)] p-8 text-center text-[var(--color-muted)]">
      No work entries yet.
    </div>
  );
}
