import React from 'react'
import { SIGN_UP } from '../config'
import { PageHeader, ThmBtn } from '../components/ui'

const I = '/assets/images'

const FEATURES = [
  {
    id: 'livestock',
    title: 'Livestock',
    img: `${I}/services/g3.jpg`,
    text: 'Register animals one by one by tag, or as groups such as a flock or a pond. Keep weights, health checks, vaccinations, deworming and treatments, and record milk, eggs and other produce every day.',
    points: ['Daily gain worked out from weights', 'Health records with the next due date', 'Medicine taken from the store as you record it'],
  },
  {
    id: 'crops',
    title: 'Crops',
    img: `${I}/services/t2.jpg`,
    text: 'Plan a crop cycle for each field, block or greenhouse with the crop, variety, area and expected harvest. Log activities from land preparation to weeding, and record harvests as they come in.',
    points: ['Fertiliser, pesticide and seed taken from the store', 'Harvests go straight into stock', 'Yield per square metre at the end of the cycle'],
  },
  {
    id: 'stock',
    title: 'Stores and Stock',
    img: `${I}/services/b3.jpg`,
    text: 'Keep every store on every farm: feed, seed, fertiliser, medicine and produce. Receive, issue, adjust and transfer, and see what is running low before it runs out.',
    points: ['Reorder levels for each product in each store', 'A stock ledger that cannot be rewritten', 'Low stock listed on the dashboard'],
  },
  {
    id: 'tasks',
    title: 'Tasks and Alerts',
    img: `${I}/resources/f3.webp`,
    text: 'Give work to the team with an owner and a due date. Alerts from sensors, greenhouses, devices and equipment land on one board, and any alert can become a task with a name on it.',
    points: ['Alerts by severity: info, warning, critical', 'A device that goes quiet raises its own alert', 'Acknowledge an alert, then resolve it'],
  },
  {
    id: 'climate',
    title: 'Greenhouse Climate',
    img: `${I}/backgrounds/biotechnology-woman-engineer-examining-plants-disease.jpg`,
    text: 'Write a climate profile once for each crop and growth stage: temperature, humidity, soil moisture and more. Every greenhouse growing that crop is measured against it, with a forecast of the next 24 hours.',
    points: ['Minimum, maximum and critical limits', 'Profiles need approval before they apply', 'Sensors with their own login and valid ranges'],
  },
  {
    id: 'equipment',
    title: 'Equipment Control',
    img: `${I}/resources/about-three-img-3.jpg`,
    text: 'Switch fans, vents, shade screens, heaters, cooling pads, misters, pumps, valves and lights from the app, or let rules do it. The gateway on site enforces every limit, online or not.',
    points: ['Nothing moves until it is commissioned on site', 'Interlocks so two things never run together', 'Every command and change in the history'],
  },
  {
    id: 'ai',
    title: 'AI Camera Monitoring',
    img: `${I}/services/h7.jpg`,
    text: 'Edge AI boxes watch your cameras for things like lameness, hygiene lapses or people where they should not be. New models run quietly in shadow mode while people review what they see, and only a model that passes goes live.',
    points: ['A review queue: real, false alarm or can\u2019t tell', 'Precision, recall and false alerts measured', 'Confirmed detections open incidents with an owner'],
  },
  {
    id: 'sales',
    title: 'Sales and Invoices',
    img: `${I}/services/m2.webp`,
    text: 'Keep your customers, sell from stock and send invoices with due dates. Record payments as they arrive, in part or in full, by cash, mobile money, bank transfer, card or cheque.',
    points: ['Produce leaves the store as you sell it', 'Outstanding and overdue balances at a glance', 'Amounts in your own currency'],
  },
  {
    id: 'purchasing',
    title: 'Purchases and Expenses',
    img: `${I}/services/h1.webp`,
    text: 'Keep your suppliers and raise purchase orders. When goods arrive, receive them in part or in full straight into the store. Record every other cost as an expense in a category.',
    points: ['Purchase orders from draft to received', 'Expenses by category and supplier', 'Spending compared month by month'],
  },
  {
    id: 'reports',
    title: 'Reports and Trials',
    img: `${I}/backgrounds/COVID-19-crisis-offers-opportunities-to-upgrade-Indian-agriculture.jpg`,
    text: 'See production, yield, feed conversion and spending over the last month or the last year. Test a change properly with a trial: a control group, a treatment group and an honest answer at the end.',
    points: ['Reports from 30 days to 12 months', 'Trials with confidence intervals, not guesses', 'A plain verdict: worked, didn\u2019t, or not enough data'],
  },
  {
    id: 'team',
    title: 'Team, Roles and Your Data',
    img: `${I}/backgrounds/d5.jpg`,
    text: 'Invite managers, herders, agronomists and accountants. Each role decides exactly what a person can see and change, and nobody can hand out more than they have themselves.',
    points: ['An audit log of every change that nobody can edit', 'CSV exports of animals, stock, sales and expenses', 'Signed webhooks to your own systems'],
  },
]

export default function Features() {
  return (
    <>
      <PageHeader title="Features" image="/assets/images/backgrounds/v1.jpg" trail={[['Features']]} />

      {/*Features Start*/}
      <section className="about-one sf-features">
        <div className="container">
          <nav className="sf-feature-nav" aria-label="Features">
            {FEATURES.map((f) => <a key={f.id} href={`#${f.id}`}>{f.title}</a>)}
          </nav>
          {FEATURES.map((f, i) => {
            const image = (
              <div className="col-xl-6" key="img">
                <div className="about-one__img-one sf-feature-img">
                  <img src={f.img} alt="" />
                </div>
              </div>
            )
            const text = (
              <div className="col-xl-6" key="text">
                <div className="about-one__left">
                  <div className="section-title text-left">
                    <span className="section-title__tagline">{String(i + 1).padStart(2, '0')}</span>
                    <h2 className="section-title__title">{f.title}</h2>
                  </div>
                  <p className="mb-4" style={{ textAlign: 'justify' }}>{f.text}</p>
                  <ul className="list-unstyled sf-checks">
                    {f.points.map((p) => <li key={p}><span className="fa fa-check"></span>{p}</li>)}
                  </ul>
                  <div className="about-one__btn-and-ceo">
                    <div className="about-one__btn-box">
                      <ThmBtn to={SIGN_UP} className="about-one__btn">Try It Free</ThmBtn>
                    </div>
                  </div>
                </div>
              </div>
            )
            return (
              <div className="row align-items-center sf-feature-row" data-aos="fade-up" id={f.id} key={f.id}>
                {i % 2 === 0 ? [image, text] : [text, image]}
              </div>
            )
          })}
        </div>
      </section>
      {/*Features End*/}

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
                  <h2 className="section-title__title" style={{ color: 'white' }}>Every Module, <br />On Every Plan</h2>
                </div>
                <div className="cta-one__right">
                  <ThmBtn to="/pricing" className="cta-one__btn">See Pricing</ThmBtn>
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
