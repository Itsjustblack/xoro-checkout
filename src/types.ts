import type { LucideIcon } from 'lucide-react'
import type {
  PAYMENT_CHANNELS,
  CURRENCIES,
  CRYPTO_CURRENCIES,
} from './lib/constants'

export type Mode = 'test' | 'live'
export type CheckoutType = 'static' | 'dynamic'
export type ChargeType = 'one_time' | 'recurring'
export type PaymentChannel =
  (typeof PAYMENT_CHANNELS)[keyof typeof PAYMENT_CHANNELS]
type TransactionType = 'credit' | 'debit'
export type Status = 'success' | 'abandoned' | 'pending' | 'failed'
type Currency = (typeof CURRENCIES)[keyof typeof CURRENCIES]
export type CryptoCurrency = (typeof CRYPTO_CURRENCIES)[number]

export type BankAccount = {
  bank_code: string
  account_number: string
}

export type PaymentMethod = {
  id: PaymentChannel
  label: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>> | null
  disabled?: boolean
}

export type InitCheckoutPayload = {
  reference: string
  customer_email: string
  narration: string | null
  amount: number
  channel?: PaymentChannel
  currency: Currency | CryptoCurrency
}

export type InitCheckoutPayloadV2 = {
  reference: string
  datetime: string
  channel: PaymentChannel
  mobile_money_number?: string
}

export type AuthorizeMobileMoneyPayloadV2 = {
  reference: string
  datetime: string
  otp: string
}
export interface PublicCheckoutLink {
  id: number
  type: 'credit'
  mode: Mode
  reference: string
  currency: Currency
  status: Status
  amount: number
  charge: number
  processor_reference: string
  customer: {
    name: string | null
    email: string
  }

  details: { [key: string]: any } | null
}

export interface CheckoutLink {
  id: string
  reference: string
  title: string
  merchant_id: string
  url: string
  description: string
  amount_type: CheckoutType
  mode: Mode
  type: ChargeType
  currency: Currency
  amount: number
  max_uses: number
  current_uses: number
  redirect_url: string
  expires_at: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export type VerifyTransactionPayload = {
  reference: string
  customer_email: string
  merchant_id: string
}

export type VerifyTransaction = {
  id: number
  type: TransactionType
  mode: Mode
  reference: string
  status: Status
  amount: number
  charge: number
  processor_reference: string
  processor: string
  customer: {
    name: string | null
    email: string
  }
  details: string | null
  created_at: string
}

export type CheckoutResponseBase = {
  status: boolean
  reference: string
  currency: string
  amount: number
  fee: number
  customer_email: string
  merchant_id: string
}

export type CheckoutCryptoResponse = CheckoutResponseBase & {
  payment_address: string
  standard: string
  blockchain: string
  payment_currency: string
  qr_code: string
  qr_uri: string
}

export type CheckoutTransferResponse = {
  status: boolean
  reference: string
  seconds_until_expiry: number
  merchant_id: string
  processor_reference: string
  currency: 'NGN'
  customer_email: string
  amount: number
  fee: number
  bank_account: {
    account_name: string
    account_number: string
    bank_name: string
    bank_code: string
    expiry_date: string
  }
  redirect_url: string
}

export type CheckoutMobileMoneyResponse = {
  status: boolean
  auth_required: boolean
  auth_type: string
  message: string
  reference: string
}

export type CheckoutCardResponse = CheckoutResponseBase & {
  processor_reference: string
  checkout_url: string
}

export type CheckoutResponses =
  | CheckoutTransferResponse
  | CheckoutCardResponse
  | CheckoutCryptoResponse

export interface ICrypto {
  id: string
  name: string
  slug: string
  blockchain: string
  standard: string
  symbol: string
}

export type CountryCode = {
  name: string
  dial_code: string
  code: string
}

export type WalletAsset = ICrypto & {
  Icon: LucideIcon
}
