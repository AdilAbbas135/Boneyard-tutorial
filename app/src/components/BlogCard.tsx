import type { BlogPost } from '../data/mock'

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="card overflow-hidden flex flex-col">
      <img
        src={post.cover}
        alt=""
        className="w-full h-48 object-cover"
        loading="lazy"
      />
      <div className="p-5 flex-1 flex flex-col gap-3">
        <span className="chip self-start">{post.tag}</span>
        <h3 className="text-lg font-semibold leading-snug text-ink-900 dark:text-ink-50">
          {post.title}
        </h3>
        <p className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center gap-3 pt-3 border-t border-ink-100 dark:border-ink-800">
          <img
            src={post.authorAvatar}
            alt=""
            className="h-8 w-8 rounded-full object-cover"
            loading="lazy"
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-ink-800 dark:text-ink-100 truncate">
              {post.author}
            </div>
            <div className="text-xs text-ink-500 dark:text-ink-400">
              {post.publishedAt} · {post.readingTime} min read
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
