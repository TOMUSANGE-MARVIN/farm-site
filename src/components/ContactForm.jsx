import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CONTACT_EMAIL, SIGN_UP } from '../config'

const TOPICS = {
  standard: 'Standard plan',
  enterprise: 'Enterprise plan',
  devices: 'Connecting sensors and equipment',
  other: 'A question about SmartFarm',
}

/**
 * The template's contact form. It opens the visitor's email app addressed to
 * CONTACT_EMAIL. Without an address, production builds show a sign-up prompt.
 */
export default function ContactForm({ variant = 'one' }) {
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  const plan = params.get('plan')
  const topic = TOPICS[plan] ? plan : 'other'

  if (!CONTACT_EMAIL && !import.meta.env.DEV)
    return (
      <div className="sf-form-fallback">
        <h3>Start with one farm, free.</h3>
        <p>The quickest way to try SmartFarm is to create an account. It takes a minute.</p>
        <a href={SIGN_UP} className="thm-btn">Start Free <i><span>&#8594;</span></i></a>
      </div>
    )

  function submit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = `SmartFarm: ${TOPICS[f.get('topic')] ?? TOPICS.other}`
    const body = [`Name: ${f.get('name')}`, `Farm or organisation: ${f.get('farm') || '-'}`, `Phone: ${f.get('phone') || '-'}`, '', f.get('message')].join('\n')
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const box = variant === 'one' ? 'contact-one__input-box' : 'contact-form__input-box'
  return (
    <form onSubmit={submit} className={variant === 'one' ? 'contact-one__form' : 'sf-contact-two-form'}>
      {!CONTACT_EMAIL && <p className="sf-dev-note">Set VITE_CONTACT_EMAIL to turn this form on. This note only shows in development.</p>}
      <fieldset disabled={!CONTACT_EMAIL}>
        <div className="row">
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className={box}>
              <input type="text" placeholder="Your Name" name="name" required autoComplete="name" />
            </div>
          </div>
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className={box}>
              <input type="text" placeholder="Farm or Organisation" name="farm" autoComplete="organization" />
            </div>
          </div>
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className={box}>
              <input type="text" inputMode="tel" placeholder="Phone (optional)" name="phone" autoComplete="tel" />
            </div>
          </div>
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className={box}>
              <select name="topic" defaultValue={topic} className="sf-select" aria-label="What is it about?">
                {Object.entries(TOPICS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-12">
            <div className={`${box} text-message-box`}>
              <textarea name="message" placeholder="Tell us about your farm" required></textarea>
            </div>
            <div className={variant === 'one' ? 'contact-one__btn-box' : 'contact-form__btn-box'}>
              <button type="submit" className={`thm-btn ${variant === 'one' ? 'contact-one__btn' : 'contact-two__btn'}`}>Write the Email <i><span>&#8594;</span></i></button>
              <span className="sf-form-hint">{sent ? `Your email app should have opened. If not, write to ${CONTACT_EMAIL}.` : 'Opens your email app with this filled in.'}</span>
            </div>
          </div>
        </div>
      </fieldset>
    </form>
  )
}
