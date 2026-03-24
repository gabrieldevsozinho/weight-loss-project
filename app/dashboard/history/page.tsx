'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

type RecordType = 'all' | 'weight' | 'body' | 'workout' | 'run'

export default function HistoryPage() {
  const [type, setType] = useState<RecordType>('all')
  const [weightRecords, setWeightRecords] = useState<any[]>([])
  const [workoutRecords, setWorkoutRecords] = useState<any[]>([])
  const [runRecords, setRunRecords] = useState<any[]>([])
  const [bodyRecords, setBodyRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)
  const supabase = createClient()

  async function load() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const [w, wo, r, b] = await Promise.all([
      supabase.from('weight_records').select('*').eq('user_id', user.id).order('recorded_at', { ascending: false }).limit(50),
      supabase.from('workout_records').select('*').eq('user_id', user.id).order('recorded_at', { ascending: false }).limit(50),
      supabase.from('run_records').select('*').eq('user_id', user.id).order('recorded_at', { ascending: false }).limit(50),
      supabase.from('body_measurement_records').select('*').eq('user_id', user.id).order('recorded_at', { ascending: false }).limit(50),
    ])
    setWeightRecords(w.data || [])
    setWorkoutRecords(wo.data || [])
    setRunRecords(r.data || [])
    setBodyRecords(b.data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function deleteRecord(table: string, id: string) {
    setDeleting(id)
    await supabase.from(table).delete().eq('id', id)
    await load()
    setDeleting(null)
  }

  const fmtDate = (d: string) => format(new Date(d), "dd 'de' MMM, yyyy", { locale: ptBR })

  const workoutTypeMap: Record<string, string> = {
    general: 'Geral', strength: 'Musculação', cardio: 'Cardio', hiit: 'HIIT',
    crossfit: 'CrossFit', yoga: 'Yoga', pilates: 'Pilates', stretching: 'Alongamento', other: 'Outro'
  }

  const row = (children: React.ReactNode, key: string) => (
    <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.875rem' }}>
      {children}
    </div>
  )

  const delBtn = (table: string, id: string) => (
    <button onClick={() => deleteRecord(table, id)} disabled={deleting === id} style={{
      background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.2)',
      color: '#f87171', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontSize: '0.75rem'
    }}>
      {deleting === id ? '...' : 'Excluir'}
    </button>
  )

  const tabs = [
    { id: 'all', label: '📋 Tudo' },
    { id: 'weight', label: '⚖️ Peso' },
    { id: 'body', label: '📏 Medidas' },
    { id: 'workout', label: '🏋️ Treinos' },
    { id: 'run', label: '🏃 Corridas' },
  ] as const

  return (
    <div>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', color: '#fff', marginBottom: '2rem' }}>Histórico</h1>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '12px', width: 'fit-content', flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setType(t.id as RecordType)} style={{
            padding: '7px 16px', borderRadius: '9px', border: 'none', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600,
            background: type === t.id ? 'rgba(29,185,122,0.2)' : 'transparent',
            color: type === t.id ? '#1db97a' : 'rgba(255,255,255,0.5)',
          }}>{t.label}</button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.4)' }}>Carregando histórico...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {(type === 'all' || type === 'weight') && weightRecords.length > 0 && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
                ⚖️ Registros de Peso ({weightRecords.length})
              </div>
              {weightRecords.map(r => row(
                <>
                  <div>
                    <span style={{ fontWeight: 700, color: '#1db97a', fontSize: '1rem' }}>{r.weight_kg} kg</span>
                    {r.body_fat_percentage && <span style={{ color: 'rgba(255,255,255,0.4)', marginLeft: '8px', fontSize: '0.8rem' }}>{r.body_fat_percentage}% gordura</span>}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{fmtDate(r.recorded_at)}</div>
                  {delBtn('weight_records', r.id)}
                </>,
                r.id
              ))}
            </div>
          )}

          {(type === 'all' || type === 'body') && bodyRecords.length > 0 && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
                📏 Medidas Corporais ({bodyRecords.length})
              </div>
              {bodyRecords.map(r => row(
                <>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {r.waist_cm && <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>Cintura: <b style={{ color: '#fff' }}>{r.waist_cm}cm</b></span>}
                    {r.arm_cm && <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>Braço: <b style={{ color: '#fff' }}>{r.arm_cm}cm</b></span>}
                    {r.chest_cm && <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>Peito: <b style={{ color: '#fff' }}>{r.chest_cm}cm</b></span>}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{fmtDate(r.recorded_at)}</div>
                  {delBtn('body_measurement_records', r.id)}
                </>,
                r.id
              ))}
            </div>
          )}

          {(type === 'all' || type === 'workout') && workoutRecords.length > 0 && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
                🏋️ Treinos de Academia ({workoutRecords.length})
              </div>
              {workoutRecords.map(r => row(
                <>
                  <div>
                    <span style={{ fontWeight: 700, color: '#6366f1' }}>{workoutTypeMap[r.workout_type] || r.workout_type}</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', marginLeft: '8px', fontSize: '0.8rem' }}>{r.duration_minutes} min · {r.intensity}</span>
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{fmtDate(r.recorded_at)}</div>
                  {delBtn('workout_records', r.id)}
                </>,
                r.id
              ))}
            </div>
          )}

          {(type === 'all' || type === 'run') && runRecords.length > 0 && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
                🏃 Corridas ({runRecords.length})
              </div>
              {runRecords.map(r => row(
                <>
                  <div>
                    {r.distance_km && <span style={{ fontWeight: 700, color: '#f59e0b' }}>{r.distance_km} km</span>}
                    <span style={{ color: 'rgba(255,255,255,0.4)', marginLeft: '8px', fontSize: '0.8rem' }}>{r.duration_minutes} min</span>
                    {r.distance_km && r.duration_minutes && (
                      <span style={{ color: 'rgba(255,255,255,0.3)', marginLeft: '8px', fontSize: '0.75rem' }}>
                        {(r.duration_minutes / r.distance_km).toFixed(1)} min/km
                      </span>
                    )}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{fmtDate(r.recorded_at)}</div>
                  {delBtn('run_records', r.id)}
                </>,
                r.id
              ))}
            </div>
          )}

          {type !== 'all' && (
            (type === 'weight' && weightRecords.length === 0) ||
            (type === 'body' && bodyRecords.length === 0) ||
            (type === 'workout' && workoutRecords.length === 0) ||
            (type === 'run' && runRecords.length === 0)
          ) && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.3)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📂</div>
              <p>Nenhum registro encontrado.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
