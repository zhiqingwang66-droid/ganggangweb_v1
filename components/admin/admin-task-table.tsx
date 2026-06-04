'use client'

import { useMemo, useState } from 'react'
import { getRiskMeta } from '@/lib/risk'
import type { DetectionJob } from '@/types/domain'

export default function AdminTaskTable({ jobs }: { jobs: DetectionJob[] }) {
  const [keyword, setKeyword] = useState('')
  const [selectedId, setSelectedId] = useState(jobs[0]?.id ?? '')
  const selectedJob = jobs.find((job) => job.id === selectedId) ?? jobs[0]
  const filteredJobs = useMemo(() => jobs.filter((job) => `${job.ownerName} ${job.title} ${job.id}`.toLowerCase().includes(keyword.toLowerCase())), [jobs, keyword])
  return <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"><section className="rounded-[2rem] border border-white/10 bg-panel/75 p-5"><label className="text-sm font-semibold text-white">搜索管理员任务<input value={keyword} onChange={(event) => setKeyword(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100" /></label><div className="mt-5 space-y-3">{filteredJobs.map((job) => { const meta = getRiskMeta(job.riskLevel); return <button key={job.id} type="button" onClick={() => setSelectedId(job.id)} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left hover:border-gold/40"><div className="flex justify-between gap-4"><span className="font-bold text-white">{job.title}</span><span style={{ color: meta.color }}>{meta.label}</span></div><p className="mt-2 text-sm text-slate-400">用户：{job.ownerName} · 任务 {job.id}</p></button> })}</div></section><aside className="rounded-[2rem] border border-gold/20 bg-gold/10 p-6"><h2 className="text-xl font-bold text-white">任务详情</h2>{selectedJob ? <div className="mt-5 space-y-3 text-sm text-slate-300"><p>任务ID：{selectedJob.id}</p><p>用户：{selectedJob.ownerName}</p><p>品牌：{selectedJob.brand}</p><p>市场：{selectedJob.market}</p><div className="grid h-36 place-items-center rounded-2xl border border-gold/20 bg-ink-2 text-gold">原始文件缩略图</div></div> : null}</aside></div>
}
