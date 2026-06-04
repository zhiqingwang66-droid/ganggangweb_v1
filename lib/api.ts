import { adminStats, mockJobs, mockReports } from '@/lib/mock-data'
import { getRiskLevelByScore } from '@/lib/risk'
import type { DetectionFormInput } from '@/types/domain'

const wait = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms))

export async function createJob(input: DetectionFormInput) {
  await wait()
  const safeBrand = input.brand.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  return { jobId: `mock-${safeBrand || 'draft'}`, input }
}

export async function uploadJobFile(jobId: string, file: File) {
  await wait()
  return { jobId, fileUrl: `/uploads/${encodeURIComponent(file.name)}` }
}

export async function runJob(jobId: string) {
  await wait()
  return { jobId, status: 'queued' as const }
}

export async function getJobs() {
  await wait(80)
  return mockJobs
}

export async function getJobResults(id: string) {
  await wait(80)
  const report = mockReports.find((item) => item.jobId === id)
  if (report) return report
  if (id.startsWith('mock-')) return buildMockReport(id)
  return null
}

export async function getReport(id: string) {
  await wait(80)
  const report = mockReports.find((item) => item.jobId === id || item.id === id)
  if (report) return report
  if (id.startsWith('mock-')) return buildMockReport(id)
  return null
}

export function downloadReportUrl(jobId: string) {
  return `/api/jobs/${jobId}/report/pdf`
}

export async function sendCode(mobile: string) {
  await wait()
  return { ok: /^1\d{10}$/.test(mobile) }
}

export async function loginWithCode(mobile: string, code: string) {
  await wait()
  return { token: `mock-token-${mobile}`, user: { id: 1, name: '张三' }, ok: code.length >= 4 }
}

export async function registerWithCode(mobile: string, code: string) {
  await wait()
  return { ok: /^1\d{10}$/.test(mobile) && code.length >= 4 }
}

export async function getAdminJobs() {
  await wait(80)
  return { stats: adminStats, jobs: mockJobs }
}

function buildMockReport(jobId: string) {
  const score = 62
  const brand = jobId.replace(/^mock-/, '').replace(/-/g, ' ').toUpperCase() || 'DRAFT BRAND'

  return {
    id: `r-${jobId}`,
    jobId,
    title: `${brand} 知识产权风险预检报告`,
    generatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    riskLevel: getRiskLevelByScore(score),
    riskScore: score,
    summary: '这是基于本地 mock API 生成的预检报告，用于演示提交后的任务流转。真实结果需要接入后端检测服务后返回。',
    categoryScores: [
      { type: 'trademark' as const, label: '商标', score: 64, hits: 1 },
      { type: 'design' as const, label: '外观', score: 58, hits: 1 },
      { type: 'copyright' as const, label: '版权', score: 45, hits: 0 }
    ],
    evidence: [{ id: `ev-${jobId}`, category: 'trademark' as const, matched: brand, source: 'Mock IP Index', similarity: 0.64, description: '本地演示任务命中一条中等相似度商标线索，建议接入真实接口后重新检测。', imageUrl: '/evidence/activewear.svg' }],
    suggestions: ['接入真实后端后重新运行检测。', '保留商品图片、链接和品牌使用证据。', '中高风险任务提交人工复核。']
  }
}
