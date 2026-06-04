'use client'

import { useState } from 'react'
import { downloadReportUrl } from '@/lib/api'

export default function ReportActions({ jobId }: { jobId: string }) {
  const [message, setMessage] = useState('')
  async function share() {
    const url = window.location.href
    if (navigator.share) { await navigator.share({ title: '港港跨境风险报告', url }); setMessage('分享面板已打开'); return }
    await navigator.clipboard.writeText(url)
    setMessage('分享链接已复制')
  }
  return <div className="no-print rounded-3xl border border-white/10 bg-white/[0.04] p-5"><div className="flex flex-col gap-3 sm:flex-row"><a href={downloadReportUrl(jobId)} className="rounded-full bg-gold px-5 py-3 text-center text-sm font-bold text-ink transition hover:bg-amber-300">下载PDF报告</a><button type="button" onClick={share} className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold">复制分享链接</button><button type="button" onClick={() => setMessage('人工复核申请已提交')} className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold">申请人工复核</button></div>{message ? <p className="mt-4 text-sm text-gold" role="status">{message}</p> : null}</div>
}
