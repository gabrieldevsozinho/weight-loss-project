import Link from 'next/link'

const features = [
  { icon: '⚖️', title: 'Evolução de Peso', desc: 'Registre seu peso diariamente e veja gráficos da sua evolução ao longo do tempo.' },
  { icon: '📏', title: 'Medidas Corporais', desc: 'Acompanhe cintura, braço, peito, quadril e muito mais em um só lugar.' },
  { icon: '🏋️', title: 'Treinos de Academia', desc: 'Registre duração, tipo e intensidade dos seus treinos.' },
  { icon: '🏃', title: 'Corrida e Cardio', desc: 'Monitore distância, tempo e ritmo médio das suas corridas.' },
  { icon: '📊', title: 'Analytics Avançados', desc: 'Gráficos detalhados com filtros por período, correlações e tendências.' },
  { icon: '🎯', title: 'Metas Personalizadas', desc: 'Defina seu peso meta e acompanhe o progresso em tempo real.' },
]

const faqs = [
  { q: 'Posso experimentar antes de pagar?', a: 'Sim! Você tem 7 dias de trial grátis ao criar sua conta. Sem cartão de crédito necessário.' },
  { q: 'Como funciona o cancelamento?', a: 'Você pode cancelar a qualquer momento. Seu acesso continua até o fim do período pago.' },
  { q: 'Meus dados ficam seguros?', a: 'Todos os dados são isolados por conta (multi-tenant) e protegidos com criptografia de ponta.' },
  { q: 'Posso usar no celular?', a: 'Sim, o WeightTrack é totalmente responsivo e funciona perfeitamente em qualquer dispositivo.' },
  { q: 'Existe plano anual?', a: 'Em breve! Por agora temos o plano mensal de R$ 18,00 com acesso completo.' },
]

export default function LandingPage() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#0a0f1a', color: '#f0f4ff', minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(10,15,26,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 2rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '10px',
            background: 'linear-gradient(135deg, #1db97a, #0fa866)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px'
          }}>⚡</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#fff' }}>WeightTrack</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/auth/login" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem' }}>
            Entrar
          </Link>
          <Link href="/auth/signup" style={{
            background: 'linear-gradient(135deg, #1db97a, #0fa866)',
            color: '#fff', textDecoration: 'none', padding: '8px 20px',
            borderRadius: '8px', fontWeight: 600, fontSize: '0.9rem'
          }}>
            Começar grátis
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '6rem 2rem 4rem',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(29,185,122,0.15) 0%, transparent 60%)',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(29,185,122,0.12)', border: '1px solid rgba(29,185,122,0.3)',
          borderRadius: '100px', padding: '6px 16px', marginBottom: '2rem',
          fontSize: '0.85rem', color: '#1db97a', fontWeight: 500
        }}>
          <span>✨</span> 7 dias grátis — sem cartão de crédito
        </div>

        <h1 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          lineHeight: 1.1, marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }}>
          Sua transformação<br />
          <span style={{
            background: 'linear-gradient(135deg, #1db97a, #0fa866)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>começa com dados</span>
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'rgba(255,255,255,0.6)',
          maxWidth: '600px', marginBottom: '3rem', lineHeight: 1.7
        }}>
          Monitore peso, medidas, treinos e corridas. Visualize sua evolução com gráficos poderosos.
          Tome decisões com base em dados reais.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/auth/signup" style={{
            background: 'linear-gradient(135deg, #1db97a, #0fa866)',
            color: '#fff', textDecoration: 'none',
            padding: '16px 36px', borderRadius: '12px',
            fontWeight: 700, fontSize: '1.05rem',
            boxShadow: '0 0 40px rgba(29,185,122,0.35)',
            display: 'inline-flex', alignItems: 'center', gap: '8px'
          }}>
            Começar agora →
          </Link>
          <Link href="/auth/login" style={{
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
            padding: '16px 36px', borderRadius: '12px',
            fontWeight: 600, fontSize: '1.05rem'
          }}>
            Já tenho conta
          </Link>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: '3rem', marginTop: '4rem', flexWrap: 'wrap', justifyContent: 'center'
        }}>
          {[['R$ 18', '/mês'], ['7 dias', 'trial grátis'], ['100%', 'seguro']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 800, color: '#1db97a' }}>{val}</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: '1rem' }}>
            Tudo que você precisa
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem' }}>
            Ferramentas completas para sua evolução física
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {features.map((f) => (
            <div key={f.title} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px', padding: '2rem',
              transition: 'border-color 0.2s',
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', marginBottom: '0.5rem', color: '#fff' }}>{f.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{
        padding: '6rem 2rem',
        background: 'radial-gradient(ellipse at 50% 100%, rgba(29,185,122,0.1) 0%, transparent 60%)'
      }}>
        <div style={{ maxWidth: '480px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: '0.5rem' }}>
            Preço simples e justo
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '3rem' }}>Um plano, acesso completo.</p>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(29,185,122,0.4)',
            borderRadius: '24px', padding: '3rem 2rem',
            boxShadow: '0 0 60px rgba(29,185,122,0.12)'
          }}>
            <div style={{ marginBottom: '0.5rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Plano Mensal</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '4rem', fontWeight: 800, color: '#1db97a', lineHeight: 1 }}>
              R$ 18
            </div>
            <div style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2rem' }}>/mês</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem', textAlign: 'left' }}>
              {['✓ Registros ilimitados', '✓ Gráficos e analytics avançados', '✓ Histórico completo', '✓ Metas personalizadas', '✓ Suporte prioritário', '✓ 7 dias grátis para testar'].map(item => (
                <div key={item} style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>{item}</div>
              ))}
            </div>

            <Link href="/auth/signup" style={{
              display: 'block', background: 'linear-gradient(135deg, #1db97a, #0fa866)',
              color: '#fff', textDecoration: 'none', padding: '16px',
              borderRadius: '12px', fontWeight: 700, fontSize: '1rem',
              textAlign: 'center'
            }}>
              Começar trial grátis
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '6rem 2rem', maxWidth: '720px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', textAlign: 'center', marginBottom: '3rem' }}>
          Perguntas frequentes
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq) => (
            <div key={faq.q} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px', padding: '1.5rem'
            }}>
              <h4 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', marginBottom: '0.5rem', color: '#fff' }}>{faq.q}</h4>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.6 }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section style={{ padding: '6rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: '1rem' }}>
          Pronto para começar?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
          Junte-se a quem já está transformando o corpo com dados.
        </p>
        <Link href="/auth/signup" style={{
          background: 'linear-gradient(135deg, #1db97a, #0fa866)',
          color: '#fff', textDecoration: 'none',
          padding: '18px 48px', borderRadius: '14px',
          fontWeight: 700, fontSize: '1.1rem',
          boxShadow: '0 0 40px rgba(29,185,122,0.4)',
          display: 'inline-block'
        }}>
          Criar conta grátis →
        </Link>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '2rem', textAlign: 'center',
        color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem'
      }}>
        © 2025 WeightTrack. Todos os direitos reservados.
      </footer>
    </div>
  )
}
