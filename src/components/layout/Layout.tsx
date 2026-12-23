import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'

export function Layout() {
  return (
    <div className="min-h-dvh bg-surface flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      {/* The bottom padding clears the fixed BottomNav on small screens. */}
      <footer className="px-4 pt-6 pb-24 lg:pb-6 text-center text-sm text-text-secondary">
        Made by{' '}
        <a href="https://sohab.dev" className="font-medium underline underline-offset-4 hover:text-turmeric">
          Sohab Sk
        </a>
      </footer>
      <BottomNav />
    </div>
  )
}
