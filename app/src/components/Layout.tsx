import { NavLink, Outlet } from 'react-router-dom'
import { ModeToggle } from './ModeToggle'

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-ink-200 dark:border-ink-800 bg-white/80 dark:bg-ink-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <div className="font-semibold text-ink-900 dark:text-ink-50 leading-tight">
                Boneyard Tutorial
              </div>
              <div className="text-xs text-ink-500 dark:text-ink-400 leading-tight">
                Pixel-perfect skeletons from your real UI
              </div>
            </div>
          </div>
          <nav className="flex items-center gap-1">
            <NavItem to="/">Overview</NavItem>
            <NavItem to="/blog">Blog</NavItem>
            <NavItem to="/dashboard">Dashboard</NavItem>
          </nav>
        </div>
      </header>

      <div className="border-b border-ink-200 dark:border-ink-800 bg-ink-50/60 dark:bg-ink-900/40">
        <div className="max-w-6xl mx-auto px-6 py-3">
          <ModeToggle />
        </div>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-ink-200 dark:border-ink-800 py-6 text-center text-xs text-ink-400">
        Built with{' '}
        <a
          className="underline hover:text-accent"
          href="https://boneyard.vercel.app/overview"
          target="_blank"
          rel="noreferrer"
        >
          boneyard-js
        </a>{' '}
        — pixel-perfect skeletons captured from real DOM.
      </footer>
    </div>
  )
}

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        'px-3 py-1.5 rounded-lg text-sm font-medium transition ' +
        (isActive
          ? 'bg-ink-100 text-ink-900 dark:bg-ink-800 dark:text-ink-50'
          : 'text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-100')
      }
    >
      {children}
    </NavLink>
  )
}

function Logo() {
  return (
    <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent to-accent-soft text-white grid place-items-center font-bold">
      B
    </div>
  )
}
