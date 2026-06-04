import AdminDashboard from '@/components/admin/admin-dashboard'
import SiteFooter from '@/components/site-footer'
import SiteHeader from '@/components/site-header'
import { getAdminJobs } from '@/lib/api'

export default async function AdminPage() {
  const { stats, jobs } = await getAdminJobs()
  return <><SiteHeader /><main className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><div className="mb-8"><p className="text-sm font-bold uppercase tracking-[0.35em] text-gold">Admin</p><h1 className="mt-4 text-4xl font-black text-white">运营管理后台</h1></div><AdminDashboard stats={stats} jobs={jobs} /></main><SiteFooter /></>
}
