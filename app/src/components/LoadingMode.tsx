import { createContext, useContext, useState, type ReactNode } from 'react'

export type Mode = 'blank' | 'spinner' | 'skeleton'

type Ctx = {
  mode: Mode
  setMode: (m: Mode) => void
  nonce: number
  reload: () => void
}

const LoadingModeCtx = createContext<Ctx | null>(null)

export function LoadingModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('skeleton')
  const [nonce, setNonce] = useState(0)
  const reload = () => setNonce((n) => n + 1)
  return (
    <LoadingModeCtx.Provider value={{ mode, setMode, nonce, reload }}>
      {children}
    </LoadingModeCtx.Provider>
  )
}

export function useLoadingMode() {
  const ctx = useContext(LoadingModeCtx)
  if (!ctx) throw new Error('useLoadingMode must be used inside LoadingModeProvider')
  return ctx
}
