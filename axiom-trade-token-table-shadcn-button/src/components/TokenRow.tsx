'use client'
import { useState, useEffect, useRef } from 'react'
import type { Token } from '@/types'
import { useDispatch } from 'react-redux'
import { openModal } from '@/store/uiSlice'
import clsx from 'clsx'
import Tooltip from './Tooltip'
import Popover from './Popover'
import { Button } from '@/components/ui/button'

export default function TokenRow({ token }: { token: Token }) {
  const dispatch = useDispatch()
  const [flash, setFlash] = useState<'up'|'down'|null>(null)
  const prev = useRef(token.price)

  useEffect(() => {
    if (token.price > prev.current) setFlash('up')
    else if (token.price < prev.current) setFlash('down')
    prev.current = token.price
    const t = setTimeout(() => setFlash(null), 800)
    return () => clearTimeout(t)
  }, [token.price])

  return (
    <tr className="border-b hover:bg-slate-50">
      <td className="p-3 font-mono">{token.symbol}/USDC</td>
      <td className="p-3">{token.name}</td>
      <td className="p-3">
        <span className={clsx('inline-block px-2 py-1 rounded font-medium transition-colors', flash === 'up' ? 'bg-green-100' : flash === 'down' ? 'bg-red-100' : '')}>
          ${token.price.toLocaleString(undefined, {maximumFractionDigits: 6})}
        </span>
      </td>
      <td className="p-3">
        <span className={token.change24h >= 0 ? 'text-green-600' : 'text-red-600'}>
          {token.change24h >=0 ? '+' : ''}{token.change24h}%
        </span>
      </td>
      <td className="p-3">
        <span className="text-sm px-2 py-1 border rounded">{token.category}</span>
      </td>
      <td className="p-3">
        <div className="flex items-center gap-2">
          <Tooltip text="View token details">
            <Button size="sm" variant="outline" onClick={() => dispatch(openModal(token.id))}>Details</Button>
          </Tooltip>
          <Popover trigger={<Button size="sm" variant="secondary">More</Button>}>
            <div className="text-sm">
              <div className="mb-2">Actions for {token.symbol}</div>
              <button className="w-full text-left py-1">Add to Watchlist</button>
              <button className="w-full text-left py-1">Open Chart</button>
            </div>
          </Popover>
        </div>
      </td>
    </tr>
  )
}
