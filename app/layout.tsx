import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WeightTrack — Sua evolução, seu ritmo',
  description: 'Monitore seu peso, medidas e treinos com gráficos avançados. O app definitivo para sua transformação corporal.',
  keywords: 'perda de peso, monitoramento, fitness, treino, corrida',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
