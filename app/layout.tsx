import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '港港跨境 IP 风险检测',
  description: '跨境电商知识产权侵权预警网页端系统'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
