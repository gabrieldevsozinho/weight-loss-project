'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null)
  const [form, setForm] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' })
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState('')
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(data)
      setForm({
        full_name: data?.full_name || '',
        height_cm: data?.height_cm || '',
        goal_weight_kg: data?.goal_weight_kg || '',
        birth_date: data?.birth_date || '',
        gender: data?.gender || '',
        activity_level: data?.activity_level || 'moderate',
        unit_system: data?.unit_system || 'metric',
        notifications_enabled: data?.notifications_enabled ?? true,
      })
      setLoading(false)
    }
    load()
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('profiles').update({
      full_name: form.full_name,
      height_cm: form.height_cm ? parseFloat(form.height_cm) : null,
      goal_weight_kg: form.goal_weight_kg ? parseFloat(form.goal_weight_kg) : null,
      birth_date: form.birth_date || null,
      gender: form.gender || null,
      activity_level: form.activity_level,
      unit_system: form.unit_system,
      notifications_enabled: form.notifications_enabled,
    }).eq('id', user.id)
    setSuccess('Perfil atualizado com sucesso! ✅')
    setSaving(false)
    setTimeout(() => setSuccess(''), 3000)
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault()
    setPwError(''); setPwSuccess('')
    if (passwordForm.newPass !== passwordForm.confirm) { setPwError('As senhas não coincidem.'); return }
    if (passwordForm.newPass.length < 6) { setPwError('Mínimo 6 caracteres.'); return }
    const { error } = await supabase.auth.updateUser({ password: passwordForm.newPass })
    if (error) setPwError(error.message)
    else { setPwSuccess('Senha alterada com sucesso! ✅'); setPasswordForm({ current: '', newPass: '', confirm: '' }) }
  }

  const s = {
    input: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '11px 14px', color: '#fff', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' as const },
    select: { width: '100%', background: 'rgba(20,25,40,0.9)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '11px 14px', color: '#fff', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' as const },
    label: { display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px', fontWeight: 500 },
    field: { marginBottom: '1.1rem' },
    grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
    btn: { background: 'linear-gradient(135deg,#1db97a,#0fa866)', border: 'none', borderRadius: '10px', padding: '12px 28px', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' },
    card: { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', maxWidth: '560px' },
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.4)' }}>Carregando perfil...</div>

  return (
    <div>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', color: '#fff', marginBottom: '2rem' }}>Perfil</h1>

      {/* Avatar + email */}
      <div style={{ ...s.card, display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#1db97a,#0fa866)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, color: '#fff', flexShrink: 0 }}>
          {profile?.full_name?.[0]?.toUpperCase() || '?'}
        </div>
        <div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '1.1rem' }}>{profile?.full_name || 'Usuário'}</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{profile?.email}</div>
          <div style={{ color: '#1db97a', fontSize: '0.75rem', marginTop: '4px', textTransform: 'capitalize' }}>{profile?.role}</div>
        </div>
      </div>

      {/* Profile form */}
      <div style={s.card}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', color: '#fff', marginBottom: '1.5rem' }}>Dados pessoais</h2>
        {success && <div style={{ background: 'rgba(29,185,122,0.12)', border: '1px solid rgba(29,185,122,0.3)', borderRadius: '8px', padding: '10px', color: '#1db97a', fontSize: '0.85rem', marginBottom: '1rem' }}>{success}</div>}
        <form onSubmit={handleSave}>
          <div style={s.field}>
            <label style={s.label}>Nome completo</label>
            <input style={s.input} value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} />
          </div>
          <div style={s.grid2}>
            <div style={s.field}>
              <label style={s.label}>Altura (cm)</label>
              <input style={s.input} type="number" value={form.height_cm} onChange={e => setForm({...form, height_cm: e.target.value})} placeholder="170" />
            </div>
            <div style={s.field}>
              <label style={s.label}>Meta de peso (kg)</label>
              <input style={s.input} type="number" step="0.1" value={form.goal_weight_kg} onChange={e => setForm({...form, goal_weight_kg: e.target.value})} />
            </div>
          </div>
          <div style={s.grid2}>
            <div style={s.field}>
              <label style={s.label}>Data de nascimento</label>
              <input style={s.input} type="date" value={form.birth_date} onChange={e => setForm({...form, birth_date: e.target.value})} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Sexo</label>
              <select style={s.select} value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
                <option value="">Não informado</option>
                <option value="male">Masculino</option>
                <option value="female">Feminino</option>
                <option value="other">Outro</option>
              </select>
            </div>
          </div>
          <div style={s.grid2}>
            <div style={s.field}>
              <label style={s.label}>Nível de atividade</label>
              <select style={s.select} value={form.activity_level} onChange={e => setForm({...form, activity_level: e.target.value})}>
                <option value="sedentary">Sedentário</option>
                <option value="light">Levemente ativo</option>
                <option value="moderate">Moderado</option>
                <option value="active">Ativo</option>
                <option value="very_active">Muito ativo</option>
              </select>
            </div>
            <div style={s.field}>
              <label style={s.label}>Sistema de medida</label>
              <select style={s.select} value={form.unit_system} onChange={e => setForm({...form, unit_system: e.target.value})}>
                <option value="metric">Métrico (kg, cm)</option>
                <option value="imperial">Imperial (lbs, in)</option>
              </select>
            </div>
          </div>
          <button style={s.btn} type="submit" disabled={saving}>{saving ? 'Salvando...' : 'Salvar alterações'}</button>
        </form>
      </div>

      {/* Password change */}
      <div style={s.card}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', color: '#fff', marginBottom: '1.5rem' }}>Alterar senha</h2>
        {pwError && <div style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '10px', color: '#f87171', fontSize: '0.85rem', marginBottom: '1rem' }}>{pwError}</div>}
        {pwSuccess && <div style={{ background: 'rgba(29,185,122,0.12)', border: '1px solid rgba(29,185,122,0.3)', borderRadius: '8px', padding: '10px', color: '#1db97a', fontSize: '0.85rem', marginBottom: '1rem' }}>{pwSuccess}</div>}
        <form onSubmit={handlePasswordChange}>
          <div style={s.field}>
            <label style={s.label}>Nova senha</label>
            <input style={s.input} type="password" value={passwordForm.newPass} onChange={e => setPasswordForm({...passwordForm, newPass: e.target.value})} placeholder="Mínimo 6 caracteres" />
          </div>
          <div style={s.field}>
            <label style={s.label}>Confirmar nova senha</label>
            <input style={s.input} type="password" value={passwordForm.confirm} onChange={e => setPasswordForm({...passwordForm, confirm: e.target.value})} placeholder="Repita a nova senha" />
          </div>
          <button style={s.btn} type="submit">Alterar senha</button>
        </form>
      </div>
    </div>
  )
}
