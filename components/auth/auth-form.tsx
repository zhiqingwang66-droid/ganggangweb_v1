'use client'

import { useRouter } from 'next/navigation'
import { FormEvent, useEffect, useState } from 'react'
import { loginWithCode, registerWithCode, sendCode } from '@/lib/api'

export default function AuthForm() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [mobile, setMobile] = useState('')
  const [code, setCode] = useState('')
  const [countdown, setCountdown] = useState(0)
  const [error, setError] = useState('')
  useEffect(() => { if (countdown <= 0) return; const timer = window.setTimeout(() => setCountdown((value) => value - 1), 1000); return () => window.clearTimeout(timer) }, [countdown])
  async function handleSendCode() { if (!/^1\d{10}$/.test(mobile)) { setError('请输入有效手机号'); return } setError(''); setCountdown(60); const result = await sendCode(mobile); if (!result.ok) { setCountdown(0); setError('验证码发送失败，请重试') } }
  async function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (!/^1\d{10}$/.test(mobile) || code.length < 4) { setError('请输入手机号和验证码'); return } const result = mode === 'login' ? await loginWithCode(mobile, code) : await registerWithCode(mobile, code); if (result.ok) { router.push('/dashboard'); return } setError(mode === 'login' ? '登录失败，请检查验证码' : '注册失败，请重新获取验证码') }
  return <form onSubmit={handleSubmit} className="mx-auto max-w-md rounded-[2rem] border border-white/10 bg-panel/80 p-7 shadow-2xl"><div className="mb-6 flex rounded-full border border-white/10 bg-ink-2 p-1"><button type="button" onClick={() => setMode('login')} className={`flex-1 rounded-full px-4 py-2 text-sm font-bold ${mode === 'login' ? 'bg-gold text-ink' : 'text-slate-300'}`}>登录</button><button type="button" onClick={() => setMode('register')} className={`flex-1 rounded-full px-4 py-2 text-sm font-bold ${mode === 'register' ? 'bg-gold text-ink' : 'text-slate-300'}`}>注册</button></div><label className="block text-sm font-semibold text-white">手机号<input aria-label="手机号" value={mobile} onChange={(event) => setMobile(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100" placeholder="13800000000" /></label><div className="mt-5 grid grid-cols-[1fr_auto] gap-3"><label className="block text-sm font-semibold text-white">验证码<input aria-label="验证码" value={code} onChange={(event) => setCode(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink-2 px-4 py-3 text-slate-100" /></label><button type="button" disabled={countdown > 0} onClick={handleSendCode} className="mt-7 rounded-2xl border border-gold/35 px-4 py-3 text-sm font-bold text-gold disabled:border-white/10 disabled:text-slate-500">{countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}</button></div>{error ? <p className="mt-4 text-sm text-red-300" role="alert">{error}</p> : null}<button type="submit" className="mt-7 w-full rounded-full bg-gold px-5 py-3 text-sm font-black text-ink shadow-glow">{mode === 'login' ? '登录用户中心' : '完成注册'}</button><button type="button" className="mt-4 w-full rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white">微信小程序登录</button></form>
}
