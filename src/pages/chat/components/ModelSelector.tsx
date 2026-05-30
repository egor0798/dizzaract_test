import React, { useState, useRef, useEffect } from 'react'
import type { ChatModelId, ChatModel } from '@types'
import { CheckIcon, ChevronDownIcon } from '../../../layout/menu/icons'
import { CHAT_MODELS } from '../../../mock/chat'
import {ModelIcon} from "./ModelIcon.tsx";

type Props = {
  selectedId: ChatModelId
  onChange: (id: ChatModelId) => void
  isThinking: boolean
}

export const ModelSelector: React.FC<Props> = ({ selectedId, onChange, isThinking }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const selected = CHAT_MODELS.find((m) => m.id === selectedId) as ChatModel

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        disabled={isThinking}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors text-sm text-[#FAFAFA] disabled:opacity-30"
      >
        <ModelIcon id={selectedId} size={16} />
        <span className="font-medium">{selected.name}</span>
        <ChevronDownIcon size={12} className={`text-[#A3A3A3] ${!open && 'rotate-180'}`} />
      </button>

      {/* Dropdown — opens upward */}
      {open && (
        <div className="absolute bottom-full right-0 w-[370px] bg-[#1C1C1C] border border-white/10 rounded-xl shadow-2xl z-50">
          {CHAT_MODELS.map((model) => (
            <button
              key={model.id}
              onClick={() => { onChange(model.id); setOpen(false) }}
              className="w-full flex items-center gap-3 p-3 hover:bg-white/5 transition-colors text-left"
            >
              <div className='p-1'>
                <ModelIcon id={model.id} size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#FAFAFA]">{model.name}</p>
                <p className="text-xs text-[#A3A3A3] mt-0.5">{model.description}</p>
              </div>
              {selectedId === model.id && (
                <CheckIcon size={16} className="text-[#FAFAFA] shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
