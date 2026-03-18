import z from 'zod'
import { MINIMUM_PAYOUT_AMOUNT } from './constants'

export const AmountSchema = z
  .number({
    invalid_type_error: 'Amount must be a number',
    required_error: 'Amount is required',
  })
  .min(
    MINIMUM_PAYOUT_AMOUNT,
    `Amount must be at least ${MINIMUM_PAYOUT_AMOUNT.toLocaleString()} naira`,
  )

export const CheckoutSchema = z.object({
  customer_email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email'),
  narration: z.string().optional(),
})

export const CardPaymentSchema = z.object({
  cardholderName: z.string().min(2, 'Enter the cardholder name'),
  cardNumber: z.string().length(16, 'Card number must be 16 digits'),
  expiry: z
    .string()
    .length(4, 'Enter MM/YY')
    .refine((v) => {
      const month = parseInt(v.slice(0, 2), 10)
      return month >= 1 && month <= 12
    }, 'Invalid month'),
  cvv: z
    .string()
    .min(3, 'CVV must be 3 digits')
    .max(4, 'CVV must be 3–4 digits'),
})

export const MobileMoneySchema = z.object({
  dialCode: z.string().min(1, 'Select a country code'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\d+$/, 'Digits only')
    .min(7, 'Too short')
    .max(11, 'Too long'),
  provider: z.string().min(1, 'Select a mobile money provider'),
})

export type CheckoutFormValues = z.infer<typeof CheckoutSchema>

export type MobileMoneyFormValues = z.infer<typeof MobileMoneySchema>

export type CardPaymentFormValues = z.infer<typeof CardPaymentSchema>
