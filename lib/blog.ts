import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { MERGED_BLOG_SLUGS } from './merged'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export interface BlogPost {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  keywords: string[]
  image: string
  category: string
  readingTime: string
  content: string
  noindex?: boolean
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return []
  return fs
    .readdirSync(BLOG_DIR)
    .filter(f => f.endsWith('.mdx'))
    .map(f => f.replace('.mdx', ''))
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  return {
    slug,
    title: data.title ?? '',
    description: data.description ?? '',
    publishedAt: data.publishedAt ?? '',
    updatedAt: data.updatedAt ?? '',
    keywords: data.keywords ?? [],
    image: data.image ?? '/og/homepage.jpg',
    category: data.category ?? 'Guide',
    readingTime: data.readingTime ?? '5 min',
    noindex: data.noindex ?? false,
    content,
  }
}

export function getAllPosts(): BlogPost[] {
  return getAllSlugs()
    .map(slug => getPostBySlug(slug))
    .filter((p): p is BlogPost => p !== null && !MERGED_BLOG_SLUGS.has(p.slug))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug)
  if (!current) return []

  const all = getAllPosts().filter(p => p.slug !== currentSlug && !p.noindex)
  const currentKeywords = new Set(current.keywords.map(k => k.toLowerCase()))

  const scored = all.map(post => {
    let score = 0
    for (const kw of post.keywords) {
      if (currentKeywords.has(kw.toLowerCase())) score += 2
    }
    if (post.category === current.category) score += 1
    const slugWords = currentSlug.split('-')
    const postWords = post.slug.split('-')
    for (const w of postWords) {
      if (w.length > 3 && slugWords.includes(w)) score += 0.5
    }
    return { post, score }
  })

  scored.sort((a, b) => b.score - a.score || new Date(b.post.publishedAt).getTime() - new Date(a.post.publishedAt).getTime())

  return scored.slice(0, limit).map(s => s.post)
}
