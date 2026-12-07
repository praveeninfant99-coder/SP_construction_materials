import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { site } from '../data/site'
import { useQuote } from '../lib/quote'
import { ClipboardIcon, LogoMark, PhoneIcon } from './icons'

export function SiteHeader() {
  const { count } = useQuote()
  const [bump, setBump] = useState(0)
  useEffect(() => setBump((value) => value + 1), [count])

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-concrete/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-3">
        <Link to="/" className="flex items-center gap-3" aria-label={site.name}>
          <LogoMark className="h-10 w-10 shrink-0" />
          <span className="leading-none">
            <span className="display block text-2xl">ST Construction</span>
            <span className="mono block text-steel">Materials · Rentals</span>
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="ml-auto hidden items-center gap-7 font-medium lg:flex"
        >
          <Link to="/" hash="formwork" className="hover:text-signal-deep">
            Formwork
          </Link>
          <Link to="/" hash="machines" className="hover:text-signal-deep">
            Machines
          </Link>
          <Link to="/" hash="how-it-works" className="hover:text-signal-deep">
            How hiring works
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          {site.contact.phone && (
            <a
              href={`tel:${site.contact.phone.replace(/\s/g, '')}`}
              className="hidden items-center gap-2 font-semibold md:flex"
            >
              <PhoneIcon /> {site.contact.name} : {site.contact.phone}
            </a>
          )}
          {site.contact.secondaryContact && (
            <a
              href={`tel:${site.contact.secondaryContact.phone.replace(/\s/g, '')}`}
              className="hidden items-center gap-2 font-semibold xl:flex"
              aria-label={`Call ${site.contact.secondaryContact.name}`}
            >
              <PhoneIcon /> {site.contact.secondaryContact.name} : {site.contact.secondaryContact.phone}
            </a>
          )}
          <Link
            to="/"
            hash="enquiry"
            className="action !px-4 !py-2.5"
            aria-label={`Quote list, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <ClipboardIcon />
            <span className="hidden sm:inline">Quote list</span>
            <span
              key={bump}
              className={`grid h-6 min-w-6 place-items-center bg-ink px-1.5 font-mono text-xs text-concrete ${bump > 1 ? 'pop' : ''}`}
            >
              {count}
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}
