import { PAYMENT_METHODS } from '#/lib/constants'
import { cn } from '#/lib/utils'
import type { PaymentChannel } from '#/types'
import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'

interface PaymentMethodsProps {
  onContinue: (selected: PaymentChannel) => void
}

export default function PaymentMethods({ onContinue }: PaymentMethodsProps) {
  const [selected, setSelected] = useState<PaymentChannel | null>(null)

  return (
    <>
      <p className="uppercase text-sm text-center text-text-muted font-semibold">
        Select the a payment method
      </p>
      <div className="space-y-5 w-full">
        {PAYMENT_METHODS.map((method) => {
          const isSelected = selected === method.id
          const Icon = method.icon
          return (
            <button
              key={method.id}
              type="button"
              disabled={method.disabled}
              onClick={() => setSelected(method.id)}
              className={cn(
                'p-4 items-center grid grid-cols-[auto_1fr_28px] border-[1.5px] border-black/20 rounded-[12px] w-full disabled:cursor-not-allowed disabled:opacity-50 hover:border-brand-primary/20 hover:bg-brand-primary/2',
                { 'border-brand-primary bg-brand-primary/2': isSelected },
              )}
            >
              <div className="flex items-center justify-center p-4">
                {Icon && (
                  <Icon width={24} height={24} className="text-brand-primary" />
                )}
              </div>
              <div className="space-y-0.5 text-left">
                <span className="font-semibold text-text-dim text-lg font-secondary">
                  {method.label}
                </span>
                <p className="text-xs text-start text-text-muted">
                  {method.description}
                </p>
              </div>
              {isSelected && (
                <CheckCircle2
                  size={28}
                  className="ml-auto shrink-0 text-surface-1 fill-brand-primary"
                />
              )}
            </button>
          )
        })}
      </div>

      <Button
        onClick={() => selected && onContinue(selected)}
        disabled={!selected}
        className="bg-brand-primary w-full shadow-xs capitalize py-7 font-secondary rounded-xl text-lg font-semibold mt-auto"
      >
        Continue
      </Button>
    </>
  )
}
