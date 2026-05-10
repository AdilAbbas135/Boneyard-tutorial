/**
 * CSS-only fallback shapes used by <Skeleton fallback={...}> when no captured
 * bones are available yet (i.e. before the first `npx boneyard-js build`).
 *
 * Once Boneyard captures the real DOM, these are replaced automatically by
 * pixel-perfect bones — that is the upgrade the tutorial demonstrates.
 */

const bone = 'bg-ink-200 dark:bg-ink-800 rounded'

export function BlogCardPlaceholder() {
  return (
    <div className="card overflow-hidden flex flex-col animate-pulse">
      <div className={`w-full h-48 ${bone} rounded-none`} />
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div className={`h-4 w-16 rounded-full ${bone}`} />
        <div className={`h-5 w-3/4 ${bone}`} />
        <div className="space-y-2">
          <div className={`h-3 w-full ${bone}`} />
          <div className={`h-3 w-5/6 ${bone}`} />
        </div>
        <div className="mt-auto flex items-center gap-3 pt-3 border-t border-ink-100 dark:border-ink-800">
          <div className={`h-8 w-8 rounded-full ${bone}`} />
          <div className="flex-1 space-y-1.5">
            <div className={`h-3 w-1/3 ${bone}`} />
            <div className={`h-2.5 w-1/2 ${bone}`} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function StatCardPlaceholder() {
  return (
    <div className="card p-5 flex flex-col gap-3 animate-pulse">
      <div className={`h-3 w-1/3 ${bone}`} />
      <div className={`h-8 w-2/3 ${bone}`} />
      <div className={`h-3 w-1/2 ${bone}`} />
    </div>
  )
}

export function ChartCardPlaceholder() {
  const heights = [38, 56, 48, 78, 68, 84, 96]
  return (
    <div className="card p-6 animate-pulse">
      <div className="flex items-end justify-between mb-6">
        <div className="space-y-2">
          <div className={`h-3 w-20 ${bone}`} />
          <div className={`h-6 w-40 ${bone}`} />
        </div>
        <div className={`h-5 w-14 rounded-full ${bone}`} />
      </div>
      <div className="flex items-end gap-3 h-40">
        {heights.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <div
              className={`w-full ${bone} rounded-t-md rounded-b-none`}
              style={{ height: `${h}%` }}
            />
            <div className={`h-2.5 w-6 ${bone}`} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function DataTablePlaceholder() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="px-6 py-4 border-b border-ink-100 dark:border-ink-800 flex items-center justify-between">
        <div className="space-y-2">
          <div className={`h-4 w-32 ${bone}`} />
          <div className={`h-3 w-24 ${bone}`} />
        </div>
        <div className={`h-8 w-20 rounded-lg ${bone}`} />
      </div>
      <div className="divide-y divide-ink-100 dark:divide-ink-800">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="px-6 py-4 flex items-center gap-6">
            <div className={`h-3 w-12 ${bone}`} />
            <div className="flex-1 space-y-2">
              <div className={`h-3 w-1/3 ${bone}`} />
              <div className={`h-2.5 w-1/4 ${bone}`} />
            </div>
            <div className={`h-3 w-20 ${bone}`} />
            <div className={`h-3 w-12 ${bone}`} />
            <div className={`h-5 w-16 rounded-full ${bone}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
