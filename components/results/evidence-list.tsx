'use client'

import Image from 'next/image'
import { useState } from 'react'
import { formatPercent } from '@/lib/risk'
import type { EvidenceItem } from '@/types/domain'

export default function EvidenceList({ evidence }: { evidence: EvidenceItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null)
  if (evidence.length === 0) return <div className="rounded-3xl border border-white/10 bg-panel/70 p-8 text-center text-slate-400">未发现疑似侵权</div>
  return <section className="space-y-4" aria-label="命中证据列表">{evidence.map((item) => { const isOpen = openId === item.id; return <article key={item.id} className="overflow-hidden rounded-3xl border border-white/10 bg-panel/75"><button type="button" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : item.id)} className="flex w-full flex-col gap-4 p-6 text-left transition hover:bg-white/[0.04] md:flex-row md:items-center md:justify-between"><span><span className="block text-lg font-bold text-white">{item.matched}</span><span className="mt-1 block text-sm text-slate-400">来源：{item.source}</span></span><span className="rounded-full bg-gold/15 px-4 py-2 text-sm font-bold text-gold">相似度 {formatPercent(item.similarity)}</span></button>{isOpen ? <div className="border-t border-white/10 p-6"><div className="grid gap-5 md:grid-cols-[160px_1fr]"><Image src={item.imageUrl} alt={`${item.matched} evidence`} width={320} height={220} className="h-36 w-full rounded-2xl border border-gold/20 bg-ink-2 object-cover" /><p className="text-sm leading-7 text-slate-300">{item.description}</p></div></div> : null}</article> })}</section>
}
