'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/dashboard/records', label: 'Registros', icon: '✏️' },
  { href: '/dashboard/history', label: 'Histórico', icon: '📋' },
  { href: '/dashboard/analytics', label: 'Analytics', icon: '📈' },
  { href: '/dashboard/subscription', label: 'Assinatura', icon: '💳' },
  { href: '/dashboard/profile', label: 'Perfil', icon: '👤' },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [mobileOpen, setMobileOpen] = useState(false)

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0d1117', fontFamily: "'DM Sans', sans-serif", color: '#e6edf3' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, background: '#0a0f1a', borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', flexDirection: 'column', padding: '1.5rem 1rem',
        position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 50,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2.5rem', padding: '0 0.5rem' }}>
          <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'linear-gradient(135deg,#1db97a,#0fa866)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>⚡</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>WeightTrack</span>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1 }}>
          {navItems.map(item => {
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 12px', borderRadius: '10px', marginBottom: '4px',
                textDecoration: 'none', fontSize: '0.9rem', fontWeight: active ? 600 : 400,
                background: active ? 'rgba(29,185,122,0.15)' : 'transparent',
                color: active ? '#1db97a' : 'rgba(255,255,255,0.6)',
                border: active ? '1px solid rgba(29,185,122,0.25)' : '1px solid transparent',
                transition: 'all 0.15s'
              }}>
                <span>{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <button onClick={handleLogout} style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '10px 12px', borderRadius: '10px', width: '100%',
          background: 'transparent', border: '1px solid transparent',
          color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '0.9rem',
        }}>
          <span>🚪</span> Sair
        </button>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: 240, flex: 1, padding: '2rem', maxWidth: 'calc(100vw - 240px)' }}>
        {children}
      </main>
    </div>
  )
}
