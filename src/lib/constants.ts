import type { CountryCode, PaymentMethod, WalletAsset } from '#/types'
import {
  ArrowRightLeft,
  Banknote,
  Bitcoin,
  BitcoinIcon,
  CircleDollarSign,
  Coins,
  CreditCard,
  Gem,
  Phone,
  Sparkles,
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

export const walletAssets: WalletAsset[] = [
  {
    id: 'bitcoin',
    Icon: Bitcoin,
    name: 'Bitcoin',
    slug: 'bitcoin',
    blockchain: 'Bitcoin',
    standard: 'native',
    symbol: 'BTC',
  },
  {
    id: 'tether',
    Icon: Coins,
    name: 'Tether',
    slug: 'tether',
    blockchain: 'Ethereum',
    standard: 'ERC-20',
    symbol: 'USDT',
  },
  {
    id: 'quidax-token',
    Icon: Sparkles,
    name: 'Quidax Token',
    slug: 'quidax-token',
    blockchain: 'Ethereum',
    standard: 'ERC-20',
    symbol: 'QDX',
  },
  {
    id: 'ethereum',
    Icon: Gem,
    name: 'Ethereum',
    slug: 'ethereum',
    blockchain: 'Ethereum',
    standard: 'native',
    symbol: 'ETH',
  },
  {
    id: 'litecoin',
    Icon: BitcoinIcon,
    name: 'Litecoin',
    slug: 'litecoin',
    blockchain: 'Litecoin',
    standard: 'native',
    symbol: 'LTC',
  },
  {
    id: 'usd-coin',
    Icon: CircleDollarSign,
    name: 'USD Coin',
    slug: 'usd-coin',
    blockchain: 'Ethereum',
    standard: 'ERC-20',
    symbol: 'USDC',
  },
]
