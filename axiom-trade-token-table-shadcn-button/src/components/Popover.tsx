'use client'
import * as RadixPopover from '@radix-ui/react-popover'
import { ReactNode } from 'react'

export default function Popover({ trigger, children }: { trigger: ReactNode, children: ReactNode }) {
  return (
    <RadixPopover.Root>
      <RadixPopover.Trigger asChild>
        <span className="inline-block">{trigger}</span>
      </RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content className="z-40 mt-2 right-0 w-64 bg-white border rounded shadow p-3" side="bottom" align="end" sideOffset={6}>
          {children}
          <RadixPopover.Arrow className="fill-white" />
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  )
}
