import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FleetCopilots Customer Portal',
  description: 'Track your shipments and access delivery information',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
