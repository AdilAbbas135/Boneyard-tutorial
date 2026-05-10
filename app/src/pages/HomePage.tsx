import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <section className="space-y-16">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <span className="chip">Tutorial · boneyard-js</span>
          <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 leading-tight">
            Pixel-perfect skeletons, captured from your real UI.
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 leading-relaxed">
            This tutorial walks through a complete app wired up with{' '}
            <a className="text-accent underline" href="https://boneyard.vercel.app/overview" target="_blank" rel="noreferrer">
              boneyard-js
            </a>
            . Wrap a component, run one CLI command, and ship loading states
            that match your design exactly — no manual measuring.
          </p>
          <div className="flex gap-3">
            <Link to="/blog" className="btn btn-primary">Open the blog demo →</Link>
            <Link to="/dashboard" className="btn">See the dashboard</Link>
          </div>
        </div>

        <Diagram />
      </div>

      <Benefits />

      <Workflow />

      <CodeSnippet />
    </section>
  )
}

function Diagram() {
  return (
    <div className="card p-6 space-y-4">
      <div className="text-xs uppercase tracking-wide text-ink-400">
        How it works
      </div>
      <div className="grid grid-cols-3 gap-3 text-sm">
        <Step n="1" title="Wrap" body="<Skeleton name='...'>" />
        <Step n="2" title="Capture" body="boneyard-js build" />
        <Step n="3" title="Render" body="bones load by name" />
      </div>
      <div className="rounded-xl bg-ink-50 dark:bg-ink-800/40 p-4 font-mono text-xs leading-relaxed text-ink-700 dark:text-ink-200 overflow-x-auto">
        <span className="text-ink-400"># 1. Wrap in dev</span>
        {'\n'}<span className="text-accent">&lt;Skeleton</span> name=<span className="text-emerald-500">"blog-card"</span> loading=<span className="text-emerald-500">{'{isLoading}'}</span><span className="text-accent">&gt;</span>
        {'\n'}  &lt;BlogCard /&gt;
        {'\n'}<span className="text-accent">&lt;/Skeleton&gt;</span>
        {'\n\n'}<span className="text-ink-400"># 2. Snapshot once</span>
        {'\n'}$ npx boneyard-js build
        {'\n\n'}<span className="text-ink-400"># 3. Pre-computed JSON ships in your bundle</span>
        {'\n'}src/bones/blog-card.bones.json
      </div>
    </div>
  )
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-ink-200 dark:border-ink-800 p-3">
      <div className="h-6 w-6 rounded-full bg-accent text-white text-xs grid place-items-center font-semibold">
        {n}
      </div>
      <div className="mt-2 font-semibold text-ink-900 dark:text-ink-50">
        {title}
      </div>
      <div className="text-xs text-ink-500 dark:text-ink-400 font-mono">{body}</div>
    </div>
  )
}

function Benefits() {
  const items = [
    {
      title: 'Zero layout shift',
      body: 'Bones are positioned and sized from the real DOM. The page never jumps when data arrives.',
    },
    {
      title: 'No manual placeholders',
      body: "Stop maintaining a parallel set of skeleton components that drift from the real UI.",
    },
    {
      title: 'Tiny runtime',
      body: '~7.5KB. Bones are static JSON — there is no layout engine running in the browser.',
    },
    {
      title: 'Responsive out of the box',
      body: 'Snapshots are captured at every breakpoint, so the skeleton matches the design at every width.',
    },
    {
      title: 'Framework agnostic',
      body: 'Works with React, Preact, Svelte, Vue, Angular, and React Native.',
    },
    {
      title: 'Incremental builds',
      body: 'Unchanged components are hashed and skipped. Only what changed gets re-captured.',
    },
  ]
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="chip">Why bother?</span>
        <h2 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
          The benefits, in one screen
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((b) => (
          <div key={b.title} className="card p-5">
            <div className="text-base font-semibold text-ink-900 dark:text-ink-50 mb-1">
              {b.title}
            </div>
            <p className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed">
              {b.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Workflow() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <span className="chip">Try it</span>
        <h2 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
          The three loading strategies, side-by-side
        </h2>
        <p className="text-ink-500 dark:text-ink-400 max-w-2xl">
          Use the toggle at the top of the page to swap between{' '}
          <strong>Blank</strong>, <strong>Spinner</strong>, and{' '}
          <strong>Skeleton</strong>. Then click <strong>Reload</strong> on the
          Blog or Dashboard page and feel the difference.
        </p>
      </div>
      <div className="card p-5 text-sm text-ink-600 dark:text-ink-300">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            <strong>Blank</strong> &mdash; the layout pops in. Feels broken.
          </li>
          <li>
            <strong>Spinner</strong> &mdash; better, but the user has no idea
            what is coming.
          </li>
          <li>
            <strong>Skeleton</strong> &mdash; the page is already there in
            outline. Content fades in without shifting anything.
          </li>
        </ul>
      </div>
    </div>
  )
}

function CodeSnippet() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <span className="chip">The whole API</span>
        <h2 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
          Two lines in your component
        </h2>
        <p className="text-ink-500 dark:text-ink-400 max-w-2xl">
          You wrap. Boneyard does the rest. The <code className="font-mono text-xs">fixture</code> prop
          is what the CLI captures during a build — useful when the real
          component can&apos;t render without data or auth.
        </p>
      </div>
      <pre className="card p-5 overflow-x-auto text-xs font-mono leading-relaxed text-ink-700 dark:text-ink-200">{`import { Skeleton } from 'boneyard-js/react'

export function BlogPage() {
  const { data, isLoading } = useFetch('/api/posts')

  return data.map((post, i) => (
    <Skeleton
      key={post.id}
      name={\`blog-card-\${i}\`}
      loading={isLoading}
      fixture={<BlogCard post={mock} />}
    >
      <BlogCard post={post} />
    </Skeleton>
  ))
}`}</pre>
    </div>
  )
}
