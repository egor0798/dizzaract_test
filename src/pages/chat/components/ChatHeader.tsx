import React from 'react'
import type {ChatModelId} from '@types'
import {ThinkingBubble} from './ThinkingBubble'
import { useChatStore } from '../store'

const modelColors: Record<ChatModelId, string> = {
  best: 'purple',
  fastest: 'yellow',
  creative: 'pink',
  code: 'cyan',
  manual: 'gray'
}

type Props = {
  selectedModel: ChatModelId
  isThinking: boolean
}

export const ChatHeader: React.FC<Props> = ({ isThinking }) => {
  const { selectedModelId } = useChatStore()
  const color = modelColors[selectedModelId];

  return (
    <div className="flex flex-row p-3 items-center justify-center gap-2">
      <p className="text-sm text-[#FFFFFF6B]">1 000 t/s</p>
      {isThinking ? <ThinkingBubble baseColor={color} /> : <div className="w-[35px] h-[17px]"></div>}
      <p className="text-sm text-[#22C55E]">↑ 20% faster</p>
    </div>
  )
}
