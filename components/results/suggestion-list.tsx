export default function SuggestionList({ suggestions }: { suggestions: string[] }) {
  return <section className="rounded-3xl border border-gold/20 bg-gold/10 p-6"><h2 className="text-xl font-bold text-white">处理建议</h2><ol className="mt-5 space-y-3">{suggestions.map((suggestion, index) => <li key={suggestion} className="flex gap-3 text-sm leading-6 text-slate-200"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold text-xs font-black text-ink">{index + 1}</span><span>{suggestion}</span></li>)}</ol></section>
}
