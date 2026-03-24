'use client'
import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Tab = 'weight' | 'body' | 'workout' | 'run'

function RecordsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const tab = (searchParams.get('tab') as Tab) || 'weight'
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const supabase = createClient()

  const [weightForm, setWeightForm] = useState({ weight_kg: '', body_fat_percentage: '', notes: '', recorded_at: new Date().toISOString().split('T')[0] })
  const [bodyForm, setBodyForm] = useState({ waist_cm: '', arm_cm: '', chest_cm: '', hip_cm: '', thigh_cm: '', notes: '', recorded_at: new Date().toISOString().split('T')[0] })
  const [workoutForm, setWorkoutForm] = useState({ duration_minutes: '', workout_type: 'general', intensity: 'moderate', calories_burned: '', notes: '', recorded_at: new Date().toISOString().split('T')[0] })
  const [runForm, setRunForm] = useState({ duration_minutes: '', distance_km: '', calories_burned: '', notes: '', recorded_at: new Date().toISOString().split('T')[0] })

  async function getProfile() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null
    const { data } = await supabase.from('profiles').select('tenant_id').eq('id', user.id).single()
    return { user, tenantId: data?.tenant_id }
  }

  async function submitWeight(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError(''); setSuccess('')
    const ctx = await getProfile()
    if (!ctx) { setError('Sessão expirada.'); setLoading(false); return }
    const { error: err } = await supabase.from('weight_records').upsert({
      user_id: ctx.user.id, tenant_id: ctx.tenantId,
      weight_kg: parseFloat(weightForm.weight_kg),
      body_fat_percentage: weightForm.body_fat_percentage ? parseFloat(weightForm.body_fat_percentage) : null,
      notes: weightForm.notes || null,
      recorded_at: weightForm.recorded_at,
    }, { onConflict: 'tenant_id,user_id,recorded_at' })
    if (err) setError(err.message)
    else { setSuccess('Peso registrado com sucesso! ✅'); setWeightForm({ ...weightForm, weight_kg: '', body_fat_percentage: '', notes: '' }) }
    setLoading(false)
  }

  async function submitBody(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError(''); setSuccess('')
    const ctx = await getProfile()
    if (!ctx) { setError('Sessão expirada.'); setLoading(false); return }
    const { error: err } = await supabase.from('body_measurement_records').insert({
      user_id: ctx.user.id, tenant_id: ctx.tenantId,
      waist_cm: bodyForm.waist_cm ? parseFloat(bodyForm.waist_cm) : null,
      arm_cm: bodyForm.arm_cm ? parseFloat(bodyForm.arm_cm) : null,
      chest_cm: bodyForm.chest_cm ? parseFloat(bodyForm.chest_cm) : null,
      hip_cm: bodyForm.hip_cm ? parseFloat(bodyForm.hip_cm) : null,
      thigh_cm: bodyForm.thigh_cm ? parseFloat(bodyForm.thigh_cm) : null,
      notes: bodyForm.notes || null,
      recorded_at: bodyForm.recorded_at,
    })
    if (err) setError(err.message)
    else { setSuccess('Medidas salvas com sucesso! ✅'); setBodyForm({ waist_cm: '', arm_cm: '', chest_cm: '', hip_cm: '', thigh_cm: '', notes: '', recorded_at: new Date().toISOString().split('T')[0] }) }
    setLoading(false)
  }

  async function submitWorkout(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError(''); setSuccess('')
    const ctx = await getProfile()
    if (!ctx) { setError('Sessão expirada.'); setLoading(false); return }
    const { error: err } = await supabase.from('workout_records').insert({
      user_id: ctx.user.id, tenant_id: ctx.tenantId,
      duration_minutes: parseInt(workoutForm.duration_minutes),
      workout_type: workoutForm.workout_type,
      intensity: workoutForm.intensity,
      calories_burned: workoutForm.calories_burned ? parseInt(workoutForm.calories_burned) : null,
      notes: workoutForm.notes || null,
      recorded_at: workoutForm.recorded_at,
    })
    if (err) setError(err.message)
    else { setSuccess('Treino registrado! 💪'); setWorkoutForm({ duration_minutes: '', workout_type: 'general', intensity: 'moderate', calories_burned: '', notes: '', recorded_at: new Date().toISOString().split('T')[0] }) }
    setLoading(false)
  }

  async function submitRun(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError(''); setSuccess('')
    const ctx = await getProfile()
    if (!ctx) { setError('Sessão expirada.'); setLoading(false); return }
    const { error: err } = await supabase.from('run_records').insert({
      user_id: ctx.user.id, tenant_id: ctx.tenantId,
      duration_minutes: parseInt(runForm.duration_minutes),
      distance_km: runForm.distance_km ? parseFloat(runForm.distance_km) : null,
      calories_burned: runForm.calories_burned ? parseInt(runForm.calories_burned) : null,
      notes: runForm.notes || null,
      recorded_at: runForm.recorded_at,
    })
    if (err) setError(err.message)
    else { setSuccess('Corrida registrada! 🏃'); setRunForm({ duration_minutes: '', distance_km: '', calories_burned: '', notes: '', recorded_at: new Date().toISOString().split('T')[0] }) }
    setLoading(false)
  }

  const s = {
    input: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '11px 14px', color: '#fff', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' as const },
    select: { width: '100%', background: 'rgba(20,25,40,0.9)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '11px 14px', color: '#fff', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' as const },
    label: { display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px', fontWeight: 500 },
    field: { marginBottom: '1rem' },
    grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
    btn: { background: 'linear-gradient(135deg,#1db97a,#0fa866)', border: 'none', borderRadius: '10px', padding: '13px 28px', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem', marginTop: '0.5rem' },
  }

  const tabs = [
    { id: 'weight', label: '⚖️ Peso', },
    { id: 'body', label: '📏 Medidas' },
    { id: 'workout', label: '🏋️ Treino' },
    { id: 'run', label: '🏃 Corrida' },
  ] as const

  return (
    <div>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', color: '#fff', marginBottom: '2rem' }}>Novo Registro</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '12px', width: 'fit-content' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => router.push(`/dashboard/records?tab=${t.id}`)} style={{
            padding: '8px 18px', borderRadius: '9px', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600,
            background: tab === t.id ? 'rgba(29,185,122,0.2)' : 'transparent',
            color: tab === t.id ? '#1db97a' : 'rgba(255,255,255,0.5)',
          }}>
            {t.label}
          </button>
        ))}
      </div>

      {(success || error) && (
        <div style={{ background: success ? 'rgba(29,185,122,0.12)' : 'rgba(239,68,68,0.12)', border: `1px solid ${success ? 'rgba(29,185,122,0.3)' : 'rgba(239,68,68,0.3)'}`, borderRadius: '8px', padding: '10px 14px', color: success ? '#1db97a' : '#f87171', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          {success || error}
        </div>
      )}

      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '2rem', maxWidth: '560px' }}>
        {tab === 'weight' && (
          <form onSubmit={submitWeight}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', color: '#fff', marginBottom: '1.5rem' }}>Registrar Peso</h2>
            <div style={s.grid2}>
              <div style={s.field}>
                <label style={s.label}>Peso (kg) *</label>
                <input style={s.input} type="number" step="0.1" required value={weightForm.weight_kg} onChange={e => setWeightForm({...weightForm, weight_kg: e.target.value})} placeholder="85.5" />
              </div>
              <div style={s.field}>
                <label style={s.label}>% Gordura</label>
                <input style={s.input} type="number" step="0.1" value={weightForm.body_fat_percentage} onChange={e => setWeightForm({...weightForm, body_fat_percentage: e.target.value})} placeholder="22.5" />
              </div>
            </div>
            <div style={s.field}>
              <label style={s.label}>Data</label>
              <input style={s.input} type="date" value={weightForm.recorded_at} onChange={e => setWeightForm({...weightForm, recorded_at: e.target.value})} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Observações</label>
              <textarea style={{...s.input, resize: 'vertical', minHeight: 80}} value={weightForm.notes} onChange={e => setWeightForm({...weightForm, notes: e.target.value})} placeholder="Ex: Pesado em jejum..." />
            </div>
            <button style={s.btn} type="submit" disabled={loading}>{loading ? 'Salvando...' : 'Salvar peso'}</button>
          </form>
        )}

        {tab === 'body' && (
          <form onSubmit={submitBody}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', color: '#fff', marginBottom: '1.5rem' }}>Medidas Corporais</h2>
            <div style={s.grid2}>
              {[['waist_cm','Cintura (cm)'],['arm_cm','Braço (cm)'],['chest_cm','Peito (cm)'],['hip_cm','Quadril (cm)'],['thigh_cm','Coxa (cm)']].map(([k,l]) => (
                <div key={k} style={s.field}>
                  <label style={s.label}>{l}</label>
                  <input style={s.input} type="number" step="0.1" value={(bodyForm as Record<string,string>)[k]} onChange={e => setBodyForm({...bodyForm, [k]: e.target.value})} placeholder="cm" />
                </div>
              ))}
            </div>
            <div style={s.field}>
              <label style={s.label}>Data</label>
              <input style={s.input} type="date" value={bodyForm.recorded_at} onChange={e => setBodyForm({...bodyForm, recorded_at: e.target.value})} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Observações</label>
              <textarea style={{...s.input, resize: 'vertical', minHeight: 80}} value={bodyForm.notes} onChange={e => setBodyForm({...bodyForm, notes: e.target.value})} placeholder="..." />
            </div>
            <button style={s.btn} type="submit" disabled={loading}>{loading ? 'Salvando...' : 'Salvar medidas'}</button>
          </form>
        )}

        {tab === 'workout' && (
          <form onSubmit={submitWorkout}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', color: '#fff', marginBottom: '1.5rem' }}>Treino de Academia</h2>
            <div style={s.grid2}>
              <div style={s.field}>
                <label style={s.label}>Duração (min) *</label>
                <input style={s.input} type="number" required value={workoutForm.duration_minutes} onChange={e => setWorkoutForm({...workoutForm, duration_minutes: e.target.value})} placeholder="60" />
              </div>
              <div style={s.field}>
                <label style={s.label}>Calorias</label>
                <input style={s.input} type="number" value={workoutForm.calories_burned} onChange={e => setWorkoutForm({...workoutForm, calories_burned: e.target.value})} placeholder="350" />
              </div>
            </div>
            <div style={s.grid2}>
              <div style={s.field}>
                <label style={s.label}>Tipo de treino</label>
                <select style={s.select} value={workoutForm.workout_type} onChange={e => setWorkoutForm({...workoutForm, workout_type: e.target.value})}>
                  {[['general','Geral'],['strength','Musculação'],['cardio','Cardio'],['hiit','HIIT'],['crossfit','CrossFit'],['yoga','Yoga'],['pilates','Pilates'],['stretching','Alongamento'],['other','Outro']].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div style={s.field}>
                <label style={s.label}>Intensidade</label>
                <select style={s.select} value={workoutForm.intensity} onChange={e => setWorkoutForm({...workoutForm, intensity: e.target.value})}>
                  {[['low','Baixa'],['moderate','Moderada'],['high','Alta'],['very_high','Muito alta']].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>
            <div style={s.field}>
              <label style={s.label}>Data</label>
              <input style={s.input} type="date" value={workoutForm.recorded_at} onChange={e => setWorkoutForm({...workoutForm, recorded_at: e.target.value})} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Observações</label>
              <textarea style={{...s.input, resize: 'vertical', minHeight: 80}} value={workoutForm.notes} onChange={e => setWorkoutForm({...workoutForm, notes: e.target.value})} placeholder="..." />
            </div>
            <button style={s.btn} type="submit" disabled={loading}>{loading ? 'Salvando...' : 'Salvar treino'}</button>
          </form>
        )}

        {tab === 'run' && (
          <form onSubmit={submitRun}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', color: '#fff', marginBottom: '1.5rem' }}>Corrida</h2>
            <div style={s.grid2}>
              <div style={s.field}>
                <label style={s.label}>Duração (min) *</label>
                <input style={s.input} type="number" required value={runForm.duration_minutes} onChange={e => setRunForm({...runForm, duration_minutes: e.target.value})} placeholder="30" />
              </div>
              <div style={s.field}>
                <label style={s.label}>Distância (km)</label>
                <input style={s.input} type="number" step="0.01" value={runForm.distance_km} onChange={e => setRunForm({...runForm, distance_km: e.target.value})} placeholder="5.0" />
              </div>
            </div>
            <div style={s.grid2}>
              <div style={s.field}>
                <label style={s.label}>Calorias</label>
                <input style={s.input} type="number" value={runForm.calories_burned} onChange={e => setRunForm({...runForm, calories_burned: e.target.value})} placeholder="300" />
              </div>
              <div style={s.field}>
                <label style={s.label}>Data</label>
                <input style={s.input} type="date" value={runForm.recorded_at} onChange={e => setRunForm({...runForm, recorded_at: e.target.value})} />
              </div>
            </div>
            {runForm.distance_km && runForm.duration_minutes && (
              <div style={{ background: 'rgba(29,185,122,0.08)', border: '1px solid rgba(29,185,122,0.2)', borderRadius: '8px', padding: '10px', marginBottom: '1rem', fontSize: '0.85rem', color: '#1db97a' }}>
                Ritmo: {(parseInt(runForm.duration_minutes) / parseFloat(runForm.distance_km)).toFixed(2)} min/km
              </div>
            )}
            <div style={s.field}>
              <label style={s.label}>Observações</label>
              <textarea style={{...s.input, resize: 'vertical', minHeight: 80}} value={runForm.notes} onChange={e => setRunForm({...runForm, notes: e.target.value})} placeholder="..." />
            </div>
            <button style={s.btn} type="submit" disabled={loading}>{loading ? 'Salvando...' : 'Salvar corrida'}</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default function RecordsPage() {
  return <Suspense fallback={<div style={{color:'#fff',padding:'2rem'}}>Carregando...</div>}><RecordsContent /></Suspense>
}
