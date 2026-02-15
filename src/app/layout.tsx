import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FreightFlow - Freight Cost Calculator & Shipment Tracker',
  description: 'Multi-carrier freight cost calculator and shipment tracker for small e-commerce businesses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg-base text-text-primary">
        {children}
      </body>
    </html>
  )
}