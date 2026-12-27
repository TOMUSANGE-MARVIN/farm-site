import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRICES, SIGN_UP } from '../config'
import { PageHeader, SectionTitle, ThmBtn } from '../components/ui'

/** Limits match apps/api/src/modules/plans/plans.catalog.ts. */
const PLANS = [
  {
    key: 'free',
    name: 'Free',
    icon: 'fa fa-leaf',
    for: 'One farm finding its feet',
    limits: ['1 farm', '5 people', '5 connected devices', '250 MB of files'],
    cta: ['Start Free', SIGN_UP],
  },
  {
    key: 'standard',
    name: 'Standard',
    icon: 'fa fa-line-chart',
    for: 'A growing business with several sites',
    limits: ['5 farms', '25 people', '100 connected devices', '5 GB of files'],
    cta: ['Talk To Us', '/contact?plan=standard'],
    featured: true,
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    icon: 'fa fa-building',
    for: 'Co-operatives, estates and groups',
    limits: ['No limit on farms', 'No limit on people', 'No limit on devices', 'No limit on files'],
    cta: ['Talk To Us', '/contact?plan=enterprise'],
  },
]

const COMPARE = [
  ['Farms', '1', '5', 'No limit'],
  ['People, including pending invitations', '5', '25', 'No limit'],
  ['Connected devices', '5', '100', 'No limit'],
  ['File storage', '250 MB', '5 GB', 'No limit'],
]

const MODULES = [
  'Livestock, health and production',
  'Crop cycles and harvests',
  'Stores and stock',
  'Tasks and alerts',
  'Greenhouse climate and sensors',
  'Equipment control',
  'AI camera monitoring and incidents',
  'Sales, purchases and expenses',
  'Reports and trials',
  'Custom roles and the audit log',
  'CSV exports and webhooks',
]

const FAQ = [
  ['Is the free plan really free?', 'Yes. No card and no trial that runs out. It has every module; only the number of farms, people and devices and the amount of file storage are limited.'],
  ['How do I move to Standard or Enterprise?', 'Get in touch and we change your plan. There is no online checkout yet, so we agree terms with you directly. Nothing is lost when a plan changes.'],
  ['What happens when I reach a limit?', 'Nothing breaks and nothing is deleted. You can’t add the next farm, person or device until you move up or archive one. Settings shows how close you are to each limit.'],
  ['Can Enterprise limits be tailored?', 'Yes. Any limit can be set for one organisation when a standard plan doesn’t fit.'],
  ['Which currency are my books in?', 'Your own. Each organisation sets its currency, and payments can be cash, mobile money, bank transfer, card or cheque.'],
  ['How is my data kept separate from other farms?', 'Every request is checked for your organisation and your role, and the database itself filters every table by organisation as a second line of defence. Passwords are stored as slow, salted hashes and every change goes into an audit log nobody can edit.'],
  ['Can I take my data with me?', 'Yes, on any plan: animals, stock levels, stock movements, sales, expenses and the audit log as CSV files. Exports are kept for seven days and don’t count against storage.'],
]

function Price({ planKey }) {
  const p = PRICES[planKey]
  if (p && p.amount === 0) return <><span className="sf-price__amount">Free</span><span className="sf-price__per">for good</span></>
  if (p)
    return (
      <>
        <span className="sf-price__amount">{new Intl.NumberFormat('en', { style: 'currency', currency: p.currency, maximumFractionDigits: 0 }).format(p.amount)}</span>
        <span className="sf-price__per">{p.per ?? 'per month'}</span>
      </>
    )
  return <><span className="sf-price__amount sf-price__amount--ask">Ask Us</span><span className="sf-price__per">priced to your farm</span></>
}

export default function Pricing() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <PageHeader title="Pricing" image="/assets/images/backgrounds/main-slider-1-2.jpg" trail={[['Pricing']]} />

      {/*Pricing Start*/}
      <section className="sf-pricing">
        <div className="container">
          <SectionTitle tagline="Plans" title="Every module, on every plan" align="center" />
          <p className="sf-center-note">Plans differ in size, not in features. Move up when you have more farms, people and devices, not before.</p>
          <div className="row">
            {PLANS.map((p, i) => (
              <div className="col-xl-4 col-lg-4 wow fadeInUp" data-wow-delay={`${(i + 1) * 100}ms`} key={p.key}>
                <div className={`sf-plan ${p.featured ? 'sf-plan--featured' : ''}`}>
                  {p.featured && <span className="sf-plan__badge">Most farms grow into this</span>}
                  <div className="sf-plan__icon"><span className={p.icon}></span></div>
                  <h3 className="sf-plan__name">{p.name}</h3>
                  <p className="sf-plan__for">{p.for}</p>
                  <div className="sf-price"><Price planKey={p.key} /></div>
                  <ul className="list-unstyled sf-plan__list">
                    {p.limits.map((l) => <li key={l}><span className="fa fa-check"></span>{l}</li>)}
                    <li><span className="fa fa-check"></span>Every module included</li>
                  </ul>
                  <ThmBtn to={p.cta[1]} className="sf-plan__btn">{p.cta[0]}</ThmBtn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/*Pricing End*/}

      {/*Compare Start*/}
      <section className="sf-compare">
        <div className="container">
          <SectionTitle tagline="Compare" title="The same system, three sizes" align="center" />
          <div className="sf-compare__wrap">
            <table className="sf-compare__table">
              <thead>
                <tr>
                  <th><span className="sr-only">Feature</span></th>
                  <th>Free</th>
                  <th className="is-featured">Standard</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr className="sf-compare__group"><td colSpan={4}>Limits</td></tr>
                {COMPARE.map(([label, ...v]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    {v.map((x, i) => <td key={i} className={i === 1 ? 'is-featured' : ''}>{x}</td>)}
                  </tr>
                ))}
                <tr className="sf-compare__group"><td colSpan={4}>Modules</td></tr>
                {MODULES.map((m) => (
                  <tr key={m}>
                    <td>{m}</td>
                    {[0, 1, 2].map((i) => <td key={i} className={i === 1 ? 'is-featured' : ''}><span className="sf-tick fa fa-check" aria-label="Included"></span></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/*Compare End*/}

      {/*FAQ One Start*/}
      <section className="faq-one">
        <div className="faq-one-bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/d1.jpg)' }}></div>
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="faq-one__left">
                <SectionTitle tagline="Questions" title="Straight answers" />
                <div className="faq-one__img-box">
                  <div className="faq-one__img">
                    <img src="/assets/images/resources/f4.jpg" alt="" />
                    <div className="faq-one__img-icon"><span className="fa fa-question"></span></div>
                  </div>
                  <ul className="list-unstyled faq-one__points">
                    {['No card needed', 'Every module included', 'Your data, exportable'].map((t) => (
                      <li className="faq-one__points-list" key={t}>
                        <div className="faq-one__icon"><span className="fa fa-check"></span></div>
                        <div className="faq-one__text"><p>{t}</p></div>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="sf-faq-more">Something else? <Link to="/contact">Ask us</Link>.</p>
              </div>
            </div>
            <div className="col-xl-7">
              <div className="faq-one__right">
                <div className="faq-one-accrodion">
                  {FAQ.map(([q, a], i) => (
                    <div className={`accrodion ${open === i ? 'active' : ''}`} key={q}>
                      <button type="button" className="accrodion-title sf-accordion-btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                        <h4>{q}</h4>
                      </button>
                      {open === i && (
                        <div className="accrodion-content">
                          <div className="inner"><p>{a}</p></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*FAQ One End*/}
    </>
  )
}
