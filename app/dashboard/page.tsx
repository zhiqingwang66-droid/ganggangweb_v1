import DashboardClient from '@/components/dashboard/dashboard-client'
import SiteFooter from '@/components/site-footer'
import SiteHeader from '@/components/site-header'
import { getJobs } from '@/lib/api'
import { mockReports } from '@/lib/mock-data'

export default async function DashboardPage() {
  const jobs = await getJobs()
  return <><SiteHeader /><main className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><DashboardClient jobs={jobs} reports={mockReports} /></main><SiteFooter /></>
}
