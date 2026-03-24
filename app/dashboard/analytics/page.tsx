'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart, Area } from 'recharts'
import { format, subDays, subMonths } from 'date-fns'
import { ptBR } from 'date-fns/locale'

type Period = '7d' | '30d' | '90d' | '6m' | '12m'

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>('30d')
  const [weightData, setWeightData] = useState<{date:string,peso:number,gordura?:number}[]>([])
  const [activityData, setActivityData] = useState<{date:string,treino:number,corrida:number}[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const periodDays = { '7d': 7, '30d': 30, '90d': 90, '6m': 180, '12m': 365 }

  useEffect(() => {
    async function load() {
      setLoading(true)
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const since = subDays(new Date(), periodDays[period]).toISOString().split('T')[0]

      const [w, wo, r] = await Promise.all([
        supabase.from('weight_records').select('*').eq('user_id', user.id).gte('recorded_at', since).order('recorded_at'),
        supabase.from('workout_records').select('*').eq('user_id', user.id).gte('recorded_at', since).order('recorded_at'),
        supabase.from('run_records').select('*').eq('user_id', user.id).gte('recorded_at', since).order('recorded_at'),
      ])

      setWeightData((w.data || []).map(r => ({
        date: format(new Date(r.recorded_at), 'dd/MM', { locale: ptBR }),
        peso: r.weight_kg,
        gordura: r.body_fat_percentage || undefined,
      })))

      // Aggregate activity by week
      const actMap: Record<string, {treino:number, corrida:number}> = {}
      ;(wo.data || []).forEach(w => {
        const k = format(new Date(w.recorded_at), 'dd/MM')
        if (!actMap[k]) actMap[k] = { treino: 0, corrida: 0 }
        actMap[k].treino += w.duration_minutes
      })
      ;(r.data || []).forEach(r => {
        const k = format(new Date(r.recorded_at), 'dd/MM')
        if (!actMap[k]) actMap[k] = { treino: 0, corrida: 0 }
        actMap[k].corrida += r.duration_minutes
      })
      setActivityData(Object.entries(actMap).map(([date, v]) => ({ date, ...v })))
      setLoading(false)
    }
    load()
  }, [period])

  const periods: {value: Period, label: string}[] = [
    { value: '7d', label: '7 dias' },
    { value: '30d', label: '30 dias' },
    { value: '90d', label: '90 dias' },
    { value: '6m', label: '6 meses' },
    { value: '12m', label: '12 meses' },
  ]

  const tooltipStyle = { background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#fff' }
  const chartCard = (title: string, content: React.ReactNode) => (
    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' }}>
      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', color: '#fff', marginBottom: '1.5rem' }}>{title}</h3>
      {content}
    </div>
  )

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', color: '#fff' }}>Analytics</h1>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '10px' }}>
          {periods.map(p => (
            <button key={p.value} onClick={() => setPeriod(p.value)} style={{
              padding: '6px 14px', borderRadius: '7px', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
              background: period === p.value ? 'rgba(29,185,122,0.2)' : 'transparent',
              color: period === p.value ? '#1db97a' : 'rgba(255,255,255,0.5)',
            }}>{p.label}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.4)' }}>Carregando analytics...</div>
      ) : (
        <>
          {chartCard('📈 Evolução do Peso',
            weightData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <ComposedChart data={weightData}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1db97a" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1db97a" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} domain={['auto','auto']} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v:number, n:string) => [`${v}${n==='gordura'?'%':' kg'}`, n==='peso'?'Peso':'% Gordura']} />
                  <Legend />
                  <Area type="monotone" dataKey="peso" fill="url(#weightGrad)" stroke="#1db97a" strokeWidth={2} name="peso" />
                  <Line type="monotone" dataKey="gordura" stroke="#f59e0b" strokeWidth={2} dot={false} name="gordura" />
                </ComposedChart>
              </ResponsiveContainer>
            ) : <div style={{textAlign:'center',padding:'2rem',color:'rgba(255,255,255,0.3)'}}>Sem dados de peso nesse período.</div>
          )}

          {chartCard('🏃 Atividade Física (minutos por dia)',
            activityData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v:number, n:string) => [`${v} min`, n==='treino'?'Academia':'Corrida']} />
                  <Legend />
                  <Bar dataKey="treino" fill="#6366f1" radius={[4,4,0,0]} name="treino" />
                  <Bar dataKey="corrida" fill="#f59e0b" radius={[4,4,0,0]} name="corrida" />
                </BarChart>
              </ResponsiveContainer>
            ) : <div style={{textAlign:'center',padding:'2rem',color:'rgba(255,255,255,0.3)'}}>Sem dados de atividade nesse período.</div>
          )}

          {/* Summary stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {[
              { icon: '📊', label: 'Registros de peso', value: String(weightData.length) },
              { icon: '⚖️', label: 'Variação no período', value: weightData.length >= 2 ? `${(weightData[weightData.length-1].peso - weightData[0].peso).toFixed(1)} kg` : '—' },
              { icon: '🏋️', label: 'Total treino', value: `${activityData.reduce((a,d)=>a+d.treino,0)} min` },
              { icon: '🏃', label: 'Total corrida', value: `${activityData.reduce((a,d)=>a+d.corrida,0)} min` },
            ].map(s => (
              <div key={s.label} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1.25rem' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{s.icon}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
