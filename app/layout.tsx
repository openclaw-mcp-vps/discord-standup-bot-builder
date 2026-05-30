import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'StandupBot — Build Custom Discord Standup Bots Without Code',
  description: 'Visual builder for Discord bots that run daily standups, track team progress, and send summaries. For engineering managers and team leads.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8eeaa3db-4eb4-4dd3-8fe6-cfb7dd5643d6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
