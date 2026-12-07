import { Link } from '@tanstack/react-router'
import products, { categories, cdnImage, type Product } from '../data/products'
import { useQuote } from '../lib/quote'
import { AddToQuoteButton } from './AddToQuoteButton'
import { EnquiryForm } from './EnquiryForm'
import { ProductCard } from './ProductCard'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { ArrowIcon } from './icons'

export function ProductPage({ product }: { product: Product }) {
  const quote = useQuote()
  const category = categories.find((item) => item.id === product.category)!
  const related = products
    .filter(
      (item) =>
        item.category === product.category && item.slug !== product.slug,
    )
    .slice(0, 3)

  return (
    <>
      <SiteHeader />
      <main>
        <section className="blueprint border-b border-ink/15">
          <div className="mx-auto max-w-7xl px-5 pb-20 pt-10">
            <nav aria-label="Breadcrumb" className="mono mb-10 text-steel">
              <Link to="/" className="hover:text-ink">
                Home
              </Link>{' '}
              /{' '}
              <Link to="/" hash={category.id} className="hover:text-ink">
                {category.title}
              </Link>{' '}
              / <span className="text-ink">{product.name}</span>
            </nav>
            <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
              <div className="rise relative">
                <div
                  aria-hidden="true"
                  className="hazard absolute -bottom-4 -left-4 h-full w-full"
                />
                <img
                  src={cdnImage(product.image, 1200)}
                  srcSet={`${cdnImage(product.image, 760)} 760w, ${cdnImage(product.image, 1200)} 1200w`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  alt={product.imageAlt}
                  fetchPriority="high"
                  className="relative aspect-[4/3] w-full object-cover"
                />
                <span className="mono absolute left-0 top-0 bg-ink px-3 py-2 text-signal">
                  {product.code}
                </span>
              </div>
              <div className="rise" style={{ animationDelay: '120ms' }}>
                <p className="mono mb-4 text-signal-deep">
                  {category.index} · {category.title}
                </p>
                <h1 className="display mb-6 text-[clamp(3.4rem,7vw,6rem)]">
                  {product.name}
                </h1>
                <p className="mb-8 text-lg text-ink-2">{product.description}</p>
                <div className="mb-10 flex flex-wrap items-center gap-4">
                  <AddToQuoteButton
                    product={product}
                    variant="signal"
                    className="!px-6 !py-3.5 !text-base"
                  />
                  <Link
                    to="/equipment/$slug"
                    params={{ slug: product.slug }}
                    hash="enquiry"
                    onClick={() => quote.add(product.slug)}
                    className="action-ghost"
                  >
                    Request a quote <ArrowIcon />
                  </Link>
                </div>
                <div className="grid gap-8 border-t-2 border-ink pt-8 sm:grid-cols-2">
                  <div>
                    <h2 className="mono mb-3 text-steel">Used for</h2>
                    <ul className="space-y-2">
                      {product.uses.map((use) => (
                        <li key={use} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 bg-signal" />
                          {use}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="mono mb-3 text-steel">Before you hire</h2>
                    <ul className="space-y-2">
                      {product.notes.map((note) => (
                        <li key={note} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 bg-ink" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-8 text-sm text-steel">
                  Rental rate, deposit and availability are confirmed when we
                  call you back.
                </p>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mx-auto max-w-7xl px-5 py-20"
          >
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-heading" className="display text-5xl sm:text-6xl">
                Often hired with it
              </h2>
              <Link
                to="/"
                hash={category.id}
                className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
              >
                All {category.title.toLowerCase()} <ArrowIcon width={16} />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </section>
        )}

        <EnquiryForm />
      </main>
      <SiteFooter />
    </>
  )
}
