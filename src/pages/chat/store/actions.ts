import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai'
import { messagesAtom, isThinkingAtom, selectedModelIdAtom, generationIdAtom } from './atoms'
import type { ChatMessage } from '@types'
import { MOCK_RESPONSES } from '../../../mock/chat'

const sendMessageAtom = atom(
  null,
  async (get, set, content: string) => {
    const genId = get(generationIdAtom) + 1
    set(generationIdAtom, genId)

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: Date.now(),
    }
    set(messagesAtom, (prev) => [...prev, userMsg])
    set(isThinkingAtom, true)

    await new Promise((r) => setTimeout(r, 10_000))

    if (get(generationIdAtom) !== genId) return

    const response = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]
    const assistantMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: response,
      timestamp: Date.now(),
    }
    set(messagesAtom, (prev) => [...prev, assistantMsg])
    set(isThinkingAtom, false)
  }
)

const stopGeneratingAtom = atom(null, (get, set) => {
  set(generationIdAtom, get(generationIdAtom) + 1)
  set(isThinkingAtom, false)
})

export const useChatStore = () => {
  const messages = useAtomValue(messagesAtom)
  const isThinking = useAtomValue(isThinkingAtom)
  const [selectedModelId, setSelectedModelId] = useAtom(selectedModelIdAtom)
  const sendMessage = useSetAtom(sendMessageAtom)
  const stopGenerating = useSetAtom(stopGeneratingAtom)
  return { messages, isThinking, selectedModelId, setSelectedModelId, sendMessage, stopGenerating }
}
