import { Button } from '#/components/ui/button'
import { Field, FieldError, FieldLabel } from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { useCheckoutContext } from '#/context/checkout-context'
import type { CheckoutFormValues } from '#/lib/schema'
import { CheckoutSchema } from '#/lib/schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

export default function CheckoutForm() {
  const { setData } = useCheckoutContext()

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(CheckoutSchema),
    defaultValues: {
      customer_email: '',
      narration: '',
    },
  })

  const onSubmit = async (values: CheckoutFormValues) => {
    setData(values)
  }

  return (
    <form
      className="w-full mt-8 h-full flex flex-col gap-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="customer_email"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel
              htmlFor={field.name}
              className="text-text-secondary tracking-wider font-semibold text-xs ml-1 uppercase"
            >
              Email Address
            </FieldLabel>
            <Input
              {...field}
              id={field.name}
              type="email"
              placeholder="alex@example.com"
              aria-invalid={fieldState.invalid}
              className="w-full rounded-xl border border-surface-6 h-12.5 bg-surface-2 px-4 py-3 text-sm! text-text-heading placeholder:text-text-muted outline-none transition-colors focus:border-text-muted focus:ring-2 focus:ring-surface-6"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="narration"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel
              htmlFor={field.name}
              className="text-text-secondary tracking-wider font-semibold text-xs ml-1 uppercase"
            >
              Narration (Optional)
            </FieldLabel>
            <Input
              {...field}
              id={field.name}
              placeholder="Payment for Annual Subscription"
              aria-invalid={fieldState.invalid}
              className="w-full rounded-xl border border-surface-6 h-12.5 bg-surface-2 px-4 py-3 text-sm! text-text-heading placeholder:text-text-muted outline-none transition-colors focus:border-text-muted focus:ring-2 focus:ring-surface-6"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        className="bg-brand-primary w-full shadow-xs capitalize py-7 font-secondary rounded-xl text-lg font-semibold mt-5"
        disabled={isSubmitting || !isValid}
        type="submit"
      >
        {isSubmitting ? 'Processing…' : 'Pay Now'}
      </Button>
    </form>
  )
}
