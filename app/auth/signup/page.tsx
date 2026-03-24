'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignupPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [terms, setTerms] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirmPassword) { setError('As senhas não coincidem.'); return }
    if (password.length < 6) { setError('A senha deve ter no mínimo 6 caracteres.'); return }
    if (!terms) { setError('Você precisa aceitar os termos de uso.'); return }
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName } }
    })
    if (error) { setError(error.message); setLoading(false) }
    else { setSuccess(true); setTimeout(() => router.push('/onboarding'), 1500) }
  }

  const s = {
    page: { minHeight: '100vh', background: '#0a0f1a', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' } as React.CSSProperties,
    card: { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2.5rem', width: '100%', maxWidth: '440px' } as React.CSSProperties,
    logoIcon: { width: 40, height: 40, borderRadius: '10px', background: 'linear-gradient(135deg,#1db97a,#0fa866)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' } as React.CSSProperties,
    title: { fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', color: '#fff', textAlign: 'center' as const, marginBottom: '0.5rem' },
    sub: { color: 'rgba(255,255,255,0.4)', textAlign: 'center' as const, fontSize: '0.9rem', marginBottom: '2rem' },
    label: { display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 500 },
    input: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 14px', color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' as const },
    btn: { width: '100%', background: 'linear-gradient(135deg,#1db97a,#0fa866)', border: 'none', borderRadius: '10px', padding: '14px', color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', marginTop: '0.5rem' },
    error: { background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '10px 14px', color: '#f87171', fontSize: '0.85rem', marginBottom: '1rem' },
    success: { background: 'rgba(29,185,122,0.12)', border: '1px solid rgba(29,185,122,0.3)', borderRadius: '8px', padding: '10px 14px', color: '#1db97a', fontSize: '0.85rem', marginBottom: '1rem' },
    field: { marginBottom: '1.25rem' },
    link: { color: '#1db97a', textDecoration: 'none', fontWeight: 500 },
    bottom: { textAlign: 'center' as const, marginTop: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' },
    badge: { display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(29,185,122,0.12)', border: '1px solid rgba(29,185,122,0.3)', borderRadius: '100px', padding: '4px 12px', fontSize: '0.8rem', color: '#1db97a', marginBottom: '1.5rem' }
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem', justifyContent: 'center' }}>
          <div style={s.logoIcon}>⚡</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: '#fff' }}>WeightTrack</span>
        </div>
        <div style={{ textAlign: 'center' as const, marginBottom: '1rem' }}>
          <div style={s.badge}>✨ 7 dias grátis</div>
        </div>
        <h1 style={s.title}>Criar sua conta</h1>
        <p style={s.sub}>Comece sua transformação hoje</p>
        {error && <div style={s.error}>{error}</div>}
        {success && <div style={s.success}>Conta criada! Redirecionando...</div>}
        <form onSubmit={handleSignup}>
          <div style={s.field}>
            <label style={s.label}>Nome completo</label>
            <input style={s.input} type="text" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Seu nome" required />
          </div>
          <div style={s.field}>
            <label style={s.label}>E-mail</label>
            <input style={s.input} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required />
          </div>
          <div style={s.field}>
            <label style={s.label}>Senha</label>
            <input style={s.input} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" required />
          </div>
          <div style={s.field}>
            <label style={s.label}>Confirmar senha</label>
            <input style={s.input} type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Repita a senha" required />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
            <input type="checkbox" id="terms" checked={terms} onChange={e => setTerms(e.target.checked)} style={{ accentColor: '#1db97a', width: 16, height: 16 }} />
            <label htmlFor="terms" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
              Aceito os <Link href="#" style={s.link}>termos de uso</Link> e <Link href="#" style={s.link}>política de privacidade</Link>
            </label>
          </div>
          <button style={s.btn} type="submit" disabled={loading || success}>
            {loading ? 'Criando conta...' : 'Criar conta grátis'}
          </button>
        </form>
        <div style={s.bottom}>
          Já tem conta? <Link href="/auth/login" style={s.link}>Entrar</Link>
        </div>
      </div>
    </div>
  )
}
