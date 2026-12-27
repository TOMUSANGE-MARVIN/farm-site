import React from 'react'
import { SIGN_UP } from '../config'
import { PageHeader, SectionTitle, ThmBtn } from '../components/ui'

/** Counts from the product itself (apps/api schema), not counting other. */
const COUNTS = [
  { icon: 'fa fa-th-large', count: 11, text: 'Modules' },
  { icon: 'fa fa-paw', count: 7, text: 'Animal types' },
  { icon: 'fa fa-thermometer-half', count: 15, text: 'Sensor types' },
  { icon: 'fa fa-cogs', count: 9, text: 'Equipment types' },
]

export default function About() {
  return (
    <>
      <PageHeader title="About us" image="/assets/images/backgrounds/t2.webp" trail={[['About']]} />

      {/*About Banner Start*/}
      <section className="w3l-banner-agency py-5" id="work">
        <div className="midd-w3 py-md-4">
          <div className="container">
            <div className="about-img-top mb-lg-5 mb-4">
              <img src="/assets/images/backgrounds/d2.jpg" data-aos="flip-left" alt="" className="img-fluid radius-image" />
            </div>
            <div className="row">
              <div className="col-lg-4 banner-content align-self">
                <h2 className="section-title__title">Built For <br /> Real Farms</h2>
              </div>
              <div className="col-lg-8 text-left ps-lg-5 mt-lg-0 mt-md-5 mt-4">
                <p className="mb-4" style={{ textAlign: 'justify' }}>
                  SmartFarm started with a simple problem: most farms in Uganda run on notebooks, WhatsApp messages and memory. The milk record is in one book, the feed in the store is in another, and nobody knows what a litre really cost until the end of the season, if ever. We built one system where the people who do the work record it as it happens, and the people who plan can see it straight away.
                </p>
                <p className="mb-4" style={{ textAlign: 'justify' }}>
                  It covers livestock, crops, greenhouses, stores, sales and spending, and it grows with you: from one farm and a handful of people to co-operatives with many sites. When you are ready, connect sensors and equipment through a gateway that keeps working when the internet doesn't.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*About Banner End*/}

      {/*Counter One Start*/}
      <section className="counter-one sf-counter">
        <div className="counter-one__bg" style={{ backgroundImage: 'url(/assets/images/shapes/counter-one-shape-3.png)' }}></div>
        <div className="container">
          <SectionTitle tagline="SmartFarm In Numbers" title="What you get on every plan" align="center" />
          <div className="counter-one__inner">
            <ul className="counter-one__list list-unstyled">
              {COUNTS.map((c) => (
                <li className="counter-one__single" key={c.text}>
                  <div className="counter-one__icon">
                    <span className={c.icon}></span>
                  </div>
                  <div className="counter-one__content-box">
                    <h3 className="odometer" data-count={c.count}>00</h3>
                    <p className="counter-one__text">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/*Counter One End*/}

      {/*Provide One Start*/}
      <section className="Provide-One">
        <div className="Provide-One__wrap">
          <div className="Provide-One__left">
            <div className="Provide-One__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/d3.webp)' }}></div>
            <div className="provide-one__sopport">
              <div className="provide-one__support-icon">
                <span><img src="/assets/images/icon/tractor.png" alt="" /></span>
              </div>
              <p className="provide-one__support-text">Start free and grow when you need to.</p>
            </div>
          </div>
          <div className="Provide-One__right">
            <div className="provide-one__bg-shape float-bob-x">
              <img src="/assets/images/backgrounds/provide-one-shape-1.png" alt="" />
            </div>
            <div className="Provide-One__content">
              <SectionTitle tagline="Our Advantages" title="Your records stay yours." light />
              <p className="mb-4" style={{ textAlign: 'justify', color: 'white' }}>Each organisation's data is walled off at every layer, down to the database itself. Passwords are stored as slow, salted hashes, every change goes into an audit log nobody can edit, and you can download your animals, stock, sales, expenses and audit log as CSV files on any plan, whenever you want.</p>
              <div className="Provide-One__progress">
                <div className="Provide-One__progress-box">
                  <div className="circle-progress" data-options='{ "value": 1,"thickness": 3,"emptyFill": "#36731f","lineCap": "square", "size": 108, "fill": { "color": "#ffcd1e" } }'></div>
                  <span>100%</span>
                </div>
                <div className="Provide-One__progress-content">
                  <h3>Modules on <br /> every plan</h3>
                </div>
              </div>
              <div className="Provide-One__progress">
                <div className="Provide-One__progress-box">
                  <div className="circle-progress" data-options='{ "value": 1,"thickness": 3,"emptyFill": "#36731f","lineCap": "square", "size": 108, "fill": { "color": "#ffcd1e" } }'></div>
                  <span>100%</span>
                </div>
                <div className="Provide-One__progress-content">
                  <h3>Of your data <br /> exportable</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Provide One End*/}

      {/*Cta One Start*/}
      <section className="cta-one">
        <div className="cta-one__bg jarallax" data-jarallax data-speed="0.2" data-imgposition="50% 0%" style={{ backgroundImage: 'url(/assets/images/backgrounds/cta-one-bg.jpg)' }}></div>
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="cta-one__inner">
                <div className="cta-one__left">
                  <div className="cta-one__icon">
                    <span><img src="/assets/images/icon/agriculture1.png" alt="" /></span>
                  </div>
                  <h2 className="section-title__title" style={{ color: 'white' }}>Start With One Farm. <br />It's Free.</h2>
                </div>
                <div className="cta-one__right">
                  <ThmBtn to={SIGN_UP} className="cta-one__btn">Start Free</ThmBtn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Cta One End*/}
    </>
  )
}
