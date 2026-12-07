import { Link } from '@tanstack/react-router'
import { categories, productsIn } from '../data/products'
import { site } from '../data/site'
import { LogoMark } from './icons'

export function SiteFooter() {
  const { phone, secondaryContact, email, address, hours } = site.contact
  return (
    <footer className="bg-ink text-concrete-2">
      <div className="hazard h-2" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <span className="display text-3xl text-concrete">{site.name}</span>
          </div>
          <p className="max-w-sm text-concrete-3">
            Formwork, shuttering and construction machines on rent, by the day,
            week or month.
          </p>
          <dl className="mt-6 space-y-2 text-sm">
            {phone && (
              <div>
                <dt className="mono inline text-steel">Sagayaraj </dt>
                <dd className="inline">
                  <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
                </dd>
              </div>
            )}
            {secondaryContact && (
              <div>
                <dt className="mono inline text-steel">{secondaryContact.name} </dt>
                <dd className="inline">
                  <a href={`tel:${secondaryContact.phone.replace(/\s/g, '')}`}>
                    {secondaryContact.phone}
                  </a>
                </dd>
              </div>
            )}
            {email && (
              <div>
                <dt className="mono inline text-steel">Email </dt>
                <dd className="inline">
                  <a href={`mailto:${email}`}>{email}</a>
                </dd>
              </div>
            )}
            {address && (
              <div>
                <dt className="mono inline text-steel">Yard </dt>
                <dd className="inline">{address}</dd>
              </div>
            )}
            {hours && (
              <div>
                <dt className="mono inline text-steel">Open </dt>
                <dd className="inline">{hours}</dd>
              </div>
            )}
          </dl>
        </div>
        {categories.map((category) => (
          <div key={category.id}>
            <p className="mono mb-4 text-signal">
              {category.index} · {category.title}
            </p>
            <ul className="space-y-2">
              {productsIn(category.id).map((product) => (
                <li key={product.slug}>
                  <Link
                    to="/equipment/$slug"
                    params={{ slug: product.slug }}
                    className="text-concrete-2 hover:text-signal"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-2">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-steel">
          © {new Date().getFullYear()} {site.name}. Rental rates and
          availability are confirmed when we reply to your enquiry.
        </p>
      </div>
    </footer>
  )
}
