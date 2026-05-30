import React, { useState, useEffect } from 'react'
import type { ApiKey } from '@types'
import { Modal, Button } from '@ui-kit'

type Props = {
  apiKey: ApiKey | null
  onClose: () => void
  onSave: (updated: ApiKey) => void
}

const inputClass =
  'w-full px-3 py-2 text-sm text-[#FAFAFA] bg-[#121212] border border-white/10 rounded-lg outline-none focus:border-[#5462FD] transition-colors placeholder:text-[#A3A3A3]'

const labelClass = 'block text-xs font-medium text-[#A3A3A3] mb-1.5'

export const EditKeyModal: React.FC<Props> = ({ apiKey, onClose, onSave }) => {
  const [name, setName] = useState<string>(apiKey?.name || '');

  useEffect(() => {
    setName(apiKey?.name || '');
  }, [apiKey])

  const handleSave = () => {
    if (!apiKey) return;
    onSave({ ...apiKey, name });
    onClose();
  }

  return (
    <Modal isOpen={apiKey !== null} onClose={onClose} title="Edit API key">
      <div className="flex flex-col gap-4">
        <div>
          <label className={labelClass}>Name</label>
          <input
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={handleSave}>Save changes</Button>
        </div>
      </div>
    </Modal>
  )
}
