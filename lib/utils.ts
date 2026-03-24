import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatWeight(kg: number, unit: 'metric' | 'imperial' = 'metric') {
  if (unit === 'imperial') {
    return `${(kg * 2.20462).toFixed(1)} lbs`
  }
  return `${kg.toFixed(1)} kg`
}

export function formatPace(secondsPerKm: number) {
  const minutes = Math.floor(secondsPerKm / 60)
  const seconds = secondsPerKm % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')} /km`
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes}min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}min` : `${h}h`
}

export function formatCurrency(cents: number, currency = 'BRL') {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency,
  }).format(cents / 100)
}

export function getWeightChange(current: number, initial: number) {
  const diff = current - initial
  return {
    value: Math.abs(diff),
    direction: diff < 0 ? 'lost' : diff > 0 ? 'gained' : 'maintained',
    formatted: `${diff > 0 ? '+' : ''}${diff.toFixed(1)} kg`,
  }
}
