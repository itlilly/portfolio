import type { MetadataRoute } from 'next';
import { getAllWork, getAllProjects, getAllPosts } from '@/lib/content';
import { site } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [work, projects, posts] = await Promise.all([
    getAllWork(),
    getAllProjects(),
    getAllPosts(),
  ]);

  const staticPages = ['', '/work', '/projects', '/blog', '/about'];
  const now = new Date();

  return [
    ...staticPages.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
    })),
    ...work.map((w) => ({
      url: `${site.url}/work/${w.frontmatter.slug}`,
      lastModified: now,
    })),
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.frontmatter.slug}`,
      lastModified: now,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.frontmatter.slug}`,
      lastModified: new Date(p.frontmatter.date),
    })),
  ];
}
