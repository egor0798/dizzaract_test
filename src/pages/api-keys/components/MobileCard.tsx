import React from 'react'
import type { ApiKey } from '@types'
import { Dropdown } from '@ui-kit'
import { truncate } from '@utils'
import { StatusBadge } from './StatusBadge'
import { ThreeDotTrigger } from './ThreeDotTrigger'
import { buildMenuItems, type MenuHandlers } from './menu-items'

type Props = MenuHandlers & { apiKey: ApiKey }

export const MobileCard: React.FC<Props> = ({ apiKey, onEdit, onDisable, onDelete }) => {
  const subtext =
    apiKey.status === 'expired'
      ? `Used ${apiKey.lastUsed}`
      : `Expires ${apiKey.expires.toLowerCase()}${
          apiKey.lastUsed === 'Never' ? ', never used' : `, used ${apiKey.lastUsed}`
        }`

  return (
    <div className="flex items-start justify-between px-4 py-3.5 border-b border-white/8 last:border-0">
      <div className="flex-1 min-w-0 mr-3">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-medium text-[#FAFAFA] text-sm">{apiKey.name}</span>
          {apiKey.status === 'expired' && <StatusBadge status="expired" />}
        </div>
        <p className="text-xs text-[#A3A3A3] font-mono mb-0.5">{truncate(apiKey.key)}</p>
        <p className="text-xs text-[#A3A3A3]">{subtext}</p>
      </div>
      <Dropdown
        trigger={<ThreeDotTrigger />}
        items={buildMenuItems(apiKey, { onEdit, onDisable, onDelete })}
      />
    </div>
  )
}
