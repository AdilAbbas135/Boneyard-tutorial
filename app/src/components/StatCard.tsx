import type { Stat } from '../data/mock'

export function StatCard({ stat }: { stat: Stat }) {
  const up = stat.trend === 'up'
  return (
    <div className="card p-5 flex flex-col gap-2">
      <div className="text-sm text-ink-500 dark:text-ink-400">{stat.label}</div>
      <div className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
        {stat.value}
      </div>
      <div
        className={
          'inline-flex items-center gap-1 text-xs font-medium ' +
          (up ? 'text-emerald-600' : 'text-rose-600')
        }
      >
        <span>{up ? '▲' : '▼'}</span>
        <span>{stat.delta}</span>
        <span className="text-ink-400 font-normal">vs last week</span>
      </div>
    </div>
  )
}
