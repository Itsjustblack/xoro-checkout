import type {
  PublicCheckoutLink,
  CheckoutLink,
  InitCheckoutPayloadV2,
  CheckoutMobileMoneyResponse,
  AuthorizeMobileMoneyPayloadV2,
  CheckoutTransferResponse,
  VerifyTransactionPayload,
  VerifyTransaction,
  InitCheckoutPayload,
  CheckoutResponses,
  CheckoutCardResponse,
  CheckoutCryptoResponse,
  ICrypto,
} from '#/types'
import type { AxiosError } from 'axios'
import apiClient from './axios'
import { PAYMENT_CHANNELS } from './constants'

export async function getCheckoutPublicInfo(
  reference: string,
  datetime: string,
) {
  try {
    const res = await apiClient.get<PublicCheckoutLink>('/checkout-reference', {
      params: { reference, datetime },
    })
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function getCheckoutDashboardInfo(reference: string) {
  try {
    const res = await apiClient.get<CheckoutLink>(`/links/r/${reference}`)
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function initializeMobileMoneyV2(payload: InitCheckoutPayloadV2) {
  try {
    const res = await apiClient.post<CheckoutMobileMoneyResponse>(
      '/api/v2/complete',
      payload,
    )
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function authorizeMobileMoneyV2(
  payload: AuthorizeMobileMoneyPayloadV2,
) {
  try {
    const res = await apiClient.post('/api/v2/complete/authorize', payload)
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function initializeTransferV2(payload: InitCheckoutPayloadV2) {
  try {
    const res = await apiClient.post<CheckoutTransferResponse>(
      '/api/v2/complete',
      payload,
    )
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function verifyTransaction(payload: VerifyTransactionPayload) {
  try {
    const res = await apiClient.post<VerifyTransaction>(
      '/links/verify-transaction',
      payload,
    )
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function initializeCheckout({
  reference,
  ...payload
}: InitCheckoutPayload) {
  try {
    const res = await apiClient.post<CheckoutResponses>(
      `/links/r/${reference}/checkout`,
      payload,
    )
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function initializeTransfer({
  reference,
  channel = PAYMENT_CHANNELS.BANK_TRANSFER,
  ...payload
}: InitCheckoutPayload) {
  try {
    const res = await apiClient.post<CheckoutTransferResponse>(
      `/links/r/${reference}/checkout`,
      { channel, ...payload },
    )
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function initializeCardPayment({
  reference,
  channel = PAYMENT_CHANNELS.CARD,
  ...payload
}: InitCheckoutPayload) {
  try {
    const res = await apiClient.post<CheckoutCardResponse>(
      `/links/r/${reference}/checkout`,
      { channel, ...payload },
    )
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function initializeCryptoPayment({
  reference,
  channel = PAYMENT_CHANNELS.CRYPTO,
  ...payload
}: InitCheckoutPayload) {
  try {
    const res = await apiClient.post<CheckoutCryptoResponse>(
      `/links/r/${reference}/checkout`,
      { channel, ...payload },
    )
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}

export async function getAllCrypto() {
  try {
    const res = await apiClient.get<ICrypto[]>('/cryptos')
    return res.data
  } catch (error) {
    throw error as AxiosError
  }
}
