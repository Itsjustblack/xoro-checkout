'use client'

import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'

interface PaymentSuccessProps {
  transactionId?: string
  merchantName?: string
  onReturn?: () => void
}

export default function PaymentSuccessModal({
  transactionId = 'XP_928374655102938',
  merchantName = 'Merchant',
  onReturn,
}: PaymentSuccessProps) {
  return (
    <div className="bg-surface-1 min-h-152.5 h-fit w-full max-w-135 mx-auto lg:border border-brand-primary/8 rounded-3xl lg:shadow-xs flex flex-col items-center lg:p-10">
      <div className="flex items-center justify-center size-24 rounded-full bg-success-1">
        <CheckCircle2 size={40} className="text-white" />
      </div>

      <h2 className="font-secondary font-bold text-brand-primary text-3xl text-center mt-8">
        Payment Successful
      </h2>

      <p className="text-text-subtitle text-lg text-center mt-3 leading-relaxed max-w-md">
        This payment link has already been completed successfully
      </p>

      <Button
        onClick={onReturn}
        className="bg-brand-primary w-full shadow-xs capitalize py-7 font-secondary rounded-xl text-lg font-semibold mt-auto"
      >
        Return to {merchantName}
      </Button>

      <div className="w-full border-t border-surface-6 mt-10" />

      <div className="flex flex-col items-center gap-2 mt-5">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">
          Transaction ID
        </span>
        <span className="text-xs font-code text-legal bg-surface-4 rounded-full px-4 py-1.5">
          {transactionId}
        </span>
      </div>
    </div>
  )
}
