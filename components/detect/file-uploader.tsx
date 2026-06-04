'use client'

interface FileUploaderProps {
  file: File | null
  onFileChange: (file: File | null) => void
}

export default function FileUploader({ file, onFileChange }: FileUploaderProps) {
  return <div className="rounded-3xl border border-dashed border-gold/35 bg-gold/5 p-6"><label htmlFor="product-file" className="block text-sm font-semibold text-white">商品主图上传</label><p className="mt-2 text-sm text-slate-400">支持 JPG/PNG，建议上传清晰主图。</p><input id="product-file" type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" className="mt-5 block w-full cursor-pointer rounded-2xl border border-white/10 bg-ink-2 p-3 text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-gold file:px-4 file:py-2 file:text-sm file:font-bold file:text-ink" onChange={(event) => onFileChange(event.target.files?.[0] ?? null)} />{file ? <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-300">已选择：<span className="font-semibold text-gold">{file.name}</span></div> : null}</div>
}
