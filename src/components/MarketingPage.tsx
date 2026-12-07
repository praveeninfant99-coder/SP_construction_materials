import { useState, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import products, { categories, cdnImage, productsIn } from '../data/products'
import { useQuote } from '../lib/quote'
import { EnquiryForm } from './EnquiryForm'
import { ProductCard } from './ProductCard'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { ArrowIcon, CheckIcon } from './icons'

const formwork = productsIn('formwork')
const machines = productsIn('machines')
const [formworkCategory, machinesCategory] = categories

const SLAB_KIT = ['centering-sheet', 'jacky', 'span']

const steps = [
  {
    title: 'Build your list',
    body: 'Add the formwork and machines you need, with rough quantities. Not sure of the count? Tell us the slab area or column sizes.',
  },
  {
    title: 'We call you back',
    body: 'We confirm stock, rental rate, deposit and the hire period on the phone, usually the same working day.',
  },
  {
    title: 'Pickup or delivery',
    body: 'Collect from our yard or have it delivered to your site. Machines are checked before they go out.',
  },
  {
    title: 'Return when done',
    body: 'Extend if the work runs over. Return the material once the concrete has cured or the job is finished.',
  },
]

export function MarketingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Ticker />
        <CategorySection
          id="formwork"
          category={formworkCategory}
          aside={<SlabKit />}
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
            <ProductCard
              product={formwork[0]}
              feature
              className="sm:col-span-2 lg:row-span-2"
            />
            {formwork.slice(1).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </CategorySection>
        <div className="bg-concrete-2">
          <CategorySection id="machines" category={machinesCategory}>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {machines.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </CategorySection>
        </div>
        <HowItWorks />
        <EnquiryForm />
      </main>
      <SiteFooter />
    </>
  )
}

function Hero() {
  return (
    <section
      id="top"
      className="blueprint relative overflow-hidden border-b border-ink/15"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-20">
        <div>
          <p className="rise mono mb-6 inline-flex items-center gap-3 text-steel">
            <span className="h-2 w-2 bg-signal" /> Construction rentals ·
            Formwork &amp; machines
          </p>
          <h1
            className="rise display mb-8 text-[clamp(3.6rem,9vw,7.6rem)]"
            style={{ animationDelay: '80ms' }}
          >
            Shuttering
            <br />
            &amp; machines,
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">on rent.</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.08em] bottom-[0.06em] h-[0.34em] bg-signal"
              />
            </span>
          </h1>
          <p
            className="rise mb-10 max-w-xl text-lg text-ink-2 sm:text-xl"
            style={{ animationDelay: '160ms' }}
          >
            Column boxes, earth beams, centering sheets, jackies and spans for
            the pour. Welding, cutting, drilling, breaking, tiling and polishing
            machines for everything after it. Hire by the day, week or month
            from ST Construction Materials.
          </p>
          <div
            className="rise flex flex-wrap gap-4"
            style={{ animationDelay: '240ms' }}
          >
            <Link to="/" hash="formwork" className="action text-lg">
              Browse the yard <ArrowIcon />
            </Link>
            <Link to="/" hash="enquiry" className="action-ghost text-lg">
              Request a quote
            </Link>
          </div>
          <dl
            className="rise mt-14 grid max-w-lg grid-cols-3 border-t-2 border-ink pt-5"
            style={{ animationDelay: '320ms' }}
          >
            {[
              ['05', 'Formwork items'],
              ['09', 'Machines & tools'],
              ['1 day+', 'Minimum hire'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mono text-steel">{label}</dt>
                <dd className="display text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise relative" style={{ animationDelay: '200ms' }}>
          <div
            aria-hidden="true"
            className="hazard absolute -right-4 -top-4 h-full w-full sm:-right-6 sm:-top-6"
          />
          <img
            src={cdnImage('/img/hero.jpg', 1200)}
            srcSet={`${cdnImage('/img/hero.jpg', 760)} 760w, ${cdnImage('/img/hero.jpg', 1200)} 1200w, ${cdnImage('/img/hero.jpg', 1600)} 1600w`}
            sizes="(min-width: 1024px) 48vw, 100vw"
            alt="ST Construction Materials rental yard with stacked centering sheets, column boxes and prop jacks"
            fetchPriority="high"
            className="relative aspect-[4/5] w-full object-cover [clip-path:polygon(0_0,100%_0,100%_88%,86%_100%,0_100%)] sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <div className="absolute -bottom-8 left-4 w-64 border-2 border-ink bg-concrete p-4 shadow-[6px_6px_0_0_var(--color-ink)] sm:left-[-2rem]">
            <p className="mono mb-2 text-steel">Hire ticket</p>
            <ul className="space-y-1.5 text-sm font-medium">
              {[
                'Daily, weekly or monthly',
                'Site delivery on request',
                'Checked before every hire',
              ].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <CheckIcon width={15} className="text-signal-deep" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Ticker() {
  const names = products.map((product) => product.name)
  const row = [...names, ...names]
  return (
    <div
      className="overflow-hidden border-b-2 border-ink bg-signal py-3"
      aria-hidden="true"
    >
      <div className="ticker flex w-max gap-8 whitespace-nowrap">
        {row.map((name, index) => (
          <span
            key={index}
            className="display flex items-center gap-8 text-2xl"
          >
            {name}
            <span className="h-2.5 w-2.5 bg-ink" />
          </span>
        ))}
      </div>
    </div>
  )
}

function CategorySection({
  id,
  category,
  aside,
  children,
}: {
  id: string
  category: (typeof categories)[number]
  aside?: ReactNode
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 lg:py-28"
    >
      <div className="mb-12 grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-end lg:gap-12">
        <span
          aria-hidden="true"
          className="display text-[7rem] leading-none text-transparent [-webkit-text-stroke:2px_var(--color-ink)] sm:text-[9rem]"
        >
          {category.index}
        </span>
        <div>
          <p className="mono mb-3 text-signal-deep">{category.kicker}</p>
          <h2
            id={`${id}-heading`}
            className="display mb-4 text-6xl sm:text-7xl"
          >
            {category.title}
          </h2>
          <p className="max-w-2xl text-lg text-ink-2">{category.description}</p>
        </div>
        {aside}
      </div>
      {children}
    </section>
  )
}

function SlabKit() {
  const quote = useQuote()
  const [justAdded, setJustAdded] = useState(false)
  const allIn = SLAB_KIT.every((slug) => quote.has(slug))
  return (
    <div className="max-w-xs border-2 border-ink bg-ink p-5 text-concrete">
      <p className="mono mb-2 text-signal">Casting a slab?</p>
      <p className="mb-4 text-concrete-2">
        Centering sheets, jackies and spans are usually hired together.
      </p>
      <button
        type="button"
        disabled={allIn}
        onClick={() => {
          SLAB_KIT.forEach((slug) => quote.add(slug))
          setJustAdded(true)
        }}
        className="action w-full justify-center !py-2.5 text-sm disabled:cursor-default disabled:opacity-100"
      >
        {allIn ? (
          <>
            <CheckIcon />{' '}
            {justAdded ? 'Slab kit added' : 'Slab kit in your list'}
          </>
        ) : (
          'Add the slab kit'
        )}
      </button>
    </div>
  )
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 lg:py-28"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <h2 id="how-heading" className="display text-6xl sm:text-7xl">
          How hiring works
        </h2>
        <p className="max-w-md text-lg text-ink-2">
          No accounts and no online payment. Send your list, and we sort out the
          rest with you on a call.
        </p>
      </div>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[1.15rem] hidden h-3 md:block"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, var(--color-ink) 0 2px, transparent 2px 24px)',
            borderTop: '2px solid var(--color-ink)',
          }}
        />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <span className="display relative z-10 mb-6 grid h-10 w-14 place-items-center bg-signal text-2xl ring-4 ring-concrete">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="display mb-3 text-3xl">{step.title}</h3>
              <p className="text-ink-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
