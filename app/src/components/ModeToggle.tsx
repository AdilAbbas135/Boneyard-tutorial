import { useLoadingMode, type Mode } from './LoadingMode'

const options: { value: Mode; label: string; hint: string }[] = [
  { value: 'blank', label: 'Blank', hint: 'No placeholder at all' },
  { value: 'spinner', label: 'Spinner', hint: 'Classic spinner' },
  { value: 'skeleton', label: 'Skeleton', hint: 'Boneyard bones' },
]

export function ModeToggle() {
  const { mode, setMode, reload } = useLoadingMode()
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex p-1 rounded-xl bg-ink-100 dark:bg-ink-800">
        {options.map((o) => {
          const active = mode === o.value
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => setMode(o.value)}
              title={o.hint}
              className={
                'px-3 py-1.5 text-sm font-medium rounded-lg transition ' +
                (active
                  ? 'bg-white dark:bg-ink-950 text-ink-900 dark:text-ink-50 shadow-card'
                  : 'text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-100')
              }
            >
              {o.label}
            </button>
          )
        })}
      </div>
      <button type="button" onClick={reload} className="btn btn-primary">
        <ArrowPathIcon /> Reload
      </button>
      <p className="text-sm text-ink-500 dark:text-ink-400">
        Toggle to compare what your users see while data loads.
      </p>
    </div>
  )
}

function ArrowPathIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 3v5h-5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 21v-5h5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
