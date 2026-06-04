import Link from 'next/link'
import { getRiskMeta } from '@/lib/risk'
import type { DetectionReport } from '@/types/domain'

export default function ReportList({ reports }: { reports: DetectionReport[] }) {
  return <section className="grid gap-4 md:grid-cols-2">{reports.map((report) => { const meta = getRiskMeta(report.riskLevel); return <article key={report.id} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"><div className="flex items-start justify-between gap-4"><div><h3 className="text-lg font-bold text-white">{report.title}</h3><p className="mt-2 text-sm text-slate-400">生成时间：{report.generatedAt}</p></div><span className="rounded-full px-3 py-1 text-xs font-bold" style={{ color: meta.color, background: `${meta.color}20` }}>{meta.label}</span></div><div className="mt-5 flex gap-3"><Link href={`/reports/${report.jobId}`} className="rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">查看报告</Link><a href={`/api/jobs/${report.jobId}/report/pdf`} className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold text-white">下载PDF</a></div></article> })}</section>
}
