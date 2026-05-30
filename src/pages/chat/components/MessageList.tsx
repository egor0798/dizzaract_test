import React, {useEffect, useRef} from 'react'
import type {ChatMessage} from '@types'
import {MessageBubble} from './MessageBubble'
import { ThinkingText } from './ThinkingText'

type Props = {
  messages: ChatMessage[]
  isThinking: boolean
}

export const MessageList: React.FC<Props> = ({ messages, isThinking }) => {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  if (messages.length === 0 && !isThinking) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm text-[#A3A3A3]">What's on your mind?</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 lg:px-8 py-6 flex flex-col gap-5">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isThinking && <ThinkingText />}
      <div ref={bottomRef} />
    </div>
  )
}
