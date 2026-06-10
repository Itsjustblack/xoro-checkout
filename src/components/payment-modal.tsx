import { useCheckoutContext } from '#/context/checkout-context'
import { useCountdown } from '#/hooks/use-countdown'
import { useMinLoading } from '#/hooks/use-min-loading'
import {
  getCheckoutDashboardInfo,
  initializeTransfer,
  initializeCardPayment,
  initializeCryptoPayment,
  verifyTransaction,
} from '#/lib/api'
import { PAYMENT_CHANNELS } from '#/lib/constants'
import { formatCurrency } from '#/lib/utils'
import type {
  CheckoutTransferResponse,
  CheckoutCryptoResponse,
  PaymentChannel,
  CryptoCurrency,
} from '#/types'
import { useQuery, useMutation, useMutationState } from '@tanstack/react-query'
import { useState } from 'react'
import { CopyButton } from './copy-button'
import CryptoList from './crypto-list'
import PaymentMethods from './payment-methods'
import { Button } from './ui/button'

const TRANSFER_MUTATION_KEY = ['transfer'] as const
const CARD_MUTATION_KEY = ['card'] as const

interface BankTransferViewProps {
  transferData: CheckoutTransferResponse
  isVerifying: boolean
  onVerify: () => void
}

function BankTransferView({
  transferData,
  isVerifying,
  onVerify,
}: BankTransferViewProps) {
  const countdown = useCountdown(transferData.seconds_until_expiry)

  return (
    <>
      <div className="flex flex-col gap-y-5 w-full capitalize">
        <div className="p-4 border border-brand-primary/10 rounded-[12px] w-full">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-text-muted inline-block">
              Account Name
            </span>
            <div className="font-bold text-primary font-secondary text-2xl">
              {transferData.bank_account.account_name}
            </div>
          </div>
        </div>

        <div className="p-4 border border-brand-primary/10 rounded-[12px] w-full">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-text-muted inline-block">
              Bank Name
            </span>
            <div className="font-bold text-primary font-secondary text-2xl">
              {transferData.bank_account.bank_name}
            </div>
          </div>
        </div>

        <div className="p-4 border border-brand-primary/10 has-[button:hover]:bg-brand-primary/2 has-[button:hover]:border-brand-primary rounded-[12px] w-full transition-all duration-100 ease-out">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-text-muted inline-block">
                Account Number
              </span>
              <div className="font-bold text-brand-primary font-secondary text-2xl">
                {transferData.bank_account.account_number}
              </div>
            </div>
            <CopyButton value={transferData.bank_account.account_number} />
          </div>
        </div>
      </div>

      <p className="text-text-muted text-sm text-center font-secondary mt-2 mb-6">
        Transaction expires in{' '}
        <span className="font-bold text-brand-primary">
          {countdown.formatted}
        </span>
      </p>

      <div className="mt-auto w-full">
        <Button
          onClick={onVerify}
          disabled={isVerifying}
          className="bg-brand-primary w-full shadow-xs capitalize py-7 font-secondary rounded-xl text-lg font-semibold"
        >
          {isVerifying ? 'Verifying...' : "I've Sent The Money"}
        </Button>
      </div>
    </>
  )
}

interface CryptoPaymentViewProps {
  cryptoData: CheckoutCryptoResponse
  isVerifying: boolean
  onVerify: () => void
}

