'use client'
import { useEffect, useMemo, useState } from 'react'
import type { Token } from '@/types'
import { useMockSocket } from '@/hooks/useMockSocket'
import TokenRow from './TokenRow'
import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody } from '@/components/ui/table'
import clsx from 'clsx'

const seed: Token[] = [
  { id: '1', symbol: 'AXM', name: 'Axiom', price: 0.12, change24h: 2.5, category: 'New' },
  { id: '2', symbol: 'TRA', name: 'Trader', price: 1.45, change24h: -1.2, category: 'Final' },
  { id: '3', symbol: 'MIG', name: 'Migrato', price: 0.0032, change24h: 5.1, category: 'Migrated' },
  { id: '4', symbol: 'BLT', name: 'Bolt', price: 12.34, change24h: -0.5, category: 'New' }
]

function fetchTokens() {
  return new Promise<Token[]>(res => setTimeout(() => res(seed), 700))
}

export default function TokenTable() {
  const { data, isLoading, isError } = useQuery(['tokens'], fetchTokens, { staleTime: 60000 })
  const [tokens, setTokens] = useState<Token[]>(data ?? [])
  const [sortKey, setSortKey] = useState<'price'|'change'|'symbol'>('price')
  const [direction, setDirection] = useState<'asc'|'desc'>('desc')
  const [category, setCategory] = useState<'All'|'New'|'Final'|'Migrated'>('All')

  useEffect(() => {
    if (data) setTokens(data)
  }, [data])

  useMockSocket(tokens, setTokens)

  const filtered = useMemo(() => tokens.filter(t => category === 'All' ? true : t.category === category), [tokens, category])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a,b) => {
      let v = 0
      if (sortKey === 'price') v = a.price - b.price
      if (sortKey === 'change') v = a.change24h - b.change24h
      if (sortKey === 'symbol') v = a.symbol.localeCompare(b.symbol)
      return direction === 'asc' ? v : -v
    })
    return arr
  }, [filtered, sortKey, direction])

  if (isLoading) {
    return (
      <Card className="p-4">
        <div className="h-8 bg-slate-200 rounded w-2/3 animate-pulse mb-3" />
        <div className="space-y-2">
          <div className="h-12 bg-slate-100 rounded animate-pulse" />
          <div className="h-12 bg-slate-100 rounded animate-pulse" />
          <div className="h-12 bg-slate-100 rounded animate-pulse" />
        </div>
      </Card>
    )
  }
  if (isError) {
    return <div className="text-red-600">Failed to load tokens</div>
  }

  return (
    <Card className="overflow-hidden">
      <div className="p-3 border-b flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-2 items-center">
          <div className="flex gap-1">
            {(['All','New','Final','Migrated'] as const).map(c => (
              <button key={c} onClick={() => setCategory(c)} className={clsx('px-3 py-1 border rounded text-sm', category === c ? 'bg-slate-100' : '')}>{c}</button>
            ))}
          </div>
          <div className="flex gap-2 ml-4">
            <button onClick={() => { setSortKey('price'); setDirection(d => d === 'asc' ? 'desc' : 'asc') }} className="px-3 py-1 border rounded text-sm">Price</button>
            <button onClick={() => { setSortKey('change'); setDirection(d => d === 'asc' ? 'desc' : 'asc') }} className="px-3 py-1 border rounded text-sm">24h</button>
            <button onClick={() => { setSortKey('symbol'); setDirection(d => d === 'asc' ? 'desc' : 'asc') }} className="px-3 py-1 border rounded text-sm">Symbol</button>
          </div>
        </div>
        <div className="text-sm text-slate-500">Real-time mock updates: every 2s</div>
      </div>
      <div className="table-responsive">
        <Table className="min-w-[640px]">
          <TableHeader>
            <TableRow>
              <TableHead>Pair</TableHead>
              <TableHead className="hide-mobile">Name</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>24h</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map(t => <TokenRow token={t} key={t.id} />)}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
