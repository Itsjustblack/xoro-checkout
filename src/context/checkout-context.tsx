import type { CheckoutFormValues } from '#/lib/schema'
import React, { createContext, useContext, useState } from 'react'

interface CheckoutContextValue {
  data: CheckoutFormValues | null
  setData: (data: CheckoutFormValues) => void
}

const CheckoutContext = createContext<CheckoutContextValue | null>(null)

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CheckoutFormValues | null>(null)
  return (
    <CheckoutContext.Provider value={{ data, setData }}>
      {children}
    </CheckoutContext.Provider>
  )
}

export function useCheckoutContext() {
  const ctx = useContext(CheckoutContext)
  if (!ctx)
    throw new Error('useCheckoutContext must be used within CheckoutProvider')
  return ctx
}
