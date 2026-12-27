import React from 'react'
import { Link } from 'react-router-dom'
import { PageHeader, SectionTitle, ThmBtn } from '../components/ui'
import { SOLUTIONS } from '../data/solutions'

export default function Solutions() {
  return (
    <>
      <PageHeader title="Solutions" image="/assets/images/backgrounds/c11.webp" trail={[['Solutions']]} />

      {/*Services One Start*/}
      <section className="services-one">
        <div className="services-one__bg" style={{ backgroundImage: 'url(/assets/images/shapes/services-one-shape-1.png)' }}></div>
        <div className="container">
          <SectionTitle tagline="One System, Set Up Your Way" title="Choose the farm you run" align="center" />
          <div className="row">
            {SOLUTIONS.map((s, i) => (
              <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={`${((i % 3) + 1) * 100}ms`} key={s.slug}>
                <div className="services-one__single">
                  <div className="services-one__img-box">
                    <div className="services-one__img">
                      <img src={s.card} alt="" />
                    </div>
                    <div className="services-one__icon">
                      <span><img src={s.icon} alt="" className="sf-icon-img" /></span>
                    </div>
                  </div>
                  <div className="services-one__content">
                    <h3 className="services-one__title"><Link to={`/solutions/${s.slug}`}>{s.title}</Link></h3>
                    <p className="services-one__text">{s.short}</p>
                    <Link to={`/solutions/${s.slug}`} className="sf-read-more">Read More <span>&#8594;</span></Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="sf-center-note">Running more than one kind of farm? Every module is on every plan, so you can turn on what you need. <Link to="/pricing">See pricing</Link>.</p>
          <div className="text-center"><ThmBtn to="/features">See All Features</ThmBtn></div>
        </div>
      </section>
      {/*Services One End*/}
    </>
  )
}
