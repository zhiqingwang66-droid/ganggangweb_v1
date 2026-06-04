'use client'

import { useRouter } from 'next/navigation'
import { FormEvent, useMemo, useState } from 'react'
import FileUploader from '@/components/detect/file-uploader'
import { createJob, runJob, uploadJobFile } from '@/lib/api'
import { categories, markets } from '@/lib/mock-data'
import { validateDetectionForm } from '@/lib/validation'
import type { DetectionFormInput, DetectionType } from '@/types/domain'

const detectionOptions: { value: DetectionType; label: string; description: string }[] = [
  { value: 'trademark', label: '商标检测', description: '品牌词、图形商标、近似名称冲突' },
  { value: 'design', label: '外观检测', description: '商品形态、包装、关键视觉元素' },
  { value: 'copyright', label: '版权检测', description: '图片、文案、角色和素材版权风险' }
]

const stages = ['解析中', '检测中', '报告生成中']

export default function DetectionForm() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [currentStage, setCurrentStage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<DetectionFormInput>({ detectionType: '', brand: '', category: '', market: '', productLink: '', title: '', hasFile: false })
  const validation = useMemo(() => validateDetectionForm({ ...formData, hasFile: Boolean(file), file: file ?? undefined }), [file, formData])

  function updateField<Key extends keyof DetectionFormInput>(key: Key, value: DetectionFormInput[Key]) {
    setFormData((current) => ({ ...current, [key]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validation.isValid || isSubmitting) return
    setIsSubmitting(true)
    setCurrentStage(stages[0])
    const created = await createJob({ ...formData, hasFile: Boolean(file), file: file ?? undefined })
    if (file) await uploadJobFile(created.jobId, file)
    setCurrentStage(stages[1])
    await runJob(created.jobId)
    setCurrentStage(stages[2])
    await new Promise((resolve) => setTimeout(resolve, 240))
    router.push(`/results/${created.jobId}`)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 rounded-[2rem] border border-white/10 bg-panel/75 p-6 shadow-2xl md:p-8">
      <section><h2 className="text-xl font-bold text-white">步骤一：选择检测类型</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{detectionOptions.map((option) => <label key={option.value} className="cursor-pointer rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-gold/40"><input type="radio" name="detectionType" value={option.value} aria-label={option.label} className="sr-only" checked={formData.detectionType === option.value} onChange={() => updateField('detectionType', option.value)} /><span className="block text-base font-bold text-white">{option.label}</span><span className="mt-2 block text-sm leading-6 text-slate-400">{option.description}</span></label>)}</div></section>
      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"><FileUploader file={file} onFileChange={setFile} /><div className="grid gap-5"><label className="block text-sm font-semibold text-white">商品链接<input aria-label="商品链接" value={formData.productLink} onChange={(event) => updateField('productLink', event.target.value)} placeholder="https://www.amazon.com/dp/..." className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100 placeholder:text-slate-600" /></label><label className="block text-sm font-semibold text-white">商品标题/卖点文案<textarea aria-label="商品标题/卖点文案" value={formData.title} onChange={(event) => updateField('title', event.target.value)} rows={3} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100 placeholder:text-slate-600" placeholder="输入商品标题、五点描述或详情页核心文案" /></label></div></section>
      <section className="grid gap-5 md:grid-cols-3"><label className="block text-sm font-semibold text-white">品牌名<input aria-label="品牌名" value={formData.brand} onChange={(event) => updateField('brand', event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100" /></label><label className="block text-sm font-semibold text-white">商品类目<select aria-label="商品类目" value={formData.category} onChange={(event) => updateField('category', event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100"><option value="">请选择</option>{categories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}</select></label><label className="block text-sm font-semibold text-white">目标市场<select aria-label="目标市场" value={formData.market} onChange={(event) => updateField('market', event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100"><option value="">请选择</option>{markets.map((market) => <option key={market.value} value={market.value}>{market.label}</option>)}</select></label></section>
      {validation.errors.length > 0 ? <div className="rounded-2xl border border-ember/30 bg-ember/10 p-4 text-sm text-orange-200">{validation.errors[0]}</div> : null}
      {isSubmitting ? <div className="rounded-2xl border border-gold/25 bg-gold/10 p-4 text-sm font-semibold text-gold">{currentStage}，请稍候...</div> : null}
      <button type="submit" disabled={!validation.isValid || isSubmitting} className="w-full rounded-full bg-gold px-6 py-4 text-sm font-black text-ink shadow-glow transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 disabled:shadow-none">提交检测</button>
    </form>
  )
}
