'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  const s = {
    page: { minHeight: '100vh', background: '#0a0f1a', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' } as React.CSSProperties,
    card: { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2.5rem', width: '100%', maxWidth: '420px' } as React.CSSProperties,
    logo: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem', justifyContent: 'center' } as React.CSSProperties,
    logoIcon: { width: 40, height: 40, borderRadius: '10px', background: 'linear-gradient(135deg,#1db97a,#0fa866)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' } as React.CSSProperties,
    title: { fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', color: '#fff', textAlign: 'center' as const, marginBottom: '0.5rem' },
    sub: { color: 'rgba(255,255,255,0.4)', textAlign: 'center' as const, fontSize: '0.9rem', marginBottom: '2rem' },
    label: { display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 500 },
    input: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 14px', color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' as const },
    btn: { width: '100%', background: 'linear-gradient(135deg,#1db97a,#0fa866)', border: 'none', borderRadius: '10px', padding: '14px', color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', marginTop: '0.5rem' },
    error: { background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '10px 14px', color: '#f87171', fontSize: '0.85rem', marginBottom: '1rem' },
    field: { marginBottom: '1.25rem' },
    link: { color: '#1db97a', textDecoration: 'none', fontWeight: 500 },
    bottom: { textAlign: 'center' as const, marginTop: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>
          <div style={s.logoIcon}>⚡</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: '#fff' }}>WeightTrack</span>
        </div>
        <h1 style={s.title}>Bem-vindo de volta</h1>
        <p style={s.sub}>Entre com sua conta para continuar</p>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handleLogin}>
          <div style={s.field}>
            <label style={s.label}>E-mail</label>
            <input style={s.input} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required />
          </div>
          <div style={s.field}>
            <label style={s.label}>Senha</label>
            <input style={s.input} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          <button style={s.btn} type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <div style={s.bottom}>
          Não tem conta? <Link href="/auth/signup" style={s.link}>Criar conta grátis</Link>
        </div>
      </div>
    </div>
  )
}
