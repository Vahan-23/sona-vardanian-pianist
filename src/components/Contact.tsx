import { useState, type FormEvent } from 'react'
import { eventTypes, gallery, site } from '../data/content'
import { Eyebrow } from './Reveal'
import { Photo } from './Photo'

type Fields = {
  name: string
  email: string
  date: string
  venue: string
  eventType: string
  message: string
}

const empty: Fields = {
  name: '',
  email: '',
  date: '',
  venue: '',
  eventType: '',
  message: '',
}

function todayLocal() {
  const date = new Date()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function compose(fields: Fields) {
  return [
    'Hello Sona, I would like to book you for an event.',
    '',
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Event date: ${fields.date || '—'}`,
    `Venue: ${fields.venue || '—'}`,
    `Event type: ${fields.eventType || '—'}`,
    `Message: ${fields.message || '—'}`,
  ].join('\n')
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [status, setStatus] = useState('')
  const portrait = gallery[2]

  const update = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }))
  }

  const valid = () => {
    const next: { name?: string; email?: string } = {}
    if (!fields.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = 'Please add a valid email.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const send = (channel: 'whatsapp' | 'email') => {
    if (!valid()) return
    const text = compose(fields).slice(0, 1500)
    if (channel === 'whatsapp') {
      const url = `${site.whatsapp}?text=${encodeURIComponent(text)}`
      const opened = window.open(url, '_blank', 'noopener,noreferrer')
      if (!opened) window.location.href = url
      setStatus('Opening WhatsApp with your note.')
      return
    }
    const url = `mailto:${site.email}?subject=${encodeURIComponent('Booking enquiry — Sona Vardanian')}&body=${encodeURIComponent(text)}`
    window.location.href = url
    setStatus('Opening your email app with your note.')
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    send('whatsapp')
  }

  return (
    <section id="contact" className="scroll-mt-20 relative bg-ink text-ivory">
      <div className="lg:hidden">
        <Photo
          id="red-seated"
          alt={portrait.alt}
          sizes="100vw"
          objectPosition="22% center"
          className="block w-full"
          imgClassName="block aspect-[3/2] w-full object-cover"
        />
      </div>
      <div className="relative overflow-hidden py-14 md:py-28">
        <Photo
          id="red-seated"
          alt=""
          sizes="100vw"
          objectPosition="22% center"
          className="absolute inset-0 hidden h-full w-full lg:block"
          imgClassName="h-full w-full object-cover"
        />
        <div className="absolute inset-0 hidden bg-ink/80 lg:block" aria-hidden="true" />
        <div className="shell relative grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <Eyebrow light>Booking</Eyebrow>
          <h2 className="font-serif text-[2.6rem] leading-[0.95] font-medium text-pretty sm:text-5xl md:text-6xl">
            Let&apos;s create an unforgettable atmosphere
          </h2>
          <p className="mt-5 max-w-md text-ivory/75">
            {site.location}. {site.availability}.
          </p>
          <ul className="mt-8 divide-y divide-ivory/15 border-y border-ivory/15 lg:mt-10">
            <li>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-4 py-4">
                <span className="text-[0.66rem] tracking-[0.2em] text-gold uppercase">WhatsApp</span>
                <span className="font-serif text-xl sm:text-2xl">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone}`} className="flex items-baseline justify-between gap-4 py-4">
                <span className="text-[0.66rem] tracking-[0.2em] text-gold uppercase">Phone</span>
                <span className="font-serif text-xl sm:text-2xl">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-baseline justify-between gap-4 py-4">
                <span className="shrink-0 text-[0.66rem] tracking-[0.2em] text-gold uppercase">Email</span>
                <span className="text-right font-serif text-lg sm:text-2xl">{site.email}</span>
              </a>
            </li>
            <li className="flex items-baseline justify-between gap-4 py-4">
              <span className="text-[0.66rem] tracking-[0.2em] text-gold uppercase">Location</span>
              <span className="text-right font-serif text-xl sm:text-2xl">{site.location}</span>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="bg-ivory p-6 text-ink sm:p-8" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-1">
              <span className="text-[0.66rem] tracking-[0.18em] text-mist uppercase">Name</span>
              <input
                className="field"
                name="name"
                autoComplete="name"
                value={fields.name}
                onChange={(event) => update('name', event.target.value)}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <span id="name-error" className="mt-1 block text-sm text-crimson" role="alert">
                  {errors.name}
                </span>
              )}
            </label>
            <label className="block">
              <span className="text-[0.66rem] tracking-[0.18em] text-mist uppercase">Email</span>
              <input
                className="field"
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                value={fields.email}
                onChange={(event) => update('email', event.target.value)}
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <span id="email-error" className="mt-1 block text-sm text-crimson" role="alert">
                  {errors.email}
                </span>
              )}
            </label>
            <label className="block">
              <span className="text-[0.66rem] tracking-[0.18em] text-mist uppercase">Event date</span>
              <input
                className="field"
                type="date"
                name="date"
                min={todayLocal()}
                value={fields.date}
                onChange={(event) => update('date', event.target.value)}
              />
            </label>
            <label className="block">
              <span className="text-[0.66rem] tracking-[0.18em] text-mist uppercase">Venue</span>
              <input
                className="field"
                name="venue"
                placeholder="Hotel or private address"
                value={fields.venue}
                onChange={(event) => update('venue', event.target.value)}
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-[0.66rem] tracking-[0.18em] text-mist uppercase">Event type</span>
              <select
                className="field"
                name="eventType"
                value={fields.eventType}
                onChange={(event) => update('eventType', event.target.value)}
              >
                <option value="">Select an occasion</option>
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="text-[0.66rem] tracking-[0.18em] text-mist uppercase">Message</span>
              <textarea
                className="field min-h-28 resize-y"
                name="message"
                value={fields.message}
                onChange={(event) => update('message', event.target.value)}
              />
            </label>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="submit" className="btn w-full bg-crimson text-ivory hover:bg-crimson-deep sm:w-auto">
              Request via WhatsApp
            </button>
            <button type="button" className="btn w-full border-ink/20 text-ink hover:border-crimson hover:text-crimson sm:w-auto" onClick={() => send('email')}>
              Send by email
            </button>
          </div>
          <p className="mt-4 min-h-6 text-sm text-mist" aria-live="polite">
            {status}
          </p>
        </form>
        </div>
      </div>
    </section>
  )
}
