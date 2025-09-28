import './globals.css'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { store } from '@/store/store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import GlobalComponents from '@/components/GlobalComponents'
import { Button } from '@/components/ui/button'

const queryClient = new QueryClient()

export const metadata = {
  title: 'Axiom Trade - Token Table (Scaffold)',
  description: 'Starter scaffold for the token trading table assignment',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <div className="min-h-screen bg-slate-50 text-slate-900">
              <header className="p-4 border-b bg-white shadow-sm flex justify-between items-center">
                <div className="max-w-6xl">Axiom Trade — Token Table (Scaffold)</div>
                <Button size="sm" variant="default">Demo Button</Button>
              </header>
              <main className="max-w-6xl mx-auto p-4">{children}</main>
            </div>
            <GlobalComponents />
          </QueryClientProvider>
        </Provider>
      </body>
    </html>
  )
}
