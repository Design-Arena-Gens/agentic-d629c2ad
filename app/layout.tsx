import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Soccer Prediction Agent',
  description: 'Advanced AI-powered soccer match predictions with score forecasts and detailed analysis',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen">
        {children}
      </body>
    </html>
  )
}
