/** Where the SmartFarm web app lives. Sign-in and sign-up buttons go here. */
export const APP_URL = (import.meta.env.VITE_APP_URL ?? 'http://localhost:3001').replace(/\/$/, '')
export const SIGN_IN = `${APP_URL}/login`
export const SIGN_UP = `${APP_URL}/register`

/**
 * Contact details shown on the site. Leave one empty to hide it.
 * Set them with VITE_CONTACT_EMAIL and VITE_CONTACT_PHONE before publishing.
 */
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL ?? ''
export const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE ?? ''

/** Social links in the footer and mobile menu. An empty list hides them. */
export const SOCIAL = [
  // { label: 'Facebook', icon: 'fa fa-facebook', href: 'https://facebook.com/…' },
]

/**
 * Plan prices are a business decision: leave a price null and the page
 * shows "Ask us" with a link to the contact page instead of a number.
 */
export const PRICES = {
  free: { amount: 0, currency: 'USD' },
  standard: null,
  enterprise: null,
}
