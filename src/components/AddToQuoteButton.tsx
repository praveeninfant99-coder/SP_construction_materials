import { useQuote } from '../lib/quote'
import type { Product } from '../data/products'
import { CheckIcon, PlusIcon } from './icons'

export function AddToQuoteButton({
  product,
  variant = 'dark',
  className = '',
}: {
  product: Product
  variant?: 'dark' | 'signal'
  className?: string
}) {
  const quote = useQuote()
  const added = quote.has(product.slug)
  const idle =
    variant === 'signal'
      ? 'bg-signal text-ink hover:bg-signal-deep'
      : 'bg-ink text-concrete hover:bg-ink-2'

  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={() =>
        added ? quote.remove(product.slug) : quote.add(product.slug)
      }
      className={`group inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${added ? 'bg-signal text-ink ring-2 ring-ink ring-inset' : idle} ${className}`}
    >
      {added ? <CheckIcon /> : <PlusIcon />}
      <span>
        {added ? (
          <>
            <span className="group-hover:hidden">In quote list</span>
            <span className="hidden group-hover:inline">Remove</span>
          </>
        ) : (
          'Add to quote'
        )}
      </span>
      <span className="sr-only"> – {product.name}</span>
    </button>
  )
}