function CryptoPaymentView({
  cryptoData,
  isVerifying,
  onVerify,
}: CryptoPaymentViewProps) {
  return (
    <>
      <div className="flex flex-col items-center">
        <img
          src={cryptoData.qr_code}
          alt="Crypto payment QR code"
          width={140}
          height={140}
          className="rounded-xl"
        />
        <p className="text-text-secondary font-secondary font-medium text-xs text-center mt-2.5">
          Scan this QR code with your wallet.
        </p>
      </div>

      <div className="flex items-center gap-3 w-full">
        <div className="flex-1 border-t border-surface-6" />
        <span className="text-xs text-text-muted font-secondary font-medium">
          OR
        </span>
        <div className="flex-1 border-t border-surface-6" />
      </div>

      <div className="flex flex-col w-full gap-3 capitalize">
        <div className="p-4 border border-brand-primary/10 has-[button:hover]:bg-brand-primary/2 has-[button:hover]:border-brand-primary rounded-[12px] w-full transition-all duration-100 ease-out">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-text-muted inline-block">
                Amount
              </span>
              <div className="font-bold text-brand-primary font-secondary text-xl">
                {cryptoData.amount} {cryptoData.payment_currency}
              </div>
            </div>
            <CopyButton
              value={`${cryptoData.amount} ${cryptoData.payment_currency}`}
            />
          </div>
        </div>

        <div className="p-4 border border-brand-primary/10 has-[button:hover]:bg-brand-primary/2 has-[button:hover]:border-brand-primary rounded-[12px] w-full transition-all duration-100 ease-out">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-text-muted inline-block">
                Address
              </span>
              <div className="font-bold text-brand-primary font-secondary text-xl text-wrap break-all">
                {cryptoData.payment_address}
              </div>
            </div>
            <CopyButton value={cryptoData.payment_address} />
          </div>
        </div>
      </div>

      <Button
        onClick={onVerify}
        disabled={isVerifying}
        className="bg-brand-primary w-full shadow-xs capitalize py-7 font-secondary rounded-xl text-lg font-semibold mt-auto"
      >
        {isVerifying ? 'Verifying...' : "I've Sent The Money"}
      </Button>
    </>
  )
}

