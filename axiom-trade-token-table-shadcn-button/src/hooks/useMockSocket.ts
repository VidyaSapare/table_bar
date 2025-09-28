import { useEffect, useRef } from 'react'
import type { Token } from '@/types'

type Handler = (tokens: Token[]) => void

// Simple mock "WebSocket" that updates token prices every 2s
export function useMockSocket(tokens: Token[], onUpdate: Handler) {
  const ref = useRef<NodeJS.Timer | null>(null)

  useEffect(() => {
    function step() {
      const updated = tokens.map(t => {
        const fluct = (Math.random() - 0.5) * 0.02
        const newPrice = Math.max(0.0001, Number((t.price * (1 + fluct)).toFixed(6)))
        const change = Number((((newPrice - t.price) / t.price) * 100).toFixed(2))
        return { ...t, price: newPrice, change24h: Number((t.change24h + change * 0.1).toFixed(2)) }
      })
      onUpdate(updated)
    }
    ref.current = setInterval(step, 2000)
    return () => { if (ref.current) clearInterval(ref.current) }
  }, [tokens, onUpdate])
}
