import { CheckoutProvider } from '#/context/checkout-context'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main>
      <CheckoutProvider>
        
      </CheckoutProvider>
    </main>
  )
}
