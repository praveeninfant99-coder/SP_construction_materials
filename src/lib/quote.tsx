import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import products, { findProduct, type Product } from '../data/products'

export interface QuoteLine {
  product: Product
  quantity: number
}

interface QuoteContextValue {
  lines: Array<QuoteLine>
  count: number
  has: (slug: string) => boolean
  add: (slug: string, quantity?: number) => void
  setQuantity: (slug: string, quantity: number) => void
  remove: (slug: string) => void
  clear: () => void
}

const STORAGE_KEY = 'sp-rental-quote'
export const MAX_QUANTITY = 9999

const QuoteContext = createContext<QuoteContextValue | null>(null)

const clamp = (value: number) =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.round(value) || 1))

export function QuoteProvider({ children }: { children: ReactNode }) {
  // slug -> quantity, kept in catalogue order when rendered
  const [items, setItems] = useState<Record<string, number>>({})
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
      const restored: Record<string, number> = {}
      for (const [slug, qty] of Object.entries(saved))
        if (findProduct(slug) && typeof qty === 'number')
          restored[slug] = clamp(qty)
      setItems(restored)
    } catch {
      // ignore unreadable storage
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage may be unavailable (private mode); the list still works in memory
    }
  }, [items, loaded])

  const add = useCallback((slug: string, quantity = 1) => {
    if (!findProduct(slug)) return
    setItems((current) =>
      slug in current ? current : { ...current, [slug]: clamp(quantity) },
    )
  }, [])

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setItems((current) =>
      slug in current ? { ...current, [slug]: clamp(quantity) } : current,
    )
  }, [])

  const remove = useCallback((slug: string) => {
    setItems((current) => {
      const { [slug]: _removed, ...rest } = current
      return rest
    })
  }, [])

  const clear = useCallback(() => setItems({}), [])

  const value = useMemo<QuoteContextValue>(() => {
    const lines = products
      .filter((product) => product.slug in items)
      .map((product) => ({ product, quantity: items[product.slug] }))
    return {
      lines,
      count: lines.length,
      has: (slug) => slug in items,
      add,
      setQuantity,
      remove,
      clear,
    }
  }, [items, add, setQuantity, remove, clear])

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const value = useContext(QuoteContext)
  if (!value) throw new Error('useQuote must be used inside QuoteProvider')
  return value
}

/** Plain-text summary sent with the enquiry, one item per line. */
export function summarizeQuote(lines: Array<QuoteLine>) {
  return lines
    .map(
      ({ product, quantity }) =>
        `${product.code} ${product.name} × ${quantity} ${product.unit}`,
    )
    .join('\n')
}
