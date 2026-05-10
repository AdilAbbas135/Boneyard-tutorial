import { chart, orders, stats } from '../data/mock'
import { useDelayedFetch } from '../hooks/useDelayedFetch'
import { useLoadingMode } from '../components/LoadingMode'
import { Loadable } from '../components/Loadable'
import { StatCard } from '../components/StatCard'
import { ChartCard } from '../components/ChartCard'
import { DataTable } from '../components/DataTable'
import {
  StatCardPlaceholder,
  ChartCardPlaceholder,
  DataTablePlaceholder,
} from '../components/Placeholders'

export function DashboardPage() {
  const { nonce } = useLoadingMode()

  const statsQuery = useDelayedFetch(stats, 900, nonce)
  const chartQuery = useDelayedFetch(chart, 1500, nonce)
  const ordersQuery = useDelayedFetch(orders, 2000, nonce)

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <span className="chip">Step 2 · Different widgets, different bones</span>
        <h1 className="text-3xl font-semibold text-ink-900 dark:text-ink-50">
          Dashboard
        </h1>
        <p className="text-ink-500 dark:text-ink-400 max-w-2xl">
          Each section loads at its own pace. Without skeletons the page jumps
          three times. With Boneyard, the layout stays put while data streams in.
        </p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Loadable
            key={s.id}
            name={`stat-card-${i}`}
            loading={statsQuery.isLoading}
            fixture={<StatCard stat={s} />}
            placeholder={<StatCardPlaceholder />}
          >
            <StatCard stat={(statsQuery.data ?? stats)[i]} />
          </Loadable>
        ))}
      </div>

      <Loadable
        name="chart-card"
        loading={chartQuery.isLoading}
        fixture={<ChartCard data={chart} />}
        placeholder={<ChartCardPlaceholder />}
      >
        <ChartCard data={chartQuery.data ?? chart} />
      </Loadable>

      <Loadable
        name="orders-table"
        loading={ordersQuery.isLoading}
        fixture={<DataTable rows={orders} />}
        placeholder={<DataTablePlaceholder />}
      >
        <DataTable rows={ordersQuery.data ?? orders} />
      </Loadable>
    </section>
  )
}
