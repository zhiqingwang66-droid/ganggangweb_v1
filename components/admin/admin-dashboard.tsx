import AdminTaskTable from '@/components/admin/admin-task-table'
import type { AdminStats, DetectionJob } from '@/types/domain'

export default function AdminDashboard({ stats, jobs }: { stats: AdminStats; jobs: DetectionJob[] }) {
  return <div className="space-y-8"><div className="grid gap-5 md:grid-cols-4">{[['总任务数', stats.totalJobs], ['总用户数', stats.totalUsers], ['已完成', stats.completedJobs], ['高风险占比', `${Math.round(stats.highRiskRate * 100)}%`]].map(([label, value]) => <article key={label} className="rounded-3xl border border-white/10 bg-panel/75 p-6"><p className="text-sm text-slate-400">{label}</p><div className="mt-3 text-3xl font-black text-gold">{value}</div></article>)}</div><section className="rounded-[2rem] border border-white/10 bg-panel/75 p-6"><h2 className="text-xl font-bold text-white">风险分布</h2><div className="mt-5 h-4 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[31%] bg-red-500" /></div><p className="mt-3 text-sm text-slate-400">高风险任务占比 31%，建议运营优先处理。</p></section><AdminTaskTable jobs={jobs} /></div>
}
