import AuthForm from '@/components/auth/auth-form'
import SiteHeader from '@/components/site-header'

export default function AuthPage() {
  return <><SiteHeader /><main className="grid min-h-[calc(100vh-74px)] place-items-center px-5 py-12"><div className="w-full"><div className="mx-auto mb-8 max-w-md text-center"><p className="text-sm font-bold uppercase tracking-[0.35em] text-gold">Auth</p><h1 className="mt-4 text-4xl font-black text-white">登录港港跨境</h1></div><AuthForm /></div></main></>
}
