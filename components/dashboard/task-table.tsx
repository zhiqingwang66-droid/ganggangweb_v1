'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { getRiskMeta } from '@/lib/risk'
import type { DetectionJob, JobStatus } from '@/types/domain'

const statusLabels: Record<JobStatus, string> = { queued: '待检测', processing: '进行中', done: '完成', failed: '失败' }

export default function TaskTable({ jobs }: { jobs: DetectionJob[] }) {
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState<JobStatus | 'all'>('all')
  const filteredJobs = useMemo(() => jobs.filter((job) => `${job.id} ${job.title} ${job.brand}`.toLowerCase().includes(keyword.trim().toLowerCase()) && (status === 'all' || job.status === status)), [jobs, keyword, status])
  return <section className="rounded-[2rem] border border-white/10 bg-panel/75 p-5"><div className="grid gap-4 md:grid-cols-[1fr_220px]"><label className="text-sm font-semibold text-white">搜索任务<input aria-label="搜索任务" value={keyword} onChange={(event) => setKeyword(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100" placeholder="输入任务ID、品牌或标题" /></label><label className="text-sm font-semibold text-white">状态筛选<select value={status} onChange={(event) => setStatus(event.target.value as JobStatus | 'all')} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100"><option value="all">全部</option><option value="queued">待检测</option><option value="processing">进行中</option><option value="done">完成</option><option value="failed">失败</option></select></label></div><div className="mt-6 overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm" aria-label="我的检测任务"><thead className="text-slate-400"><tr className="border-b border-white/10"><th className="py-3">任务ID</th><th>标题</th><th>提交时间</th><th>状态</th><th>风险</th><th>操作</th></tr></thead><tbody>{filteredJobs.map((job) => { const meta = getRiskMeta(job.riskLevel); return <tr key={job.id} className="border-b border-white/5 text-slate-300 hover:bg-white/[0.03]"><td className="py-4 font-semibold text-gold">{job.id}</td><td>{job.title}</td><td>{job.createdAt}</td><td>{statusLabels[job.status]}</td><td style={{ color: meta.color }}>{meta.label}</td><td><Link href={`/results/${job.id}`} className="font-semibold text-gold hover:text-amber-300">查看报告</Link></td></tr> })}</tbody></table>{filteredJobs.length === 0 ? <p className="py-10 text-center text-slate-400">暂无匹配任务</p> : null}</div></section>
}
