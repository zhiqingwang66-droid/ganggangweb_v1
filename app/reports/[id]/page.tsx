import { notFound } from 'next/navigation'
import ReportViewer from '@/components/results/report-viewer'
import SiteFooter from '@/components/site-footer'
import SiteHeader from '@/components/site-header'
import { getReport } from '@/lib/api'

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const report = await getReport(id)
  if (!report) notFound()
  return <><SiteHeader /><main className="mx-auto max-w-6xl px-5 py-12 print:max-w-none lg:px-8"><ReportViewer report={report} mode="report" /></main><SiteFooter /></>
}
