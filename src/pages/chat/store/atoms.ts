import { atom } from 'jotai'
import type { ChatMessage, ChatModelId } from '@types'

export const messagesAtom = atom<ChatMessage[]>([])
export const isThinkingAtom = atom<boolean>(false)
export const selectedModelIdAtom = atom<ChatModelId>('best')
export const generationIdAtom = atom<number>(0)
