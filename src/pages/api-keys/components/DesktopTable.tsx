import React from 'react'
import type { ApiKey } from '@types'
import { Dropdown } from '@ui-kit'
import { truncate } from '@utils'
import { StatusBadge } from './StatusBadge'
import { ThreeDotTrigger } from './ThreeDotTrigger'
import { buildMenuItems, type MenuHandlers } from './menu-items'
import './table-styles.css';

type Props = MenuHandlers & { keys: ApiKey[] }

const COLUMNS = ['Name', 'API key', 'Status', 'Expires', 'Created', 'Last used', '']

export const DesktopTable: React.FC<Props> = ({ keys, onEdit, onDisable, onDelete }) => (
  <div className="hidden lg:block overflow-visible">
    <table className="w-full text-sm">
      <thead className=''>
        <tr className="border-b border-white/8">
          {COLUMNS.map((col) => (
            <th
              key={col}
              className="px-4 py-3 text-left text-xs font-medium text-[#A3A3A3] whitespace-nowrap last:w-10"
            >
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {keys.map((apiKey) => (
          <tr key={apiKey.id} className="not-last:border-b not-last:border-white/10 hover:bg-white/3 transition-colors">
            <td className="p-4 font-medium text-[#FAFAFA] whitespace-nowrap">{apiKey.name}</td>
            <td className="p-4 font-mono text-[#FAFAFA] whitespace-nowrap">{truncate(apiKey.key)}</td>
            <td className="p-4 whitespace-nowrap"><StatusBadge status={apiKey.status} /></td>
            <td className="p-4 text-[#A3A3A3] whitespace-nowrap">{apiKey.expires}</td>
            <td className="p-4 text-[#A3A3A3] whitespace-nowrap">{apiKey.created}</td>
            <td className="p-4 text-[#A3A3A3] whitespace-nowrap">{apiKey.lastUsed}</td>
            <td className="p-4">
              <Dropdown
                trigger={<ThreeDotTrigger />}
                items={buildMenuItems(apiKey, { onEdit, onDisable, onDelete })}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
