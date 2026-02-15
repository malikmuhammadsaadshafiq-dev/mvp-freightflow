import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function calculateShippingCost(weight: number, length: number, width: number, height: number, distance: number): number {
  const dimensionalWeight = (length * width * height) / 166
  const billableWeight = Math.max(weight, dimensionalWeight)
  const baseRate = 5.50
  const perPoundRate = 0.85
  const distanceMultiplier = distance > 1000 ? 1.4 : distance > 500 ? 1.2 : 1.0
  return Math.round((baseRate + (billableWeight * perPoundRate)) * distanceMultiplier * 100) / 100
}