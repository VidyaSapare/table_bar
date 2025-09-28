'use client'
import * as Dialog from '@radix-ui/react-dialog'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { useDispatch } from 'react-redux'
import { closeModal } from '@/store/uiSlice'

export default function Modal() {
  const open = useSelector((s: RootState) => s.ui.modalOpen)
  const tokenId = useSelector((s: RootState) => s.ui.selectedTokenId)
  const dispatch = useDispatch()

  return (
    <Dialog.Root open={open} onOpenChange={(o) => { if (!o) dispatch(closeModal()) }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded shadow">
          <Dialog.Title className="text-lg font-semibold">Token Details</Dialog.Title>
          <Dialog.Description className="text-sm text-slate-600 mt-2">Token ID: {tokenId}</Dialog.Description>
          <div className="mt-4 text-right">
            <Dialog.Close asChild>
              <button className="px-3 py-1 border rounded">Close</button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
