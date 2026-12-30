import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { RelatedIndex } from './content/related'
import { splitBilingualBody } from './content/postBody'
import { readingMinutes } from './content/readingMinutes'
import { topicOf, type TopicKey } from './content/topics'
import { tagKey } from './content/blogFilters'
import { matchProductPage, type ProductPageKey } from './content/productMatch'
import { postAudience, type PostAudience } from './content/postAudience'
import { toIsoDay } from './content/postDates'

const blogDirectory = path.join(process.cwd(), 'content/blog')

export interface BlogPostMeta {
  slug: string
  title: string
  titleAr: string
  excerpt: string
  excerptAr: string
  date: string
  /**
   * Date of the last substantive edit, as `YYYY-MM-DD`.
   *
   * Optional. When absent we fall back to `date`, which is what the schema did
   * unconditionally before — meaning genuine updates were invisible to Google.
   * Only set this when the content actually changed; Google names artificially
   * refreshed dates as a search-engine-first signal.
   */
  updated?: string
  /**
   * Day the post's facts were last checked, as `YYYY-MM-DD` (frontmatter
   * `reviewed`, used on regulation posts). Shown as "Last reviewed" on the
   * post, and used as dateModified when newer than `updated` / `date`.
   * Undefined when absent or not a real day.
   */
  reviewed?: string
  /**
   * Optional SERP overrides.
   *
   * When absent, the page falls back to `title` / `excerpt` (previous
   * behaviour). Setting these lets whoever plans the content decide exactly
   * what Google shows, instead of the description being a blind 157-character
   * slice of the opening paragraph.
   */
  metaTitle?: string
  metaTitleAr?: string
  metaDescription?: string
  metaDescriptionAr?: string
  /** Target query this post is written for. Editorial reference, not output. */
  primaryKeyword?: string
  author: string
  authorAr: string
  /**
   * Public profile URL for a named human author (LinkedIn, personal site).
   *
   * When present, the article is marked up with schema.org `Person` instead of
   * `Organization`, which is what Google's "Who created it" guidance asks for.
   * Leave unset for house-authored posts and the markup stays `Organization`.
   */
  authorUrl?: string
  /** Job title, e.g. "Head of Operations". Used in Person markup. */
  authorRole?: string
  coverImage: string
  coverImageAlt: string
  coverImageCredit?: string
  coverImageCreditUrl?: string
  category: string
  categoryAr: string
  tags: string[]
  tagsAr: string[]
  /**
   * Optional hand-picked related posts (slugs), shown first in the
   * "Related articles" section. Remaining slots are filled by topic
   * similarity — see lib/content/related.ts.
   */
  related?: string[]
  /**
   * Topic the post is filed under (see lib/content/topics.ts). Derived from
   * the post's subject unless the frontmatter sets `topic` explicitly.
   */
  topic: TopicKey
  /** Which solution's readers the post is for (see lib/content/postAudience.ts). */
  audience: PostAudience
  /** Minutes to read the English article. */
  readingMinutes: number
  /** Minutes to read the Arabic article. */
  readingMinutesAr: number
}

/** A post with its rendered-language bodies (markdown), as read for a post page. */
export interface BlogPost extends BlogPostMeta {
  /** English article body (markdown). */
  content: string
  /** Arabic article body (markdown). */
  contentAr: string
}


/**
 * Maps a post's frontmatter to the metadata every page needs. Single source of
 * truth for defaults, shared by the list and single-post readers.
 */
