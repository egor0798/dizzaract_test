import type { ApiKey } from '@types'
import type { DropdownItem } from '@ui-kit'

export type MenuHandlers = {
  onEdit: (key: ApiKey) => void
  onDisable: (key: ApiKey) => void
  onDelete: (key: ApiKey) => void
}

export const buildMenuItems = (apiKey: ApiKey, handlers: MenuHandlers): DropdownItem[] => [
  { label: 'Edit', onClick: () => handlers.onEdit(apiKey) },
  { label:  apiKey.status === 'active' ? 'Disable' : 'Enable', onClick: () => handlers.onDisable(apiKey), disabled: apiKey.status === 'expired' },
  { label: 'Delete', onClick: () => handlers.onDelete(apiKey), danger: true },
]
