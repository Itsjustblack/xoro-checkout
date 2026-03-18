'use client'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useCheckoutContext } from '@/components/V2/checkout-context'
import type { CheckoutFormValues } from '@/lib/schema'
import { CheckoutSchema } from '@/lib/schema'
import { cn } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

const inputStyles =
  'w-full rounded-xl border border-surface-6 h-12.5 bg-surface-2 px-4 py-3 text-sm! ' +
  'text-text-heading placeholder:text-text-muted ' +
  'outline-none transition-colors ' +
  'focus:border-text-muted focus:ring-2 focus:ring-surface-6 ' +
  'aria-invalid:border-destructive aria-invalid:focus:ring-destructive/20'

export default function CheckoutForm() {
  const { setData } = useCheckoutContext()

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(CheckoutSchema),
    defaultValues: {
      customer_email: '',
      narration: '',
    },
  })

  const {
    formState: { isSubmitting, isValid },
  } = form

  const onSubmit = async (values: CheckoutFormValues) => {
    setData(values)
  }

  return (
    <Form {...form}>
      <form
        className="w-full mt-8 h-full flex flex-col gap-6"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="customer_email"
          render={({ field }) => (
            <FormItem className="gap-1.5">
              <FormLabel className="text-text-secondary tracking-wider font-semibold text-xs ml-1 uppercase">
                Email Address
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="alex@example.com"
                  className={cn(inputStyles)}
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="narration"
          render={({ field }) => (
            <FormItem className="gap-1.5">
              <FormLabel className="text-text-secondary tracking-wider font-semibold text-xs ml-1 uppercase">
                Narration (Optional)
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Payment for Annual Subscription"
                  className={cn(inputStyles)}
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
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
    </Form>
  )
}
