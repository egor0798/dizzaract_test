import React from 'react'
import type { ApiKeyStatus } from '@types'

type Props = { status: ApiKeyStatus }

export const StatusBadge: React.FC<Props> = ({ status }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${status === 'active' ? 'bg-[#5462FD] text-white' : 'bg-white/10 text-[#A3A3A3]'}`}>
      {status}
    </span>
)