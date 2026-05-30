import React, { type ReactNode, useEffect } from 'react'
import { CloseIcon } from '../layout/menu/icons'

type Props = {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export const Modal: React.FC<Props> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-[#1A1A1A] border border-white/10 rounded-xl shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <h2 className="text-base font-semibold text-[#FAFAFA]">{title}</h2>
          <button
            onClick={onClose}
            className="text-[#A3A3A3] hover:text-[#FAFAFA] hover:bg-white/10 p-1.5 rounded-md transition-colors"
            aria-label="Close"
          >
            <CloseIcon size={16} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}
