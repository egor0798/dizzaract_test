import React, { useState } from 'react'
import { Modal, Button } from '@ui-kit'
import { generateApiKey } from '@utils'
import type { CreateApiKeyPayload } from '@types'

type Props = {
  isOpen: boolean
  onClose: () => void
  onCreate: (payload: CreateApiKeyPayload) => void
}

const inputClass =
  'w-full px-3 py-2 text-sm text-[#FAFAFA] bg-[#121212] border border-white/10 rounded-lg outline-none focus:border-[#5462FD] transition-colors placeholder:text-[#A3A3A3]'

const labelClass = 'block text-xs font-medium text-[#A3A3A3] mb-1.5'

const today = () => new Date().toLocaleDateString('en-GB').split('/').join('.')

export const CreateKeyModal: React.FC<Props> = ({ isOpen, onClose, onCreate }) => {
  const [name, setName] = useState('')

  const handleCreate = () => {
    if (!name.trim()) return
    onCreate({
      name: name.trim(),
      key: generateApiKey(),
      status: 'active',
      expires: 'In 30 days',
      created: today(),
      lastUsed: 'Never',
    })
    setName('')
    onClose()
  }

  const handleClose = () => {
    setName('')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create API key">
      <div className="flex flex-col gap-4">
        <div>
          <label className={labelClass}>Name</label>
          <input
            className={inputClass}
            placeholder="e.g. production_key"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            autoFocus
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" size="sm" onClick={handleClose}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={handleCreate} disabled={!name.trim()}>
            Create
          </Button>
        </div>
      </div>
    </Modal>
  )
}