function toMeta(slug: string, data: Record<string, any>, body: { en: string; ar: string }): BlogPostMeta {
  return {
    slug,
    title: data.title || '',
    titleAr: data.titleAr || data.title || '',
    excerpt: data.excerpt || '',
    excerptAr: data.excerptAr || data.excerpt || '',
    date: data.date || '',
    updated: data.updated || undefined,
    reviewed: toIsoDay(data.reviewed),
    metaTitle: data.metaTitle || undefined,
    metaTitleAr: data.metaTitleAr || undefined,
    metaDescription: data.metaDescription || undefined,
    metaDescriptionAr: data.metaDescriptionAr || undefined,
    primaryKeyword: data.primaryKeyword || undefined,
    authorUrl: data.authorUrl || undefined,
    authorRole: data.authorRole || undefined,
    author: data.author || '',
    authorAr: data.authorAr || data.author || '',
    coverImage: data.coverImage || '/images/blog/default.jpg',
    coverImageAlt: data.coverImageAlt || data.title || '',
    coverImageCredit: data.coverImageCredit || undefined,
    coverImageCreditUrl: data.coverImageCreditUrl || undefined,
    category: data.category || 'General',
    categoryAr: data.categoryAr || data.category || 'عام',
    tags: data.tags || [],
    tagsAr: data.tagsAr || data.tags || [],
    related: Array.isArray(data.related) ? data.related.map(String) : undefined,
    topic: topicOf({
      title: data.title || '',
      excerpt: data.excerpt || '',
      tags: data.tags || [],
      primaryKeyword: data.primaryKeyword,
      topic: data.topic,
      category: data.category,
    }),
    audience: postAudience({
      title: data.title || '',
      excerpt: data.excerpt || '',
      tags: data.tags || [],
      primaryKeyword: data.primaryKeyword,
      audience: data.audience,
    }),
    readingMinutes: readingMinutes(body.en),
    readingMinutesAr: readingMinutes(body.ar),
  }
}

export interface BlogRepository {
  getAllPosts(): BlogPostMeta[]
  getPostBySlug(slug: string): BlogPost | null
  getRelatedPosts(slug: string, limit?: number): BlogPostMeta[]
  getPostsForPage(page: PagePostsQuery): BlogPostMeta[]
}

/** What a page is about, for picking the blog posts shown on it. */
export interface PagePostsQuery {
  /** The page's subject in plain English words (its name, headline and main points). */
  about: string
  /** Only posts for this solution's readers; omit for pages about the whole platform. */
  audience?: PostAudience
  /** Hand-picked slugs shown first, in order. */
  pinned?: string[]
  limit?: number
}

/**
 * Reads posts from a directory of markdown files.
 *
 * Every post is parsed once per directory state and cached. A static build
 * renders each of the ~200 blog pages several times (metadata + page +
 * related posts); without the cache each render re-read and re-parsed every
 * post. The cache key is the file names plus modification times, so adding or
 * editing a post invalidates it — in `next dev` as well as in a build.
 *
 * Takes the directory as a parameter so tests can point it at fixtures.
 */
