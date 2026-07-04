import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Coinspace — Decentralized Knowledge Economy',
  description: 'The next decentralized Amazon Kindle / Gumroad for knowledge assets in Indonesia. Powered by Sui blockchain.',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='45' fill='%23604cc3'/><circle cx='50' cy='50' r='20' fill='%23ff7f3e'/></svg>",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="noise-overlay">
        {children}
      </body>
    </html>
  )
}
