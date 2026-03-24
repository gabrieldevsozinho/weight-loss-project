'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({
    height_cm: '', initial_weight_kg: '', goal_weight_kg: '',
    birth_date: '', gender: '', activity_level: 'moderate'
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleFinish() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/auth/login'); return }

    await supabase.from('profiles').update({
      height_cm: data.height_cm ? parseFloat(data.height_cm) : null,
      initial_weight_kg: data.initial_weight_kg ? parseFloat(data.initial_weight_kg) : null,
      goal_weight_kg: data.goal_weight_kg ? parseFloat(data.goal_weight_kg) : null,
      birth_date: data.birth_date || null,
      gender: data.gender || null,
      activity_level: data.activity_level,
      onboarding_completed: true,
    }).eq('id', user.id)

    if (data.initial_weight_kg) {
      const { data: profile } = await supabase.from('profiles').select('tenant_id').eq('id', user.id).single()
      if (profile) {
        await supabase.from('weight_records').insert({
          tenant_id: profile.tenant_id,
          user_id: user.id,
          weight_kg: parseFloat(data.initial_weight_kg),
          notes: 'Peso inicial (onboarding)',
        })
      }
    }
    router.push('/dashboard')
  }

  const s = {
    page: { minHeight: '100vh', background: '#0a0f1a', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' } as React.CSSProperties,
    card: { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2.5rem', width: '100%', maxWidth: '480px' } as React.CSSProperties,
    label: { display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 500 },
    input: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 14px', color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' as const },
    select: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 14px', color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' as const },
    btn: { background: 'linear-gradient(135deg,#1db97a,#0fa866)', border: 'none', borderRadius: '10px', padding: '14px 28px', color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' },
    field: { marginBottom: '1.25rem' },
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '1.5rem' }}>
            {[1,2].map(i => (
              <div key={i} style={{ height: 4, flex: 1, borderRadius: 2, background: step >= i ? '#1db97a' : 'rgba(255,255,255,0.1)' }} />
            ))}
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', color: '#fff', marginBottom: '0.5rem' }}>
            {step === 1 ? '👋 Vamos configurar seu perfil' : '🎯 Suas metas'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
            {step === 1 ? 'Passo 1 de 2 — Dados físicos' : 'Passo 2 de 2 — Objetivos'}
          </p>
        </div>

        {step === 1 && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={s.field}>
                <label style={s.label}>Altura (cm)</label>
                <input style={s.input} type="number" value={data.height_cm} onChange={e => setData({...data, height_cm: e.target.value})} placeholder="170" />
              </div>
              <div style={s.field}>
                <label style={s.label}>Data de nascimento</label>
                <input style={s.input} type="date" value={data.birth_date} onChange={e => setData({...data, birth_date: e.target.value})} />
              </div>
            </div>
            <div style={s.field}>
              <label style={s.label}>Sexo (opcional)</label>
              <select style={s.select} value={data.gender} onChange={e => setData({...data, gender: e.target.value})}>
                <option value="">Prefiro não informar</option>
                <option value="male">Masculino</option>
                <option value="female">Feminino</option>
                <option value="other">Outro</option>
              </select>
            </div>
            <div style={s.field}>
              <label style={s.label}>Nível de atividade</label>
              <select style={s.select} value={data.activity_level} onChange={e => setData({...data, activity_level: e.target.value})}>
                <option value="sedentary">Sedentário</option>
                <option value="light">Levemente ativo</option>
                <option value="moderate">Moderadamente ativo</option>
                <option value="active">Ativo</option>
                <option value="very_active">Muito ativo</option>
              </select>
            </div>
            <button style={s.btn} onClick={() => setStep(2)}>Próximo →</button>
          </>
        )}

        {step === 2 && (
          <>
            <div style={s.field}>
              <label style={s.label}>Peso atual (kg)</label>
              <input style={s.input} type="number" step="0.1" value={data.initial_weight_kg} onChange={e => setData({...data, initial_weight_kg: e.target.value})} placeholder="ex: 85.5" />
            </div>
            <div style={s.field}>
              <label style={s.label}>Meta de peso (kg)</label>
              <input style={s.input} type="number" step="0.1" value={data.goal_weight_kg} onChange={e => setData({...data, goal_weight_kg: e.target.value})} placeholder="ex: 75.0" />
            </div>
            {data.initial_weight_kg && data.goal_weight_kg && (
              <div style={{ background: 'rgba(29,185,122,0.1)', border: '1px solid rgba(29,185,122,0.25)', borderRadius: '10px', padding: '12px', marginBottom: '1.5rem' }}>
                <p style={{ color: '#1db97a', fontSize: '0.9rem' }}>
                  Meta: perder {(parseFloat(data.initial_weight_kg) - parseFloat(data.goal_weight_kg)).toFixed(1)} kg 🎯
                </p>
              </div>
            )}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button style={{ ...s.btn, background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)' }} onClick={() => setStep(1)}>← Voltar</button>
              <button style={s.btn} onClick={handleFinish} disabled={loading}>
                {loading ? 'Salvando...' : 'Começar! 🚀'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
