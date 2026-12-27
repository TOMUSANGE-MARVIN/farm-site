import React from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, CONTACT_PHONE, SIGN_IN, SIGN_UP, SOCIAL } from '../config'
import { SOLUTIONS } from '../data/solutions'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top-inner">
          <div className="site-footer-shape-1 float-bob-x" style={{ backgroundImage: 'url(/assets/images/shapes/site-footer-shape-1.png)' }}></div>
          <div className="row">
            <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="100ms">
              <div className="footer-widget__column footer-widget__about"><br />
                <div className="footer-widget__title-box">
                  <h3 className="footer-widget__title sf-logo">
                    <img src="/smartfarm-mark.svg" alt="" width="30" height="30" />
                    <span>Smart<b>Farm</b></span>
                  </h3>
                </div>
                <div className="footer-widget__about-text-box">
                  <p className="footer-widget__about-text">Farm management software for livestock, crops, greenhouses and the books. Built in Uganda for East African farms.</p>
                </div>
                <div className="sf-footer-cta">
                  <a href={SIGN_UP} className="thm-btn">Start free <i><span>&#8594;</span></i></a>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="200ms">
              <div className="footer-widget__column footer-widget__Explore"><br />
                <div className="footer-widget__title-box">
                  <h3 className="footer-widget__title">Explore</h3>
                </div>
                <ul className="footer-widget__Explore-list list-unstyled">
                  <li><Link to="/about">About</Link></li>
                  <li><Link to="/features">Features</Link></li>
                  <li><Link to="/pricing">Pricing</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                  <li><a href={SIGN_IN}>Sign in</a></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="300ms">
              <div className="footer-widget__column footer-widget__Explore"><br />
                <div className="footer-widget__title-box">
                  <h3 className="footer-widget__title">Solutions</h3>
                </div>
                <ul className="footer-widget__Explore-list list-unstyled">
                  {SOLUTIONS.map((s) => (
                    <li key={s.slug}><Link to={`/solutions/${s.slug}`}>{s.title}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="400ms">
              <div className="footer-widget__column footer-widget__Contact"><br />
                <div className="footer-widget__title-box">
                  <h3 className="footer-widget__title">Contact</h3>
                </div>
                <ul className="footer-widget__Contact-list list-unstyled">
                  <li>
                    <div className="icon"><span>&#8982;</span></div>
                    <div className="text"><p>Made in Uganda for farms across East Africa</p></div>
                  </li>
                  {CONTACT_PHONE && (
                    <li>
                      <div className="icon"><span>&#9990;</span></div>
                      <div className="text"><p><a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a></p></div>
                    </li>
                  )}
                  <li>
                    <div className="icon"><span>&#x2709;</span></div>
                    <div className="text">
                      {CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : <Link to="/contact">Send us a message</Link>}
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="site-footer__bottom-inner">
                <p className="site-footer__bottom-text">© Copyright {new Date().getFullYear()} SmartFarm</p>
                {SOCIAL.length > 0 && (
                  <div className="site-footer__social">
                    {SOCIAL.map((s) => <a key={s.href} href={s.href} className={s.icon} aria-label={s.label}></a>)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
