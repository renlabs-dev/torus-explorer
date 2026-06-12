import { useEffect, useState } from 'react'

const API_URL = (import.meta.env.VITE_INDEXER_API_URL ?? 'http://127.0.0.1:8080').replace(/\/$/, '')

export interface Transfer {
  block_height: number
  event_index: number
  from: string
  to: string
  amount: string // planck
  timestamp_ms: number
}

export interface Account {
  address: string
  free: string // planck
  staked: string
  total: string
  updated_height: number
}

export interface Status {
  last_height: number
  target_height: number
}

export interface Page<T> {
  items: T[]
  has_more: boolean
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

async function get<T>(path: string, params?: Record<string, string | number | undefined>): Promise<T> {
  const url = new URL(`${API_URL}${path}`)
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined) url.searchParams.set(key, String(value))
  }
  const response = await fetch(url)
  if (!response.ok) throw new ApiError(response.status, `${response.status} on ${path}`)
  return response.json()
}

export const api = {
  status: () => get<Status>('/v1/status'),
  transfers: (params: { address?: string; limit?: number; offset?: number }) =>
    get<Page<Transfer>>('/v1/transfers', params),
  accounts: (params: { limit?: number; offset?: number }) => get<Page<Account>>('/v1/accounts', params),
  account: (address: string) => get<Account>(`/v1/accounts/${address}`),
}

export function useApi<T>(load: () => Promise<T>, deps: unknown[]) {
  const [state, setState] = useState<{ data?: T; error?: Error; loading: boolean }>({ loading: true })
  useEffect(() => {
    let cancelled = false
    setState((previous) => ({ ...previous, loading: true }))
    load().then(
      (data) => { if (!cancelled) setState({ data, loading: false }) },
      (error: Error) => { if (!cancelled) setState({ error, loading: false }) },
    )
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return state
}
