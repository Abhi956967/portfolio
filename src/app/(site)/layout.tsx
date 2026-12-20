import type React from 'react'
import '@/styles/globals.css'

export const metadata = {
  title: 'Abhishek Maurya · AI/ML · Forward Deployed Engineer',
  description: 'Voice agents, RAG, automation and evals, built and run in production.',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
