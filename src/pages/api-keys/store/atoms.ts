import { atom } from 'jotai'
import { mockApiKeys } from '../../../mock/api-keys'

export const apiKeysAtom = atom([...mockApiKeys])
