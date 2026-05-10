import { useEffect, useState } from 'react'

/**
 * Pretends to fetch `value` after `delayMs`.
 * Re-runs when the `nonce` changes — used by the "Reload" button to
 * demo skeletons over and over without a real backend.
 */
export function useDelayedFetch<T>(value: T, delayMs: number, nonce = 0) {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setData(null)
    const id = window.setTimeout(() => {
      if (!cancelled) {
        setData(value)
        setLoading(false)
      }
    }, delayMs)
    return () => {
      cancelled = true
      window.clearTimeout(id)
    }
  }, [value, delayMs, nonce])

  return { data, isLoading }
}
