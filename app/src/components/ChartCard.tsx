import type { ChartPoint } from '../data/mock'

export function ChartCard({ data }: { data: ChartPoint[] }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="card p-6">
      <div className="flex items-end justify-between mb-6">
        <div>
          <div className="text-sm text-ink-500 dark:text-ink-400">
            Active users
          </div>
          <div className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Last 7 days
          </div>
        </div>
        <span className="chip">Weekly</span>
      </div>
      <div className="flex items-end gap-3 h-40">
        {data.map((d) => (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-2">
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-accent/40 to-accent"
              style={{ height: `${(d.value / max) * 100}%` }}
            />
            <div className="text-xs text-ink-500 dark:text-ink-400">{d.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
