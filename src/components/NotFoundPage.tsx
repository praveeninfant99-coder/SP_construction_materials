import { Link } from '@tanstack/react-router'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { ArrowIcon } from './icons'

export function NotFoundPage() {
  return (
    <>
      <SiteHeader />
      <main className="blueprint">
        <div className="mx-auto max-w-7xl px-5 py-28">
          <p className="mono mb-4 text-signal-deep">Error 404</p>
          <h1 className="display mb-6 text-7xl sm:text-8xl">
            Not in the yard.
          </h1>
          <p className="mb-10 max-w-lg text-lg text-ink-2">
            We couldn’t find that page or item. Everything we rent is listed in
            the catalogue.
          </p>
          <Link to="/" hash="formwork" className="action">
            Browse the catalogue <ArrowIcon />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
