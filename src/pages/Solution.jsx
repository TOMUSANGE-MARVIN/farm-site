import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { SIGN_UP } from '../config'
import { PageHeader } from '../components/ui'
import { SOLUTIONS } from '../data/solutions'
import NotFound from './NotFound'

export default function Solution() {
  const { slug } = useParams()
  const s = SOLUTIONS.find((x) => x.slug === slug)
  if (!s) return <NotFound />

  return (
    <>
      <PageHeader title={s.title} image={s.bg} trail={[['Solutions', '/solutions'], [s.title]]} />

      {/*Services Details Start*/}
      <div className="services-details">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-lg-5">
              <div className="services-details__left">
                <div className="sidebar__single sidebar__category">
                  <h3 className="sidebar__title">All Solutions</h3>
                  <ul className="sidebar__category-list list-unstyled service-details__sidebar-service-list">
                    {SOLUTIONS.map((x) => (
                      <li key={x.slug} className={x.slug === s.slug ? 'active' : ''}>
                        <Link to={`/solutions/${x.slug}`}>{x.title}<span>&#8594;</span></Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="services-details__need-help">
                  <div className="services-details__need-help-bg" style={{ backgroundImage: 'url(/assets/images/services/services-details-need-help-bg.jpg)' }}></div>
                  <h3 className="services-details__need-help-title">Start With <br /> One Farm, <br /> Free!</h3>
                  <div className="services-details__need-help-icon">
                    <span className="fa fa-user sf-help-icon"></span>
                  </div>
                  <div className="services-details__need-help-contact">
                    <p>No card. No trial clock.</p>
                    <a href={SIGN_UP}>Create your account</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-8 col-lg-7">
              <div className="services-details__right">
                <div className="services-details__content-box">
                  <div className="services-details__img">
                    <img src={s.main} alt="" />
                    <div className="services-details__img-icon">
                      <span><img src={s.icon} alt="" /></span>
                    </div>
                  </div>
                  <h3 className="services-details__title">SmartFarm for {s.title}</h3>
                  <p className="mb-4" style={{ textAlign: 'justify' }}>{s.description}</p>
                </div>
                <div className="service-details__choose">
                  <div className="row">
                    <div className="col-xl-6">
                      <div className="service-details__choose-img">
                        <img src={s.choose} alt="" />
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="service-details__choose-content">
                        <h4 className="service-details__choose-title">{s.chooseTitle}</h4><br />
                        <ul className="list-unstyled service-details__choose-points">
                          {s.points.map((p) => (
                            <li key={p}>
                              <div className="icon"><i>&#10003;</i></div>
                              <div className="text"><p>{p}</p></div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="sf-solution-cta">
                  <a href={SIGN_UP} className="thm-btn">Start Free <i><span>&#8594;</span></i></a>
                  <Link to="/features" className="sf-read-more">See every feature <span>&#8594;</span></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*Services Details End*/}
    </>
  )
}
