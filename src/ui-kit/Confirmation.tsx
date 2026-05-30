import React from 'react'
import { atom, useAtom } from 'jotai'
import { Modal } from './Modal'
import { Button } from './Button'

type ConfirmState = {
  title: string
  description: string
  resolve: (result: boolean) => void
} | null

const confirmAtom = atom<ConfirmState>(null)

export const useConfirm = () => {
  const [, setConfirm] = useAtom(confirmAtom)

  const confirm = (title: string, description: string): Promise<boolean> =>
    new Promise((resolve) => setConfirm({ title, description, resolve }))

  return { confirm }
}

export const Confirmation: React.FC = () => {
  const [state, setConfirm] = useAtom(confirmAtom)

  const handle = (result: boolean) => {
    state?.resolve(result)
    setConfirm(null)
  }

  return (
    <Modal isOpen={state !== null} onClose={() => handle(false)} title={state?.title ?? ''}>
      <p className="text-sm text-[#A3A3A3] mb-6">{state?.description}</p>
      <div className="flex justify-end gap-3">
        <Button variant="ghost" size="sm" onClick={() => handle(false)}>
          Cancel
        </Button>
        <Button variant="primary" size="sm" onClick={() => handle(true)}>
          Confirm
        </Button>
      </div>
    </Modal>
  )
}
