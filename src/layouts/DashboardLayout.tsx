import type { ReactNode } from 'react'
import { Header } from '../components/common/Header'

export const DashboardLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
    <Header />
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
  </div>
)
