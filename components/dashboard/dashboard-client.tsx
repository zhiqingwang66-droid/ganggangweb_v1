'use client'

import { useState } from 'react'
import ReportList from '@/components/dashboard/report-list'
import TaskTable from '@/components/dashboard/task-table'
import type { DetectionJob, DetectionReport } from '@/types/domain'

export default function DashboardClient({ jobs, reports }: { jobs: DetectionJob[]; reports: DetectionReport[] }) {
  const [tab, setTab] = useState<'tasks' | 'reports'>('tasks')
  return <div className="space-y-6"><div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-white/10 bg-panel/75 p-6 md:flex-row md:items-center"><div><p className="text-sm text-slate-400">你好，张三</p><h1 className="mt-2 text-3xl font-black text-white">用户中心</h1></div><div className="flex gap-3"><button onClick={() => setTab('tasks')} className={`rounded-full px-5 py-2 text-sm font-bold ${tab === 'tasks' ? 'bg-gold text-ink' : 'border border-white/15 text-white'}`}>我的任务</button><button onClick={() => setTab('reports')} className={`rounded-full px-5 py-2 text-sm font-bold ${tab === 'reports' ? 'bg-gold text-ink' : 'border border-white/15 text-white'}`}>我的报告</button></div></div>{tab === 'tasks' ? <TaskTable jobs={jobs} /> : <ReportList reports={reports} />}</div>
}