export function createBlogRepository(directory: string): BlogRepository {
  let cache: { signature: string; posts: BlogPostMeta[]; index: RelatedIndex } | null = null

  function load(): { posts: BlogPostMeta[]; index: RelatedIndex } {
    if (!fs.existsSync(directory)) return { posts: [], index: new RelatedIndex([]) }

    const fileNames = fs.readdirSync(directory).filter((fileName) => fileName.endsWith('.md'))
    const signature = fileNames
      .map((name) => `${name}:${fs.statSync(path.join(directory, name)).mtimeMs}`)
      .join('|')
    if (cache?.signature === signature) return cache

    const posts = fileNames
      .map((fileName) => {
        const slug = fileName.replace(/\.md$/, '')
        const { data, content } = matter(fs.readFileSync(path.join(directory, fileName), 'utf8'))
        return toMeta(slug, data, splitBilingualBody(content))
      })
      .sort((a, b) => (new Date(b.date) > new Date(a.date) ? 1 : -1))

    cache = { signature, posts, index: new RelatedIndex(posts) }
    return cache
  }

  return {
    getAllPosts() {
      // A copy, so callers that sort or filter can't reorder the cache.
      return [...load().posts]
    },

    getPostBySlug(slug) {
      try {
        const fileContents = fs.readFileSync(path.join(directory, `${slug}.md`), 'utf8')
        const { data, content } = matter(fileContents)
        const { en, ar } = splitBilingualBody(content)

        return { ...toMeta(slug, data, { en, ar }), content: en, contentAr: ar }
      } catch {
        return null
      }
    },

    /**
     * The posts a reader of `slug` should see next, best first. Hand-picked
     * `related` slugs come first; the rest are ranked by topic similarity.
     */
    getRelatedPosts(slug, limit = 3) {
      const { posts, index } = load()
      const bySlug = new Map(posts.map((p) => [p.slug, p]))
      const audience = bySlug.get(slug)?.audience
      // Rank against every post, then keep the post's own audience: a barber reading about no-shows gets no lease posts.
      const related = index
        .relatedTo(slug, { limit: posts.length })
        .map((s) => bySlug.get(s))
        .filter((p): p is BlogPostMeta => p !== undefined && p.audience === audience)
        .slice(0, limit)
      // Few posts on a subject yet: fill with the newest of the same audience.
      for (const p of posts) {
        if (related.length >= limit) break
        if (p.slug !== slug && p.audience === audience && !related.includes(p)) related.push(p)
      }
      return related
    },

    /**
     * Posts for a page that is not a post: hand-picked ones first, then the
     * posts closest to the page's subject, then the newest, all for the
     * page's audience. New posts appear on the right pages without editing
     * them. Empty only when the audience has no posts yet.
     */
    getPostsForPage({ about, audience, pinned = [], limit = 3 }) {
      const { posts, index } = load()
      const candidates = audience ? posts.filter((p) => p.audience === audience) : posts
      const allowed = new Set(candidates.map((p) => p.slug))
      const picked = pinned.filter((slug, i) => allowed.has(slug) && pinned.indexOf(slug) === i).slice(0, limit)
      const closest = index.rankForText(about, { limit: limit - picked.length, only: allowed, exclude: new Set(picked) })
      const chosen = [...picked, ...closest]
      // Posts are newest first, so this fills any remaining slots with the newest.
      for (const p of candidates) {
        if (chosen.length >= limit) break
        if (!chosen.includes(p.slug)) chosen.push(p.slug)
      }
      const bySlug = new Map(posts.map((p) => [p.slug, p]))
      return chosen.map((s) => bySlug.get(s)!)
    },
  }
}

const defaultRepository = createBlogRepository(blogDirectory)

export const getAllPosts = (): BlogPostMeta[] => defaultRepository.getAllPosts()
export const getPostBySlug = (slug: string): BlogPost | null => defaultRepository.getPostBySlug(slug)
export const getRelatedPosts = (slug: string, limit?: number): BlogPostMeta[] =>
  defaultRepository.getRelatedPosts(slug, limit)
export const getPostsForPage = (page: PagePostsQuery): BlogPostMeta[] => defaultRepository.getPostsForPage(page)

/**
 * Newest posts whose topic leads to the given product page. For the general
 * `modules` overview this is simply the newest posts of any topic.
 */
export function getPostsForProduct(product: ProductPageKey, limit = 3, audience?: PostAudience): BlogPostMeta[] {
  const posts = getAllPosts().filter((p) => !audience || p.audience === audience)
  const matching = product === 'modules' ? posts : posts.filter((p) => matchProductPage(p) === product)
  return matching.slice(0, limit)
}

/**
 * Every distinct tag with its Arabic label. Tags that differ only in case
 * ("Property Management" / "property management") are listed once, under the
 * first spelling seen.
 */
export function getAllTags(): { en: string; ar: string }[] {
  const tagsMap = new Map<string, { en: string; ar: string }>()

  getAllPosts().forEach((post) => {
    post.tags.forEach((tag, index) => {
      const key = tagKey(tag)
      if (!tagsMap.has(key)) tagsMap.set(key, { en: tag, ar: post.tagsAr[index] || tag })
    })
  })

  return Array.from(tagsMap.values())
}

/** Every post filed under a topic, newest first. */
export function getPostsByTopic(topic: TopicKey): BlogPostMeta[] {
  return getAllPosts().filter((post) => post.topic === topic)
}