function LoadingView() {
  return (
    <div className="flex flex-col items-center gap-4 mt-12">
      <div className="relative flex items-center justify-center size-20">
        <span className="absolute inset-0 rounded-full border-2 border-brand-primary/20 animate-[radar-ping_2.4s_ease-out_infinite]" />
        <span className="absolute inset-3 rounded-full border-2 border-brand-primary/40 animate-[radar-ping_2.4s_ease-out_0.6s_infinite]" />
        <div
          className="relative z-10 w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center"
          style={{
            boxShadow:
              '0 4px 6px rgba(45,16,135,0.3), 0 10px 15px rgba(45,16,135,0.3)',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="animate-spin"
            style={{ animationDuration: '1.2s' }}
          >
            <path
              opacity="0.25"
              d="M1.667 10C1.667 14.599 5.401 18.333 10 18.333C14.599 18.333 18.333 14.599 18.333 10C18.333 5.401 14.599 1.667 10 1.667C5.401 1.667 1.667 5.401 1.667 10Z"
              stroke="white"
              strokeWidth="3.333"
            />
            <path
              opacity="0.75"
              d="M3.333 10C3.333 6.318 6.318 3.333 10 3.333V0C4.477 0 0 4.477 0 10H3.333ZM5 14.409C3.924 13.193 3.331 11.624 3.333 10H0C0 12.535 0.946 14.853 2.5 16.615L5 14.409Z"
              fill="white"
            />
          </svg>
        </div>
      </div>
      <div>
        <h2 className="font-bold font-secondary text-surface-dark text-xl text-center">
          Waiting for Payment
        </h2>
        <p className="text-text-secondary text-sm text-center mt-1">
          We are monitoring the bank transfer in real time.
        </p>
      </div>
    </div>
  )
}

interface CheckoutModalContentProps {
  reference: string
}

type CheckoutView =
  | 'loading'
  | 'payment_methods'
  | 'crypto_list'
  | 'bank_transfer'
  | 'card'
  | 'crypto'

function CheckoutModalContent({ reference }: CheckoutModalContentProps) {
  const [currentView, setCurrentView] =
    useState<CheckoutView>('payment_methods')

  const CRYPTO_MUTATION_KEY = ['crypto'] as const

  const { data: formData } = useCheckoutContext()

  const { data: paymentLink } = useQuery({
    queryKey: ['pay', reference],
    queryFn: () => getCheckoutDashboardInfo(reference),
    enabled: !!reference,
  })

  const { mutate: startTransfer, isPending: isTransferPending } = useMutation({
    mutationKey: TRANSFER_MUTATION_KEY,
    mutationFn: initializeTransfer,
    onSuccess: () => setCurrentView('bank_transfer'),
  })

  const { mutate: startCardPayment, isPending: isCardPaymentPending } =
    useMutation({
      mutationKey: CARD_MUTATION_KEY,
      mutationFn: initializeCardPayment,
      onSuccess: () => setCurrentView('card'),
    })

  const { mutate: startCryptoPayment, isPending: isCryptoPending } =
    useMutation({
      mutationKey: CRYPTO_MUTATION_KEY,
      mutationFn: initializeCryptoPayment,
      onSuccess: () => setCurrentView('crypto'),
    })

  const { mutate: verify, isPending: isVerifying } = useMutation({
    mutationFn: verifyTransaction,
  })

  const transferData = useMutationState({
    filters: { mutationKey: TRANSFER_MUTATION_KEY },
    select: (mutation) => mutation.state.data as CheckoutTransferResponse,
  })[0]

  const cryptoData = useMutationState({
    filters: { mutationKey: CRYPTO_MUTATION_KEY },
    select: (mutation) => mutation.state.data as CheckoutCryptoResponse,
  }).at(-1)

  const isPaymentPending =
    isCryptoPending || isCardPaymentPending || isTransferPending

  const showLoading = useMinLoading(isPaymentPending || isVerifying)

  const activeView: CheckoutView = showLoading ? 'loading' : currentView

  function handleContinue(channel: PaymentChannel) {
    if (!formData || !paymentLink) return

    if (channel === PAYMENT_CHANNELS.CRYPTO) {
      setCurrentView('crypto_list')
      return
    }

    const payload = {
      reference: paymentLink.reference,
      customer_email: formData.customer_email,
      narration: formData.narration ?? null,
      amount: paymentLink.amount,
      currency: paymentLink.currency,
    }

    switch (channel) {
      case PAYMENT_CHANNELS.BANK_TRANSFER:
        startTransfer(payload)
        break
      case PAYMENT_CHANNELS.CARD:
        startCardPayment(payload)
        break
    }
  }

  function handleCryptoContinue(currency: CryptoCurrency) {
    if (!formData || !paymentLink) return
    startCryptoPayment({
      reference: paymentLink.reference,
      customer_email: formData.customer_email,
      narration: formData.narration ?? null,
      amount: paymentLink.amount,
      currency,
    })
  }

  return (
    <div className="bg-surface-1 lg:min-h-180 h-full lg:h-fit w-full max-w-135 gap-y-6 lg:border border-brand-primary/8 lg:rounded-3xl lg:shadow-xs flex flex-col items-center pt-10 pb-10 px-6">
      <div className="flex flex-col items-center text-center max-w-81.5 w-full">
        <span className="font-semibold bg-brand-primary/5 py-1 rounded-full w-full max-w-52.75 tracking-widest text-brand-primary text-[11px] uppercase">
          Transaction Summary
        </span>
        <span className="font-bold font-secondary text-brand-primary text-5xl text-[44px] mt-3 mb-2 break-all">
          {/* {formatCurrency(paymentLink?.amount, paymentLink?.currency)} */}
          {formatCurrency(2_000_000, paymentLink?.currency)}
        </span>
        {activeView === 'bank_transfer' && (
          <p className="text-text-secondary text-sm max-w-81.5 text-center">
            Transfer the exact amount to the account below to complete this
            payment.
          </p>
        )}
      </div>

      {activeView === 'payment_methods' && (
        <PaymentMethods onContinue={handleContinue} />
      )}

      {activeView === 'crypto_list' && (
        <CryptoList onContinue={handleCryptoContinue} />
      )}

      {activeView === 'bank_transfer' && !isTransferPending && (
        <BankTransferView
          transferData={transferData}
          isVerifying={isVerifying}
          onVerify={() =>
            verify({
              reference: transferData.reference,
              customer_email: formData!.customer_email,
              merchant_id: transferData.merchant_id,
            })
          }
        />
      )}

      {activeView === 'crypto' && cryptoData && !isCryptoPending && (
        <CryptoPaymentView
          cryptoData={cryptoData}
          isVerifying={isVerifying}
          onVerify={() =>
            verify({
              reference: cryptoData.reference,
              customer_email: cryptoData.customer_email,
              merchant_id: cryptoData.merchant_id,
            })
          }
        />
      )}

      {activeView === 'loading' && <LoadingView />}
    </div>
  )
}

interface PaymentModalProps {
  reference: string
}

export default function PaymentModal({ reference }: PaymentModalProps) {
  return <CheckoutModalContent reference={reference} />
}
