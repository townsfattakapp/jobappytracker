'use client'

import { SessionProvider } from 'next-auth/react'
import { AdMeasurement } from '../components/AdMeasurement'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <AdMeasurement />
    </SessionProvider>
  )
}
