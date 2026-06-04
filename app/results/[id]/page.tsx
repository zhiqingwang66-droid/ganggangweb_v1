import { notFound } from 'next/navigation'
import ReportViewer from '@/components/results/report-viewer'
import SiteFooter from '@/components/site-footer'
import SiteHeader from '@/components/site-header'
import { getJobResults } from '@/lib/api'

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const report = await getJobResults(id)
  if (!report) notFound()
  return <><SiteHeader /><main className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><ReportViewer report={report} /></main><SiteFooter /></>
}
