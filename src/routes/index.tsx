import CheckoutModal from '#/components/checkout-modal'
import { useCheckoutContext } from '#/context/checkout-context'
import { createFileRoute } from '@tanstack/react-router'
import PaymentModal from '#/components/payment-modal'

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>) => ({
    ref: (search.ref as string | undefined) ?? '',
  }),
  component: App,
})

function App() {
  const { ref } = Route.useSearch()
  const { data } = useCheckoutContext()

  if (!data) {
    return (
      <div className="min-h-dvh flex justify-center items-center">
        <CheckoutModal reference={ref} />
      </div>
    )
  }

  return (
    <main className="fixed inset-0 bg-black/30 z-50 flex justify-center items-center">
      <PaymentModal reference={ref} />
    </main>
  )
}
