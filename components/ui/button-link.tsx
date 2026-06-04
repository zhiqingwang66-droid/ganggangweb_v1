import Link from 'next/link'

interface ButtonLinkProps {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
}

export default function ButtonLink({ href, children, variant = 'primary' }: ButtonLinkProps) {
  const className = variant === 'primary'
    ? 'inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink shadow-glow transition hover:bg-amber-300'
    : 'inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-slate-100 transition hover:border-gold/70 hover:text-gold'
  return <Link href={href} className={className}>{children}</Link>
}
