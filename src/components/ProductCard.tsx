import { Link } from '@tanstack/react-router'
import { cdnImage, type Product } from '../data/products'
import { AddToQuoteButton } from './AddToQuoteButton'
import { ArrowIcon } from './icons'

export function ProductCard({
  product,
  feature = false,
  className = '',
}: {
  product: Product
  feature?: boolean
  className?: string
}) {
  return (
    <article
      className={`group relative flex flex-col border border-ink/15 bg-concrete transition-shadow duration-300 hover:shadow-[8px_8px_0_0_var(--color-ink)] ${className}`}
    >
      <Link
        to="/equipment/$slug"
        params={{ slug: product.slug }}
        className={`relative block overflow-hidden bg-concrete-2 ${feature ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[360px] lg:flex-1' : 'aspect-[4/3]'}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={cdnImage(product.image, feature ? 1100 : 640)}
          srcSet={`${cdnImage(product.image, feature ? 700 : 420)} ${feature ? 700 : 420}w, ${cdnImage(product.image, feature ? 1100 : 640)} ${feature ? 1100 : 640}w`}
          sizes={
            feature
              ? '(min-width: 1024px) 55vw, 100vw'
              : '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw'
          }
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:absolute lg:inset-0"
        />
        <span className="mono absolute left-0 top-0 bg-ink px-2.5 py-1.5 text-signal">
          {product.code}
        </span>
      </Link>
      <div className={`flex flex-col gap-3 p-5 ${feature ? 'sm:p-7' : ''}`}>
        <h3 className={`display ${feature ? 'text-5xl' : 'text-3xl'}`}>
          <Link
            to="/equipment/$slug"
            params={{ slug: product.slug }}
            className="hover:text-signal-deep"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-ink-2">{product.shortDescription}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
          <AddToQuoteButton product={product} />
          <Link
            to="/equipment/$slug"
            params={{ slug: product.slug }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
          >
            Details <ArrowIcon width={15} />
            <span className="sr-only"> about {product.name}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
