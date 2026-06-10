import { clsx } from 'clsx'
import type { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { CRYPTO_CURRENCIES } from './constants'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number = 0, currency: string = 'NGN') {
  // Check if currency is a crypto currency
  if (
    CRYPTO_CURRENCIES.includes(currency as (typeof CRYPTO_CURRENCIES)[number])
  ) {
    return `${new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 8,
    }).format(value)} ${currency}`
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatTime(seconds: number) {
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${hrs}:${pad(mins)}:${pad(secs)}`
}

export function splitPhoneNumber(
  phone?: string,
  pos: number = 10,
): [string | null, string | null] {
  if (!phone) {
    return [null, null]
  }

  const number = phone.slice(-pos) || null
  const countryCode = phone.slice(0, -pos) || null

  return [countryCode, number]
}

export function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4)
  if (digits.length <= 2) return digits
  let month = digits.slice(0, 2)
  if (parseInt(month, 10) > 12) month = '12'
  if (month === '00') month = '01'
  return `${month}/${digits.slice(2)}`
}

export function formatCardNumber(digits: string) {
  return digits.replace(/(.{4})/g, '$1 ').trim()
}
