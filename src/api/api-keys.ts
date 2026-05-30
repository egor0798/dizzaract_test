import type { ApiKey, CreateApiKeyPayload, UpdateApiKeyPayload } from '@types'
import { mockApiKeys } from '../mock/api-keys'

// In-memory store that simulates a backend
let store: ApiKey[] = [...mockApiKeys]
let nextId = store.length + 1

export async function fetchApiKeys(): Promise<ApiKey[]> {
  return [...store]
}

export async function createApiKey(payload: CreateApiKeyPayload): Promise<ApiKey> {
  const newKey: ApiKey = { id: nextId++, ...payload }
  store = [...store, newKey]
  return newKey
}

export async function updateApiKey(payload: UpdateApiKeyPayload): Promise<ApiKey> {
  const index = store.findIndex((k) => k.id === payload.id)
  if (index === -1) throw new Error(`API key ${payload.id} not found`)
  const updated = { ...store[index], ...payload }
  store = store.map((k) => (k.id === payload.id ? updated : k))
  return updated
}

export async function deleteApiKey(id: number): Promise<void> {
  store = store.filter((k) => k.id !== id)
}
