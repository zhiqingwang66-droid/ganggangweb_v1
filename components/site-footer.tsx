import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="no-print border-t border-white/10 bg-ink-2/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <div className="text-lg font-bold text-white">港港跨境 IP 风险检测</div>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">为跨境卖家、品牌方和供应链团队提供商标、外观、版权风险预警，帮助团队在上架和投放前降低知识产权损失。</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-gold">产品入口</div>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
            <Link href="/detect" className="hover:text-white">上传检测</Link>
            <Link href="/dashboard" className="hover:text-white">我的任务</Link>
            <Link href="/reports/1001" className="hover:text-white">示例报告</Link>
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold text-gold">联系方式</div>
          <p className="mt-3 text-sm leading-6 text-slate-400">邮箱：risk@ganging.example<br />服务时间：周一至周五 09:00-18:00</p>
        </div>
      </div>
    </footer>
  )
}
