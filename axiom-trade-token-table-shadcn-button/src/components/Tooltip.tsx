'use client'
import * as RadixTooltip from '@radix-ui/react-tooltip'
import { ReactNode } from 'react'

export default function Tooltip({ children, text }: { children: ReactNode, text: string }) {
  return (
    <RadixTooltip.Provider>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>
          <span className="inline-block">{children}</span>
        </RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content className="z-50 -translate-y-2 rounded bg-slate-800 text-white text-xs px-2 py-1 shadow" side="top" align="center" sideOffset={6}>
            {text}
            <RadixTooltip.Arrow className="fill-slate-800" />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  )
}
