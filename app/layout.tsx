import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "7's Personal Report",
  description: '7的个人报告系统 - 日报/周报/月报',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-white text-gray-900 min-h-screen">
        {children}
      </body>
    </html>
  )
}
