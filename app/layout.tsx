import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify Abandoned Cart SMS Personalizer',
  description: 'Personalizes abandoned cart SMS based on browsing behavior'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="dc1c65da-6455-404b-b861-29ed944846a9"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
