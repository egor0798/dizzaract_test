import React, { useState, useRef } from 'react'
import type { ChatModelId } from '@types'
import { PaperclipIcon, SendIcon, StopIcon } from '../../../layout/menu/icons'
import { ModelSelector } from './ModelSelector'

type Props = {
  isThinking: boolean
  selectedModelId: ChatModelId
  onModelChange: (id: ChatModelId) => void
  onSend: (content: string) => void
  onStop: () => void
}

export const ChatInput: React.FC<Props> = ({
  isThinking,
  selectedModelId,
  onModelChange,
  onSend,
  onStop,
}) => {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const resize = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }

  const handleSend = () => {
    const text = value.trim()
    if (!text || isThinking) return
    onSend(text)
    setValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const canSend = value.trim().length > 0 && !isThinking

  return (
    <div className="px-4 lg:px-8 pb-4 lg:pb-6 pt-2 shrink-0">
      <div className="flex flex-1 flex-col items-center gap-2 bg-[#1A1A1A] border border-white/8 rounded-2xl p-3">
        {/* Textarea */}
        <textarea
          ref={textareaRef}
          rows={1}
          placeholder="What's on your mind?"
          value={value}
          onChange={(e) => { setValue(e.target.value); resize() }}
          onKeyDown={handleKeyDown}
          className="w-full pl-2 pt-2 bg-transparent text-sm text-[#FAFAFA] placeholder:text-[#A3A3A3] resize-none outline-none leading-relaxed max-h-40 overflow-y-auto"
        />
        <div className="flex gap-3 flex-1 w-full">
          {/* Attachment */}
          <button className="text-[#A3A3A3] hover:text-[#FAFAFA] transition-colors shrink-0 w-10 h-10 flex items-center justify-center">
            <PaperclipIcon size={16} />
          </button>

          {/* Model selector + action button */}
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <ModelSelector selectedId={selectedModelId} onChange={onModelChange} isThinking={isThinking} />

            {isThinking ? (
              <button
                onClick={onStop}
                className="w-10 h-10 rounded-lg bg-black hover:bg-black/10 transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Stop generating"
              >
                <StopIcon size={14} className="text-white" />
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={!canSend}
                className="w-10 h-10 rounded-lg bg-black hover:bg-black/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Send message"
              >
                <SendIcon size={14} className="text-white" />
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="text-center text-[10px] text-[#A3A3A3]/50 mt-2">
        FARCHAT can make mistakes. Check important info.
      </p>
    </div>
  )
}
