import { getRiskMeta } from '@/lib/risk'
import type { RiskLevel } from '@/types/domain'

export default function RiskSummary({ riskLevel, riskScore, title, summary }: { riskLevel: RiskLevel; riskScore: number; title: string; summary: string }) {
  const meta = getRiskMeta(riskLevel)
  return <section className="rounded-[2rem] border border-white/10 bg-panel/80 p-7 shadow-2xl md:p-10"><div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center"><div className="rounded-[1.5rem] border border-gold/25 bg-ink-2 p-7 text-center"><div className="text-sm font-bold text-slate-400">总体风险</div><div className="mt-4 text-7xl font-black text-gold">{riskScore}</div><div className="mt-3 rounded-full px-4 py-2 text-sm font-bold" style={{ color: meta.color, background: `${meta.color}20` }}>{meta.label}</div></div><div><h1 className="text-3xl font-black text-white md:text-5xl">{title}</h1><p className="mt-5 text-base leading-8 text-slate-300">{summary}</p></div></div></section>
}
