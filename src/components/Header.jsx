import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CONTACT_EMAIL, CONTACT_PHONE, SIGN_IN, SIGN_UP, SOCIAL } from '../config'
import { NAV } from './nav'

function closeMobileNav() {
  document.querySelector('.mobile-nav__wrapper')?.classList.remove('expanded')
  document.body.classList.remove('locked')
}

export default function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const transparent = isHome && !scrolled

  return (
    <>
      <nav className="main-menu">
        <header
          className={`main-header ${transparent ? 'sf-header--clear' : ''}`}
          style={{
            boxShadow: transparent ? 'none' : '0 2px 12px rgba(0,0,0,0.08)',
            transition: 'box-shadow 0.3s',
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
          }}
        >
          <div className="main-header__wrapper" style={{ background: transparent ? 'transparent' : '#fff', transition: 'background 0.3s' }}>
            <div className="main-header__wrapper-inner">
              <div className="main-header__logo">
                <Link to="/" className="sf-logo" style={transparent ? { color: '#fff' } : undefined}>
                  <img src="/smartfarm-mark.svg" alt="" width="34" height="34" />
                  <span>Smart<b>Farm</b></span>
                </Link>
              </div>
              <div className="main-header__menu-box-bottom">
                <div className="main-menu__wrapper">
                  <div className="main-menu__wrapper-inner">
                    <div className="main-menu__left">
                      <div className="main-menu__main-menu-box">
                        <a href="#" className="mobile-nav__toggler" aria-label="Open menu"><i className="fa fa-bars"></i></a>
                        <ul className="main-menu__list">
                          {NAV.map(({ to, label, exact }) => {
                            const isActive = exact ? location.pathname === to : location.pathname.startsWith(to)
                            return (
                              <li key={to} className={isActive ? 'current' : ''}>
                                <Link
                                  to={to}
                                  style={{
                                    color: transparent ? '#fff' : '',
                                    fontWeight: isActive ? '700' : '',
                                    borderBottom: isActive ? '2px solid var(--agrion-base, #5cb85c)' : '',
                                  }}
                                >{label}</Link>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>
                    <div className="main-menu__right sf-header-actions">
                      <a href={SIGN_IN} className="sf-signin" style={{ color: transparent ? '#fff' : '' }}>Sign in</a>
                      <a href={SIGN_UP} className="thm-btn sf-header-btn">Start free <i><span>&#8594;</span></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      </nav>

      <div className="stricky-header stricked-menu main-menu">
        <div className="sticky-header__content"></div>
      </div>

      <div className="mobile-nav__wrapper">
        <div className="mobile-nav__overlay mobile-nav__toggler"></div>
        <div className="mobile-nav__content">
          <span className="mobile-nav__close mobile-nav__toggler"><i className="fa fa-times"></i></span>
          <div className="logo-box">
            <Link to="/" className="sf-logo" style={{ color: '#fff' }} onClick={closeMobileNav}>
              <img src="/smartfarm-mark.svg" alt="" width="30" height="30" />
              <span>Smart<b>Farm</b></span>
            </Link>
          </div>
          <div className="mobile-nav__container">
            <ul className="main-menu__list">
              {NAV.map(({ to, label }) => (
                <li key={to} className={location.pathname === to ? 'current' : ''}>
                  <Link to={to} onClick={closeMobileNav}>{label}</Link>
                </li>
              ))}
              <li><a href={SIGN_IN}>Sign in</a></li>
            </ul>
          </div>
          <div className="sf-mobile-cta">
            <a href={SIGN_UP} className="thm-btn">Start free <i><span>&#8594;</span></i></a>
          </div>
          {(CONTACT_EMAIL || CONTACT_PHONE) && (
            <ul className="mobile-nav__contact list-unstyled">
              {CONTACT_EMAIL && (
                <li>
                  <i className="fa fa-envelope"></i>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
              )}
              {CONTACT_PHONE && (
                <li>
                  <i className="fa fa-phone-alt"></i>
                  <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a>
                </li>
              )}
            </ul>
          )}
          {SOCIAL.length > 0 && (
            <div className="mobile-nav__top">
              <div className="mobile-nav__social">
                {SOCIAL.map((s) => <a key={s.href} href={s.href} className={s.icon} aria-label={s.label}></a>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
