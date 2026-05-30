import React from 'react'
import type { ChatMessage } from '@types'

type Props = { message: ChatMessage }

/** Minimal inline markdown: **bold**, newlines → <br> */
const renderContent = (text: string): React.ReactNode => {
  const lines = text.split('\n')
  return lines.map((line, li) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/)
    return (
      <React.Fragment key={li}>
        {parts.map((part, pi) =>
          part.startsWith('**') && part.endsWith('**')
            ? <strong key={pi} className="font-semibold text-[#FAFAFA]">{part.slice(2, -2)}</strong>
            : <span key={pi}>{part}</span>
        )}
        {li < lines.length - 1 && <br />}
      </React.Fragment>
    )
  })
}

export const MessageBubble: React.FC<Props> = ({ message }) => {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[72%] px-4 py-3 rounded-2xl rounded-br-sm bg-white/8 text-[#FAFAFA] text-sm leading-relaxed">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[80%] text-sm text-[#FAFAFA] leading-relaxed">
        {renderContent(message.content)}
      </div>
    </div>
  )
}
