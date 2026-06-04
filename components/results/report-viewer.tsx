import CategoryScoreGrid from '@/components/results/category-score-grid'
import EvidenceList from '@/components/results/evidence-list'
import ReportActions from '@/components/results/report-actions'
import RiskSummary from '@/components/results/risk-summary'
import SuggestionList from '@/components/results/suggestion-list'
import type { DetectionReport } from '@/types/domain'

export default function ReportViewer({ report, mode = 'result' }: { report: DetectionReport; mode?: 'result' | 'report' }) {
  return <div className="space-y-8">{mode === 'report' ? <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"><p className="text-sm text-slate-400">报告日期：{report.generatedAt}</p></div> : null}<RiskSummary riskLevel={report.riskLevel} riskScore={report.riskScore} title={report.title} summary={report.summary} /><CategoryScoreGrid scores={report.categoryScores} /><section><h2 className="mb-5 text-2xl font-black text-white">详细证据</h2><EvidenceList evidence={report.evidence} /></section><SuggestionList suggestions={report.suggestions} /><ReportActions jobId={report.jobId} /></div>
}
