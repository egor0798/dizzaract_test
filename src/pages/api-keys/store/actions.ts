import { atom, useAtomValue, useSetAtom } from 'jotai'
import { apiKeysAtom } from './atoms'
import { createApiKey, updateApiKey, deleteApiKey } from '@api'
import type { CreateApiKeyPayload, UpdateApiKeyPayload } from '@types'

const createApiKeyAtom = atom(
  null,
  async (_get, set, payload: CreateApiKeyPayload) => {
    const created = await createApiKey(payload)
    set(apiKeysAtom, (prev) => [...prev, created])
  }
)

const updateApiKeyAtom = atom(
  null,
  async (_get, set, payload: UpdateApiKeyPayload) => {
    const updated = await updateApiKey(payload)
    set(apiKeysAtom, (prev) => prev.map((k) => (k.id === updated.id ? updated : k)))
  }
)

const deleteApiKeyAtom = atom(
  null,
  async (_get, set, id: number) => {
    await deleteApiKey(id)
    set(apiKeysAtom, (prev) => prev.filter((k) => k.id !== id))
  }
)

export const useApiKeysStore = () => {
  const keys   = useAtomValue(apiKeysAtom)
  const create = useSetAtom(createApiKeyAtom)
  const update = useSetAtom(updateApiKeyAtom)
  const remove = useSetAtom(deleteApiKeyAtom)
  return { keys, create, update, remove }
}
