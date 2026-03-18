import type { CountryCode, PaymentMethod } from '#/types'
import {
  ArrowRightLeft,
  Banknote,
  BitcoinIcon,
  CreditCard,
  Phone,
} from 'lucide-react'

export const MINIMUM_PAYOUT_AMOUNT = 1000

export const PUBLIC_PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'bank_transfer',
    label: 'Transfer',
    icon: ArrowRightLeft,
    disabled: true,
  },
  { id: 'mobile_money', label: 'Mobile', icon: null },
]

export const PAYMENT_METHODS: (PaymentMethod & { description: string })[] = [
  {
    id: 'bank_transfer',
    label: 'Bank Transfer',
    description: 'Securely transfer from your banking app.',
    icon: Banknote,
  },
  {
    id: 'crypto',
    label: 'Crypto',
    description: 'Pay with BTC, ETH, or USDT',
    icon: BitcoinIcon,
  },
  {
    id: 'mobile_money',
    label: 'Mobile Money',
    description: 'Pay with MTN, Airtel, M-Pesa and more.',
    icon: Phone,
  },
  {
    id: 'card',
    label: 'Card',
    description: 'Pay instantly with debit or credit card.',
    icon: CreditCard,
    disabled: true,
  },
]

export const SUPPORTED_MOBILE_MONEY_COUNTRIES: CountryCode[] = [
  {
    name: 'Nigeria',
    dial_code: '+234',
    code: 'NG',
  },
  {
    name: 'Kenya',
    dial_code: '+254',
    code: 'KE',
  },
  {
    name: 'Ghana',
    dial_code: '+233',
    code: 'GH',
  },
  {
    name: 'Cameroon',
    dial_code: '+237',
    code: 'CM',
  },
  {
    name: 'Ivory Coast',
    dial_code: '+225',
    code: 'CI',
  },
  {
    name: 'Egypt',
    dial_code: '+20',
    code: 'EG',
  },
  {
    name: 'Tanzania',
    dial_code: '+255',
    code: 'TZ',
  },
]

export const CURRENCIES = {
  NIGERIA: 'NGN',
  KENYA: 'KES',
  GHANA: 'GES',
  CAMEROON: 'XAF',
  IVORY_COAST: 'XOF',
  EGYPT: 'EGP',
  TANZANIA: 'TZS',
} as const

export const PAYMENT_CHANNELS = {
  CARD: 'card',
  BANK_TRANSFER: 'bank_transfer',
  CRYPTO: 'crypto',
  BANK: 'bank',
  MOBILE_MONEY: 'mobile_money',
} as const

export const CRYPTO_CURRENCIES = ['USDT', 'BTC', 'ETH'] as const

// export const walletAssets: WalletAsset[] = [
//   {
//     id: 'bitcoin',
//     Icon: Bitcoin,
//     name: 'Bitcoin',
//     symbol: 'BTC',
//   },
//   {
//     id: 'tether',
//     Icon: Tether,
//     name: 'Tether',
//     symbol: 'USDT',
//   },
//   {
//     id: 'quidax-token',
//     Icon: Quidax,
//     name: 'Quidax Token',
//     symbol: 'QDX',
//   },
//   {
//     id: 'ethereum',
//     Icon: Ethereum,
//     name: 'Ethereum',
//     symbol: 'ETH',
//   },
//   {
//     id: 'litecoin',
//     Icon: Litecoin,
//     name: 'Litecoin',
//     symbol: 'LTC',
//   },
//   {
//     id: 'usd-coin',
//     Icon: DollarCoin,
//     name: 'USD Coin',
//     symbol: 'USDC',
//   },
// ]
