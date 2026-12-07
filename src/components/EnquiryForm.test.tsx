import { readFileSync } from 'node:fs'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { EnquiryForm } from './EnquiryForm'
import { AddToQuoteButton } from './AddToQuoteButton'
import { enquiryForm } from '../data/site'
import { findProduct } from '../data/products'
import { QuoteProvider } from '../lib/quote'

beforeEach(() => {
  localStorage.clear()
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function Page() {
  return (
    <QuoteProvider>
      <AddToQuoteButton product={findProduct('jacky')!} />
      <EnquiryForm />
    </QuoteProvider>
  )
}

async function renderForm() {
  const root = createRootRoute()
  const route = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: Page,
  })
  const router = createRouter({
    routeTree: root.addChildren([route]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  render(<RouterProvider router={router} />)
  await screen.findByRole('heading', { name: /Tell us what/ })
  return userEvent.setup()
}

async function fillForm(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: /Add to quote/ }))
  await user.click(
    screen.getByRole('button', { name: 'Increase Jacky (prop jack) quantity' }),
  )
  await user.selectOptions(
    screen.getByLabelText('Add equipment to your quote'),
    'vibrator-machine',
  )
  await user.type(screen.getByLabelText('Your name'), 'Karthik Raman')
  await user.type(screen.getByLabelText('Phone number'), '+91 98400 12345')
  await user.type(screen.getByLabelText('Site location'), 'Velachery, Chennai')
}

const submitButton = () =>
  screen.getByRole('button', { name: /Send rental request|Sending/ })

describe('rental enquiries', () => {
  it('sends the quote list and site details, then clears the list', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response('Accepted'))
    vi.stubGlobal('fetch', fetch)
    const user = await renderForm()
    await fillForm(user)
    await user.click(submitButton())
    await screen.findByText('Thank you, Karthik.')
    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, init] = fetch.mock.calls[0]
    expect(url).toBe(enquiryForm.endpoint)
    expect(init.headers['Content-Type']).toBe(
      'application/x-www-form-urlencoded',
    )
    const fields = Object.fromEntries(new URLSearchParams(init.body))
    expect(fields).toMatchObject({
      'form-name': 'rental-enquiry',
      subject: 'Rental enquiry: 2 items',
      items:
        'FW-04 Jacky (prop jack) × 2 pcs\nMC-06 Vibrator machine × 1 machines',
      name: 'Karthik Raman',
      phone: '+91 98400 12345',
      'site-location': 'Velachery, Chennai',
      'bot-field': '',
    })
    expect(screen.getByText(/request for 2 items/)).toBeTruthy()
    await user.click(
      screen.getByRole('button', { name: /Start a new request/ }),
    )
    expect(screen.getByText('Your quote list is empty')).toBeTruthy()
  })

  it('asks for at least one item before sending', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    await renderForm()
    fireEvent.submit(submitButton().closest('form')!)
    expect(await screen.findByRole('alert')).toBeTruthy()
    expect(fetch).not.toHaveBeenCalled()
  })

  it.each([400, 500])(
    'keeps details after HTTP %s and supports retry',
    async (status) => {
      const fetch = vi
        .fn()
        .mockResolvedValueOnce(new Response('', { status }))
        .mockResolvedValueOnce(new Response('Accepted'))
      vi.stubGlobal('fetch', fetch)
      const user = await renderForm()
      await fillForm(user)
      await user.click(submitButton())
      await screen.findByRole('alert')
      expect(
        (screen.getByLabelText('Your name') as HTMLInputElement).value,
      ).toBe('Karthik Raman')
      expect(
        (
          screen.getByLabelText(
            'Jacky (prop jack) quantity',
          ) as HTMLInputElement
        ).value,
      ).toBe('2')
      await user.click(submitButton())
      await screen.findByText('Thank you, Karthik.')
      expect(fetch.mock.calls[1][1].body).toBe(fetch.mock.calls[0][1].body)
    },
  )

  it('handles network failures', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Offline')))
    const user = await renderForm()
    await fillForm(user)
    await user.click(submitButton())
    await screen.findByRole('alert')
    expect(screen.queryByText(/Thank you/)).toBeNull()
  })

  it('blocks duplicate submissions while pending', async () => {
    let resolve!: (response: Response) => void
    const fetch = vi.fn().mockReturnValue(
      new Promise<Response>((done) => {
        resolve = done
      }),
    )
    vi.stubGlobal('fetch', fetch)
    const user = await renderForm()
    await fillForm(user)
    const form = submitButton().closest('form')!
    act(() => {
      fireEvent.submit(form)
      fireEvent.submit(form)
    })
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(form.getAttribute('aria-busy')).toBe('true')
    await act(async () => resolve(new Response('Accepted')))
    expect(screen.getByText('Thank you, Karthik.')).toBeTruthy()
  })

  it('rejects unprocessed registration HTML even with HTTP 200', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          new Response(readFileSync('public/__forms.html', 'utf8')),
        ),
    )
    const user = await renderForm()
    await fillForm(user)
    await user.click(submitButton())
    await screen.findByRole('alert')
  })

  it('matches the static registration names and honeypot', async () => {
    await renderForm()
    const form = submitButton().closest('form')!
    const registration = new DOMParser()
      .parseFromString(readFileSync('public/__forms.html', 'utf8'), 'text/html')
      .querySelector('form')!
    for (const attribute of [
      'name',
      'method',
      'data-netlify',
      'netlify-honeypot',
    ])
      expect(form.getAttribute(attribute)).toBe(
        registration.getAttribute(attribute),
      )
    const names = (element: Element) =>
      [...element.querySelectorAll('[name]')]
        .map((field) => field.getAttribute('name'))
        .sort()
    expect(names(form)).toEqual(names(registration))
  })
})
