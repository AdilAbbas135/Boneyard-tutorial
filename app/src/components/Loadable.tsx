import type { ReactNode } from 'react'
import { Skeleton } from 'boneyard-js/react'
import { useLoadingMode } from './LoadingMode'

type Props = {
  /** Unique name — the CLI uses this to write `<name>.bones.json`. */
  name: string
  loading: boolean
  /** Real content. */
  children: ReactNode
  /** Optional mock for the CLI to capture when the page is auth-gated or data-driven. */
  fixture?: ReactNode
  /**
   * Shape to display while Boneyard has not yet captured bones for this name
   * (e.g. before the first `npx boneyard-js build`). Once bones exist, they
   * automatically replace this fallback.
   */
  placeholder?: ReactNode
  className?: string
}

/**
 * Single wrapper that switches between three loading strategies so the
 * tutorial can A/B them side-by-side:
 *
 *   - blank:    show nothing (the "do nothing" baseline)
 *   - spinner:  the traditional spinner-in-a-box
 *   - skeleton: Boneyard's pixel-perfect bone screen
 *
 * In a real app you would just use <Skeleton> directly.
 */
export function Loadable({
  name,
  loading,
  children,
  fixture,
  placeholder,
  className,
}: Props) {
  const { mode } = useLoadingMode()

  if (!loading) return <div className={className}>{children}</div>

  if (mode === 'blank') {
    return <div className={className} aria-busy="true" />
  }

  if (mode === 'spinner') {
    return (
      <div
        className={
          'flex items-center justify-center min-h-[160px] ' + (className ?? '')
        }
        aria-busy="true"
      >
        <span className="inline-block h-6 w-6 rounded-full border-2 border-ink-300 border-t-accent animate-spin" />
      </div>
    )
  }

  return (
    <Skeleton
      name={name}
      loading={loading}
      fixture={fixture}
      fallback={placeholder}
      className={className}
    >
      {children}
    </Skeleton>
  )
}
