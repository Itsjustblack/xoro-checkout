'use client'

import { getCheckoutDashboardInfo } from '#/lib/api'
import { formatCurrency } from '#/lib/utils'
import { useQuery } from '@tanstack/react-query'
import CheckoutForm from './forms/checkout-form'

interface CheckoutModalProps {
  reference: string
}

export default function CheckoutModal({ reference }: CheckoutModalProps) {
  const { data: paymentLink } = useQuery({
    queryKey: ['pay', reference],
    queryFn: () => getCheckoutDashboardInfo(reference),
    enabled: !!reference,
  })

  return (
    <div className="bg-surface-1 min-h-152.5 h-fit w-full max-w-135 mx-auto lg:border border-brand-primary/8 rounded-3xl lg:shadow-xs flex flex-col items-center lg:p-10">
      <div className="flex flex-col items-center text-center max-w-81.5">
        <span className="font-semibold bg-brand-primary/5 py-1 rounded-full w-full max-w-52.75 tracking-widest text-brand-primary text-[11px] uppercase">
          Transaction Summary
        </span>
        <span className="font-bold font-secondary text-brand-primary text-5xl text-[44px] mt-3 mb-2 break-all">
          {formatCurrency(paymentLink?.amount, paymentLink?.currency)}
        </span>
        <p className="text-text-secondary text-sm mt-3">
          Enter your details to complete this payment.
        </p>
      </div>

      <div className="my-6 w-full">
        <p className="uppercase text-xs text-center text-text-muted font-semibold">
          Payment details
        </p>
        <div className="mt-4 w-full">
          <CheckoutForm />
        </div>
      </div>
    </div>
  )
}
