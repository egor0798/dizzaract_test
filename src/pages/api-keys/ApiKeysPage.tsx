import React, { useState } from 'react'
import type { ApiKey } from '@types'
import { Button, useConfirm } from '@ui-kit'
import { PlusIcon } from '../../layout/menu/icons'
import { useApiKeysStore } from './store'
import { DesktopTable } from './components/DesktopTable'
import { MobileCard } from './components/MobileCard'
import { EditKeyModal } from './components/EditKeyModal'
import { CreateKeyModal } from './components/CreateKeyModal'

export const ApiKeysPage: React.FC = () => {
  const { keys, create, remove, update } = useApiKeysStore()
  const { confirm } = useConfirm()
  const [editingKey, setEditingKey] = useState<ApiKey | null>(null)
  const [createOpen, setCreateOpen] = useState(false)

  const handleEdit = (key: ApiKey) => setEditingKey(key)

  const handleSave = (updated: ApiKey) => {
    update(updated)
  }

  const handleDisable = async (key: ApiKey) => {
    const isActive = key.status === 'active'
    const ok = await confirm(
      `${isActive ? 'Disable' : 'Enable'} API key`,
      `Are you sure you want to ${isActive ? 'disable' : 'enable'} "${key.name}"?.`
    )
    if (ok) update({ id: key.id, status: isActive ? 'disabled' : 'active' })
  }

  const handleDelete = async (key: ApiKey) => {
    const ok = await confirm(
      'Delete API key',
      `Are you sure you want to delete "${key.name}"? This action cannot be undone.`
    )
    if (ok) remove(key.id)
  }

  const handlers = { onEdit: handleEdit, onDisable: handleDisable, onDelete: handleDelete }

  return (
    <div className="relative min-h-full">
      {/* Mobile header */}
      <div className="lg:hidden px-4 pt-6 pb-2">
        <h1 className="text-xl font-semibold text-[#FAFAFA]">API keys</h1>
      </div>

      {/* Desktop header */}
      <div className="hidden lg:flex items-start justify-between px-8 pt-8 pb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#FAFAFA] mb-1">API keys</h1>
          <p className="text-sm text-[#A3A3A3]">Manage your API keys to access all models</p>
        </div>
        <Button variant="primary" size="md" onClick={() => setCreateOpen(true)}>
          <PlusIcon size={14} />
          Create API key
        </Button>
      </div>

      {/* Desktop table */}
      <div className="px-8">
        <DesktopTable keys={keys} {...handlers} />
      </div>

      {/* Mobile list */}
      <div className="lg:hidden mt-2 bg-[#1A1A1A] rounded-xl mx-4 overflow-hidden">
        {keys.map((apiKey) => (
          <MobileCard key={apiKey.id} apiKey={apiKey} {...handlers} />
        ))}
      </div>

      {/* Mobile FAB */}
      <button
        className="lg:hidden fixed bottom-20 right-4 z-30 w-14 h-14 rounded-full bg-[#5462FD] text-white flex items-center justify-center shadow-lg hover:bg-[#4451E8] active:bg-[#3340D7] transition-colors"
        aria-label="Create API key"
        onClick={() => setCreateOpen(true)}
      >
        <PlusIcon size={22} />
      </button>

      <CreateKeyModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={create}
      />
      <EditKeyModal
        apiKey={editingKey}
        onClose={() => setEditingKey(null)}
        onSave={handleSave}
      />
    </div>
  )
}
