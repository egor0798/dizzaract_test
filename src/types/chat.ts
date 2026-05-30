export type MessageRole = 'user' | 'assistant'

export type ChatMessage = {
  id: string
  role: MessageRole
  content: string
  timestamp: number
}

export type ChatModelId = 'best' | 'fastest' | 'creative' | 'code' | 'manual'

export type ChatModel = {
  id: ChatModelId
  name: string
  description: string
}
