import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_ROOT = path.join(process.cwd(), 'content');

export type ContentType = 'work' | 'projects' | 'posts';

export interface WorkFrontmatter {
  slug: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  stack?: string[];
  highlights?: string[];
  order: number;
  accent?: string;
}

export interface ProjectFrontmatter {
  slug: string;
  title: string;
  summary: string;
  tags?: string[];
  repo?: string;
  demo?: string;
  year?: string;
  featured?: boolean;
  order?: number;
}

export interface PostFrontmatter {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags?: string[];
  draft?: boolean;
}

export interface ContentItem<T> {
  frontmatter: T;
  body: string;
}

async function readMdxFile<T>(type: ContentType, slug: string): Promise<ContentItem<T>> {
  const filePath = path.join(CONTENT_ROOT, type, `${slug}.mdx`);
  const raw = await readFile(filePath, 'utf8');
  const { data, content } = matter(raw);
  return { frontmatter: data as T, body: content };
}

async function listSlugs(type: ContentType): Promise<string[]> {
  const dir = path.join(CONTENT_ROOT, type);
  try {
    const files = await readdir(dir);
    return files.filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, ''));
  } catch {
    return [];
  }
}

export async function getWork(slug: string) {
  return readMdxFile<WorkFrontmatter>('work', slug);
}

export async function getAllWork() {
  const slugs = await listSlugs('work');
  const items = await Promise.all(slugs.map((s) => getWork(s)));
  return items.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

export async function getProject(slug: string) {
  return readMdxFile<ProjectFrontmatter>('projects', slug);
}

export async function getAllProjects() {
  const slugs = await listSlugs('projects');
  const items = await Promise.all(slugs.map((s) => getProject(s)));
  return items.sort((a, b) => {
    if (a.frontmatter.featured !== b.frontmatter.featured) {
      return a.frontmatter.featured ? -1 : 1;
    }
    return (a.frontmatter.order ?? 999) - (b.frontmatter.order ?? 999);
  });
}

export async function getPost(slug: string) {
  return readMdxFile<PostFrontmatter>('posts', slug);
}

export async function getAllPosts() {
  const slugs = await listSlugs('posts');
  const items = await Promise.all(slugs.map((s) => getPost(s)));
  return items
    .filter((p) => !p.frontmatter.draft)
    .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
}
