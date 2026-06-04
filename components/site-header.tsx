import Link from 'next/link'

const navItems = [
  { href: '/', label: '首页' },
  { href: '/detect', label: '检测上传' },
  { href: '/dashboard', label: '用户中心' },
  { href: '/reports/1001', label: '报告' },
  { href: '/admin', label: '后台' }
]

export default function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="港港跨境首页">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-gold to-ember text-lg font-black text-ink shadow-glow">G</span>
          <span>
            <span className="block text-base font-bold tracking-wide text-white">港港跨境</span>
            <span className="block text-xs text-slate-400">IP Risk Command</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/auth" className="hidden rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-gold/60 hover:text-gold sm:inline-flex">登录</Link>
          <Link href="/detect" className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink shadow-glow transition hover:bg-amber-300">快速上传检测</Link>
        </div>
      </div>
      <nav className="border-t border-white/10 px-5 pb-3 md:hidden" aria-label="移动端导航">
        <div className="flex gap-2 overflow-x-auto text-sm text-slate-300">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="shrink-0 rounded-full border border-white/10 px-3 py-1.5">{item.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
