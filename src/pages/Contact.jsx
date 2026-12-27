import React from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, CONTACT_PHONE, SIGN_IN, SIGN_UP } from '../config'
import { PageHeader, SectionTitle } from '../components/ui'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  const cards = [
    CONTACT_EMAIL
      ? { icon: 'fa fa-envelope', label: 'Write Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }
      : { icon: 'fa fa-question', label: 'Plans and limits', value: 'See pricing', to: '/pricing' },
    CONTACT_PHONE
      ? { icon: 'fa fa-phone', label: 'Have a question?', value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, '')}` }
      : { icon: 'fa fa-user', label: 'Rather try it first?', value: 'Start free', href: SIGN_UP },
    { icon: 'fa fa-sign-in', label: 'Already a customer?', value: 'Sign in', href: SIGN_IN },
  ]

  return (
    <>
      <PageHeader title="Contact us" image="/assets/images/backgrounds/c2.jpg" trail={[['Contact']]} />

      {/*Contact Details Start*/}
      <section className="google-map sf-contact-cards">
        <div className="container">
          <div className="contact-details">
            <div className="row">
              {cards.map((c) => (
                <div className="col-xl-4 col-lg-4 col-md-6" key={c.label}>
                  <div className="contact-details__single">
                    <div className="contact-details__icon"><span className={c.icon}></span></div>
                    <div className="contact-details__text">
                      <p>{c.label}</p>
                      <h3>{c.to ? <Link to={c.to}>{c.value}</Link> : <a href={c.href}>{c.value}</a>}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/*Contact Details End*/}

      {/*Contact Two Start*/}
      <section className="contact-two">
        <div className="contact-two__shape-1 float-bob-x">
          <img src="/assets/images/shapes/contact-two-shape-1.png" alt="" />
        </div>
        <div className="container">
          <SectionTitle tagline="Write a Message" title="Tell us about your farm" align="center" />
          <p className="sf-center-note">Moving up a plan, connecting sensors and equipment, or working out whether SmartFarm fits. Include what you farm, how many sites and people you have, and what you use today.</p>
          <div className="contact-two__form-box">
            <ContactForm variant="two" />
          </div>
        </div>
      </section>
      {/*Contact Two End*/}
    </>
  )
}
