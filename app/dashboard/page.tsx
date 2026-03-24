'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format, subDays } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { Profile, WeightRecord, WorkoutRecord, RunRecord } from '@/lib/types'
import Link from 'next/link'

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [weightData, setWeightData] = useState<WeightRecord[]>([])
  const [workouts, setWorkouts] = useState<WorkoutRecord[]>([])
  const [runs, setRuns] = useState<RunRecord[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const [p, w, wo, r] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('weight_records').select('*').eq('user_id', user.id).order('recorded_at', { ascending: true }).limit(90),
        supabase.from('workout_records').select('*').eq('user_id', user.id).gte('recorded_at', subDays(new Date(), 30).toISOString()),
        supabase.from('run_records').select('*').eq('user_id', user.id).gte('recorded_at', subDays(new Date(), 30).toISOString()),
      ])
      setProfile(p.data)
      setWeightData(w.data || [])
      setWorkouts(wo.data || [])
      setRuns(r.data || [])
      setLoading(false)
    }
    load()
  }, [])

  const chartData = weightData.slice(-30).map(r => ({
    date: format(new Date(r.recorded_at), 'dd/MM', { locale: ptBR }),
    peso: r.weight_kg,
  }))

  const currentWeight = weightData.at(-1)?.weight_kg
  const firstWeight = weightData[0]?.weight_kg || profile?.initial_weight_kg
  const weightDiff = currentWeight && firstWeight ? (currentWeight - firstWeight) : null
  const totalWorkoutMins = workouts.reduce((a, w) => a + w.duration_minutes, 0)
  const totalRunMins = runs.reduce((a, r) => a + r.duration_minutes, 0)
  const totalRunKm = runs.reduce((a, r) => a + (r.distance_km || 0), 0)

  const card = (icon: string, title: string, value: string, sub?: string, color?: string) => (
    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem' }}>
      <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{icon}</div>
      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginBottom: '4px' }}>{title}</div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 800, color: color || '#fff' }}>{value}</div>
      {sub && <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginTop: '4px' }}>{sub}</div>}
    </div>
  )

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
        <p>Carregando seus dados...</p>
      </div>
    </div>
  )

  const firstName = profile?.full_name?.split(' ')[0] || 'você'

  return (
    <div style={{ animation: 'slideUp 0.4s ease-out' }}>
      <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:translateY(0) } }`}</style>

      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', color: '#fff', marginBottom: '0.25rem' }}>
          Olá, {firstName}! 👋
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)' }}>
          {format(new Date(), "EEEE, d 'de' MMMM", { locale: ptBR })}
        </p>
      </div>

      {/* Quick actions */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {[
          { href: '/dashboard/records?tab=weight', label: '+ Registrar peso', color: '#1db97a' },
          { href: '/dashboard/records?tab=workout', label: '+ Treino', color: '#6366f1' },
          { href: '/dashboard/records?tab=run', label: '+ Corrida', color: '#f59e0b' },
        ].map(a => (
          <Link key={a.href} href={a.href} style={{
            background: 'rgba(255,255,255,0.05)', border: `1px solid ${a.color}30`,
            borderRadius: '10px', padding: '8px 16px', textDecoration: 'none',
            color: a.color, fontSize: '0.85rem', fontWeight: 600
          }}>
            {a.label}
          </Link>
        ))}
      </div>

      {/* Stats cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {card('⚖️', 'Peso atual', currentWeight ? `${currentWeight} kg` : '—', profile?.goal_weight_kg ? `Meta: ${profile.goal_weight_kg} kg` : undefined)}
        {card('📉', 'Variação total', weightDiff !== null ? `${weightDiff > 0 ? '+' : ''}${weightDiff.toFixed(1)} kg` : '—', 'desde o início', weightDiff !== null && weightDiff < 0 ? '#1db97a' : weightDiff !== null && weightDiff > 0 ? '#f87171' : '#fff')}
        {card('🏋️', 'Treinos (30d)', `${workouts.length}`, `${totalWorkoutMins} min total`, '#6366f1')}
        {card('🏃', 'Corridas (30d)', `${runs.length}`, `${totalRunKm.toFixed(1)} km`, '#f59e0b')}
        {card('⏱️', 'Minutos treino', `${totalWorkoutMins + totalRunMins}`, 'últimos 30 dias')}
        {profile?.goal_weight_kg && currentWeight && card('🎯', 'Para a meta', `${Math.abs(currentWeight - profile.goal_weight_kg).toFixed(1)} kg`, currentWeight > profile.goal_weight_kg ? 'a perder' : '✅ meta batida', '#1db97a')}
      </div>

      {/* Weight chart */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', color: '#fff', marginBottom: '1.5rem' }}>
          📈 Evolução do Peso (últimos 30 registros)
        </h2>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
              <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} domain={['auto', 'auto']} />
              <Tooltip
                contentStyle={{ background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#fff' }}
                formatter={(v: number) => [`${v} kg`, 'Peso']}
              />
              <Line type="monotone" dataKey="peso" stroke="#1db97a" strokeWidth={2.5} dot={{ fill: '#1db97a', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.3)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📊</div>
            <p>Nenhum registro ainda.</p>
            <Link href="/dashboard/records?tab=weight" style={{ color: '#1db97a', textDecoration: 'none', fontWeight: 600 }}>
              Adicionar primeiro registro →
            </Link>
          </div>
        )}
      </div>

      {/* Recent activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', color: '#fff', marginBottom: '1rem' }}>🏋️ Últimos treinos</h3>
          {workouts.slice(-4).reverse().map(w => (
            <div key={w.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>{w.workout_type}</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>{w.duration_minutes}min</span>
            </div>
          ))}
          {workouts.length === 0 && <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>Sem treinos registrados.</p>}
        </div>

        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', color: '#fff', marginBottom: '1rem' }}>🏃 Últimas corridas</h3>
          {runs.slice(-4).reverse().map(r => (
            <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>{r.distance_km ? `${r.distance_km} km` : `${r.duration_minutes} min`}</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>{r.duration_minutes}min</span>
            </div>
          ))}
          {runs.length === 0 && <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>Sem corridas registradas.</p>}
        </div>
      </div>
    </div>
  )
}
