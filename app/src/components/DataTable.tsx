import type { Order } from '../data/mock'

const STATUS: Record<Order['status'], string> = {
  paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  refunded: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
}

export function DataTable({ rows }: { rows: Order[] }) {
  return (
    <div className="card overflow-hidden">
      <div className="px-6 py-4 border-b border-ink-100 dark:border-ink-800 flex items-center justify-between">
        <div>
          <div className="text-base font-semibold text-ink-900 dark:text-ink-50">
            Recent orders
          </div>
          <div className="text-xs text-ink-500 dark:text-ink-400">
            Last 5 transactions
          </div>
        </div>
        <button className="btn">View all</button>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-ink-400">
            <th className="px-6 py-3 font-medium">Order</th>
            <th className="px-6 py-3 font-medium">Customer</th>
            <th className="px-6 py-3 font-medium">Product</th>
            <th className="px-6 py-3 font-medium">Amount</th>
            <th className="px-6 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.id}
              className="border-t border-ink-100 dark:border-ink-800"
            >
              <td className="px-6 py-4 font-mono text-xs text-ink-500">{r.id}</td>
              <td className="px-6 py-4">
                <div className="font-medium text-ink-900 dark:text-ink-50">
                  {r.customer}
                </div>
                <div className="text-xs text-ink-500">{r.email}</div>
              </td>
              <td className="px-6 py-4 text-ink-700 dark:text-ink-200">{r.product}</td>
              <td className="px-6 py-4 font-medium text-ink-900 dark:text-ink-50">
                {r.amount}
              </td>
              <td className="px-6 py-4">
                <span
                  className={
                    'inline-flex px-2 py-0.5 rounded-full text-xs font-medium capitalize ' +
                    STATUS[r.status]
                  }
                >
                  {r.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
