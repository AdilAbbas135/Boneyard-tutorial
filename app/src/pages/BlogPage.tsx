import { blogPosts } from '../data/mock'
import { useDelayedFetch } from '../hooks/useDelayedFetch'
import { useLoadingMode } from '../components/LoadingMode'
import { Loadable } from '../components/Loadable'
import { BlogCard } from '../components/BlogCard'
import { BlogCardPlaceholder } from '../components/Placeholders'

export function BlogPage() {
  const { nonce } = useLoadingMode()
  const { data, isLoading } = useDelayedFetch(blogPosts, 1600, nonce)

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <span className="chip">Step 1 · Wrap real components</span>
        <h1 className="text-3xl font-semibold text-ink-900 dark:text-ink-50">
          The Boneyard Blog
        </h1>
        <p className="text-ink-500 dark:text-ink-400 max-w-2xl">
          Each card below is wrapped in a <code className="font-mono text-xs">&lt;Skeleton&gt;</code>{' '}
          with a unique <code className="font-mono text-xs">name</code>. The CLI captures the
          real DOM at every breakpoint and stores a tiny JSON file per card.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {(data ?? blogPosts).map((post, i) => (
          <Loadable
            key={post.id}
            name={`blog-card-${i}`}
            loading={isLoading}
            fixture={<BlogCard post={post} />}
            placeholder={<BlogCardPlaceholder />}
          >
            <BlogCard post={post} />
          </Loadable>
        ))}
      </div>
    </section>
  )
}
