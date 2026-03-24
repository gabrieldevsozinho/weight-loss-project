'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function SubscriptionPage() {
  const [sub, setSub] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: profile } = await supabase.from('profiles').select('tenant_id').eq('id', user.id).single()
      if (!profile) return
      const { data } = await supabase.from('subscriptions').select('*, plans(*)').eq('tenant_id', profile.tenant_id).single()
      setSub(data)
      setLoading(false)
    }
    load()
  }, [])

  async function handleCheckout() {
    setCheckoutLoading(true)
    const res = await fetch('/api/stripe/checkout', { method: 'POST' })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else setCheckoutLoading(false)
  }

  const statusConfig: Record<string, { label: string, color: string, bg: string }> = {
    trialing: { label: '🎉 Trial gratuito', color: '#1db97a', bg: 'rgba(29,185,122,0.12)' },
    active: { label: '✅ Ativo', color: '#1db97a', bg: 'rgba(29,185,122,0.12)' },
    canceled: { label: '❌ Cancelado', color: '#f87171', bg: 'rgba(239,68,68,0.12)' },
    past_due: { label: '⚠️ Pagamento pendente', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
    paused: { label: '⏸️ Pausado', color: '#6b7280', bg: 'rgba(107,114,128,0.12)' },
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.4)' }}>Carregando assinatura...</div>
  )

  const status = sub?.status || 'trialing'
  const cfg = statusConfig[status] || statusConfig.trialing
  const isActive = ['active', 'trialing'].includes(status)

  return (
    <div>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', color: '#fff', marginBottom: '2rem' }}>Assinatura</h1>

      <div style={{ maxWidth: '560px' }}>
        {/* Status Card */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            <div>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.2rem', color: '#fff', marginBottom: '0.5rem' }}>
                {sub?.plans?.name || 'Plano Mensal'}
              </h2>
              <div style={{ background: cfg.bg, color: cfg.color, borderRadius: '100px', padding: '4px 12px', fontSize: '0.8rem', fontWeight: 600, display: 'inline-block' }}>
                {cfg.label}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800, color: '#1db97a' }}>R$ 18</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>/mês</div>
            </div>
          </div>

          {sub?.trial_end && status === 'trialing' && (
            <div style={{ background: 'rgba(29,185,122,0.08)', border: '1px solid rgba(29,185,122,0.2)', borderRadius: '10px', padding: '12px', marginBottom: '1.5rem' }}>
              <p style={{ color: '#1db97a', fontSize: '0.85rem' }}>
                ✨ Trial grátis até {format(new Date(sub.trial_end), "dd 'de' MMMM", { locale: ptBR })}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginTop: '4px' }}>
                Assine antes de vencer para não perder o acesso.
              </p>
            </div>
          )}

          {sub?.current_period_end && status === 'active' && (
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Próxima cobrança: <b style={{ color: '#fff' }}>{format(new Date(sub.current_period_end), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</b>
            </div>
          )}

          {/* Features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '2rem' }}>
            {['Registros ilimitados de peso', 'Medidas corporais', 'Treinos e corridas', 'Gráficos e analytics avançados', 'Histórico completo', 'Suporte por email'].map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>
                <span style={{ color: '#1db97a' }}>✓</span> {f}
              </div>
            ))}
          </div>

          {!isActive || status === 'trialing' ? (
            <button onClick={handleCheckout} disabled={checkoutLoading} style={{
              width: '100%', background: 'linear-gradient(135deg,#1db97a,#0fa866)', border: 'none',
              borderRadius: '10px', padding: '14px', color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: 'pointer'
            }}>
              {checkoutLoading ? 'Redirecionando...' : status === 'trialing' ? '💳 Assinar por R$ 18/mês' : '🔄 Reativar assinatura'}
            </button>
          ) : (
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', textAlign: 'center' }}>
              Gerencie sua assinatura pelo email de cobrança ou entre em contato com o suporte.
            </div>
          )}
        </div>

        {/* FAQ */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', color: '#fff', marginBottom: '1rem', fontSize: '1rem' }}>Perguntas frequentes</h3>
          {[
            ['Como cancelo?', 'Você pode cancelar a qualquer momento. Seu acesso continua até o fim do período pago.'],
            ['Meus dados ficam salvos?', 'Sim, seus dados ficam preservados mesmo com assinatura inativa.'],
            ['Posso mudar de plano?', 'Em breve teremos planos anuais com desconto.'],
          ].map(([q, a]) => (
            <div key={q} style={{ marginBottom: '1rem' }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '4px' }}>{q}</p>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem', lineHeight: 1.5 }}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
