import { useRef, useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import products, { cdnImage } from '../data/products'
import { enquiryForm, rentalDurations, site } from '../data/site'
import { MAX_QUANTITY, summarizeQuote, useQuote } from '../lib/quote'
import { ArrowIcon, CloseIcon, MinusIcon, PhoneIcon, PlusIcon } from './icons'

type Submission =
  | { status: 'idle' | 'pending' | 'error' }
  | { status: 'success'; name: string; itemCount: number }

export function EnquiryForm() {
  const quote = useQuote()
  const [submission, setSubmission] = useState<Submission>({ status: 'idle' })
  const [emptyError, setEmptyError] = useState(false)
  const submitting = useRef(false)
  const addSelect = useRef<HTMLSelectElement>(null)
  const notInQuote = products.filter((product) => !quote.has(product.slug))
  const locked =
    submission.status === 'pending' || submission.status === 'success'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || submission.status === 'success') return
    if (quote.lines.length === 0) {
      setEmptyError(true)
      addSelect.current?.focus()
      return
    }
    const body = new URLSearchParams()
    new FormData(event.currentTarget).forEach((value, key) =>
      body.append(key, String(value)),
    )
    const name = String(body.get('name') ?? '').trim()
    const itemCount = quote.lines.length
    submitting.current = true
    setSubmission({ status: 'pending' })
    try {
      const response = await fetch(enquiryForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Enquiry was not accepted')
      setSubmission({ status: 'success', name, itemCount })
      quote.clear()
    } catch {
      setSubmission({ status: 'error' })
    } finally {
      submitting.current = false
    }
  }

  const summary = summarizeQuote(quote.lines)
  const firstName =
    submission.status === 'success' ? submission.name.split(' ')[0] : ''

  return (
    <section
      id="enquiry"
      tabIndex={-1}
      aria-labelledby="enquiry-heading"
      className="relative scroll-mt-16 bg-ink text-concrete"
    >
      <div className="hazard h-2" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mono mb-5 text-signal">03 · Request a quote</p>
          <h2
            id="enquiry-heading"
            className="display mb-6 text-6xl sm:text-7xl"
          >
            Tell us what
            <br />
            your site needs.
          </h2>
          <p
            id="enquiry-note"
            className="mb-8 max-w-md text-lg text-concrete-3"
          >
            Send your list with quantities and the site location. We check
            stock, then call you back with rental rates, the deposit and a
            delivery slot. Sending a request doesn’t book or charge anything.
          </p>
          <ul className="space-y-4 border-l-2 border-signal pl-5 text-concrete-2">
            <li>Daily, weekly and monthly hire</li>
            <li>Delivery and pickup at your site on request</li>
            <li>Extend your hire if the work runs longer</li>
          </ul>
          {(site.contact.phone || site.contact.whatsapp) && (
            <div className="mt-10 flex flex-wrap gap-3">
              {site.contact.secondaryContact && (
                <a
                  href={`tel:${site.contact.phone.replace(/\s/g, '')}`}
                  className="action"
                >
                  <PhoneIcon /> Call {site.contact.name}
                </a>
              )}
              {site.contact.whatsapp && (
                <a
                  href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}`}
                  className="inline-flex items-center gap-2 border-2 border-concrete-3 px-5 py-3 font-semibold hover:border-signal hover:text-signal"
                >
                  WhatsApp us
                </a>
              )}
            </div>
          )}
          {(site.contact.secondaryContact.phone) && (
            <div className="mt-10 flex flex-wrap gap-3">
              {site.contact.secondaryContact.whatsapp && (
                <a
                  href={`tel:${site.contact.secondaryContact.phone.replace(/\s/g, '')}`}
                  className="action"
                >
                  <PhoneIcon /> Call {site.contact.secondaryContact.name}
                </a>
              )}
              {site.contact.secondaryContact.whatsapp && (
                <a
                  href={`https://wa.me/${site.contact.secondaryContact.whatsapp.replace(/\D/g, '')}`}
                  className="inline-flex items-center gap-2 border-2 border-concrete-3 px-5 py-3 font-semibold hover:border-signal hover:text-signal"
                >
                  WhatsApp us
                </a>
              )}
            </div>
          )}
        </div>

        {submission.status === 'success' ? (
          <div
            role="status"
            className="rise self-start border-2 border-signal bg-ink-2 p-8 sm:p-12"
          >
            <p className="mono mb-4 text-signal">Request received</p>
            <p className="display mb-5 text-5xl">
              Thank you{firstName ? `, ${firstName}` : ''}.
            </p>
            <p className="mb-8 text-lg text-concrete-2">
              We have your request for {submission.itemCount}{' '}
              {submission.itemCount === 1 ? 'item' : 'items'}. Our team will
              call you to confirm availability, rates and delivery. Nothing has
              been booked or charged yet.
            </p>
            <button
              type="button"
              className="action"
              onClick={() => setSubmission({ status: 'idle' })}
            >
              Start a new request <ArrowIcon />
            </button>
          </div>
        ) : (
          <form
            name={enquiryForm.name}
            method="POST"
            action={enquiryForm.endpoint}
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={submit}
            aria-busy={submission.status === 'pending'}
            onChange={() => {
              if (!submitting.current && submission.status === 'error')
                setSubmission({ status: 'idle' })
            }}
            className="border border-ink-2 bg-ink-2/40 p-6 sm:p-10"
          >
            <input type="hidden" name="form-name" value={enquiryForm.name} />
            <input
              type="hidden"
              name="subject"
              value={`Rental enquiry: ${quote.count} ${quote.count === 1 ? 'item' : 'items'}`}
            />
            <input type="hidden" name="items" value={summary} />
            <p hidden>
              <label>
                Leave this empty
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <fieldset
              disabled={locked}
              className="space-y-8 disabled:opacity-70"
            >
              <legend className="sr-only">Your rental request</legend>

              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="mono text-concrete-3">
                    Equipment &amp; quantity
                  </h3>
                  {quote.count > 0 && (
                    <button
                      type="button"
                      onClick={quote.clear}
                      className="mono text-steel hover:text-signal"
                    >
                      Clear list
                    </button>
                  )}
                </div>
                {quote.lines.length === 0 ? (
                  <div
                    className={`border-2 border-dashed p-6 text-center ${emptyError ? 'border-red-400' : 'border-ink-2'}`}
                  >
                    <p className="mb-1 font-semibold">
                      Your quote list is empty
                    </p>
                    <p className="text-sm text-concrete-3">
                      Pick items below, or use{' '}
                      <span className="text-signal">Add to quote</span> on any
                      item in the{' '}
                      <Link to="/" hash="formwork" className="underline">
                        catalogue
                      </Link>
                      .
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-ink-2 border-y border-ink-2">
                    {quote.lines.map(({ product, quantity }) => (
                      <li
                        key={product.slug}
                        className="flex items-center gap-4 py-3"
                      >
                        <img
                          src={cdnImage(product.image, 120)}
                          alt=""
                          width={56}
                          height={42}
                          className="h-[42px] w-14 shrink-0 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold">
                            {product.name}
                          </p>
                          <p className="mono text-steel">{product.code}</p>
                        </div>
                        <div className="flex items-center border border-ink-2">
                          <button
                            type="button"
                            aria-label={`Decrease ${product.name} quantity`}
                            disabled={quantity <= 1}
                            onClick={() =>
                              quote.setQuantity(product.slug, quantity - 1)
                            }
                            className="grid h-9 w-9 place-items-center hover:bg-ink-2 disabled:opacity-30"
                          >
                            <MinusIcon width={14} />
                          </button>
                          <input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={MAX_QUANTITY}
                            value={quantity}
                            aria-label={`${product.name} quantity`}
                            onChange={(event) =>
                              quote.setQuantity(
                                product.slug,
                                Number(event.target.value),
                              )
                            }
                            className="h-9 w-16 border-x border-ink-2 bg-transparent text-center font-mono [appearance:textfield] focus:outline-none focus:bg-ink-2 [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            aria-label={`Increase ${product.name} quantity`}
                            onClick={() =>
                              quote.setQuantity(product.slug, quantity + 1)
                            }
                            className="grid h-9 w-9 place-items-center hover:bg-ink-2"
                          >
                            <PlusIcon width={14} />
                          </button>
                        </div>
                        <span className="mono hidden w-16 text-steel sm:block">
                          {product.unit}
                        </span>
                        <button
                          type="button"
                          aria-label={`Remove ${product.name}`}
                          onClick={() => quote.remove(product.slug)}
                          className="grid h-9 w-9 place-items-center text-steel hover:text-signal"
                        >
                          <CloseIcon width={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {notInQuote.length > 0 && (
                  <div className="mt-4">
                    <label htmlFor="enquiry-add" className="sr-only">
                      Add equipment to your quote
                    </label>
                    <select
                      id="enquiry-add"
                      ref={addSelect}
                      value=""
                      aria-invalid={emptyError}
                      aria-describedby={
                        emptyError ? 'enquiry-empty' : undefined
                      }
                      onChange={(event) => {
                        quote.add(event.target.value)
                        setEmptyError(false)
                      }}
                      className="form-input cursor-pointer"
                    >
                      <option value="" disabled>
                        + Add equipment…
                      </option>
                      {['formwork', 'machines'].map((category) => (
                        <optgroup
                          key={category}
                          label={
                            category === 'formwork'
                              ? 'Formwork & shuttering'
                              : 'Machines & tools'
                          }
                        >
                          {notInQuote
                            .filter((product) => product.category === category)
                            .map((product) => (
                              <option key={product.slug} value={product.slug}>
                                {product.name}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                )}
                {emptyError && (
                  <p
                    id="enquiry-empty"
                    role="alert"
                    className="mt-2 text-sm text-red-300"
                  >
                    Add at least one item so we know what to quote for.
                  </p>
                )}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-name" className="form-label">
                    Your name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-phone" className="form-label">
                    Phone number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    minLength={8}
                    maxLength={20}
                    pattern="[0-9+\-\s()]{8,20}"
                    title="Digits, spaces, + and - only"
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-email" className="form-label">
                    Email{' '}
                    <span className="normal-case text-steel">(optional)</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-location" className="form-label">
                    Site location
                  </label>
                  <input
                    id="enquiry-location"
                    name="site-location"
                    required
                    maxLength={200}
                    placeholder="Area, town or landmark"
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-start" className="form-label">
                    Needed from
                  </label>
                  <input
                    id="enquiry-start"
                    name="start-date"
                    type="date"
                    className="form-input [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-duration" className="form-label">
                    Hire period
                  </label>
                  <select
                    id="enquiry-duration"
                    name="duration"
                    defaultValue={rentalDurations[1]}
                    className="form-input cursor-pointer"
                  >
                    {rentalDurations.map((duration) => (
                      <option key={duration}>{duration}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="form-label">
                  Anything else?{' '}
                  <span className="normal-case text-steel">(optional)</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  maxLength={2000}
                  rows={4}
                  placeholder="Slab area, column sizes, floor height, delivery timing…"
                  className="form-input resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  aria-describedby="enquiry-note"
                  className="action text-lg"
                >
                  {submission.status === 'pending'
                    ? 'Sending…'
                    : 'Send rental request'}
                  <ArrowIcon />
                </button>
                <p className="text-sm text-steel">
                  We usually reply the same working day.
                </p>
              </div>
            </fieldset>
            <p role="status" className="sr-only">
              {submission.status === 'pending' ? 'Sending your request…' : ''}
            </p>
            {submission.status === 'error' && (
              <p
                role="alert"
                className="mt-6 border-l-4 border-red-400 bg-red-400/10 px-4 py-3 text-red-200"
              >
                We couldn’t send your request. Your details are still here, so
                please try again
                {site.contact.phone
                  ? ` or call us on ${site.contact.phone}`
                  : ''}
                .
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
