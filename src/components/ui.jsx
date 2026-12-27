import { Fragment } from 'react'
import { Link } from 'react-router-dom'

const isExternal = (to) => /^(https?:|mailto:|tel:)/.test(to)

/** The template's round green button with the yellow arrow. */
export function ThmBtn({ to, children, className = '', arrow = true, ...rest }) {
  const cls = `thm-btn ${className}`
  const inner = (
    <>
      {children}
      {arrow && (
        <i>
          <span>&#8594;</span>
        </i>
      )}
    </>
  )
  if (isExternal(to))
    return (
      <a href={to} className={cls} {...rest}>
        {inner}
      </a>
    )
  return (
    <Link to={to} className={cls} {...rest}>
      {inner}
    </Link>
  )
}

/** Tagline, title and the little leaf icon under it. */
export function SectionTitle({ tagline, title, align = 'left', light = false, className = '' }) {
  return (
    <div className={`section-title text-${align} ${className}`}>
      {tagline && <span className="section-title__tagline">{tagline}</span>}
      <h2 className="section-title__title" style={light ? { color: '#fff' } : undefined}>
        {title}
      </h2>
      <div className="section-title__icon">
        <img src="/assets/images/icon/section-title-icon-1.png" alt="" />
      </div>
    </div>
  )
}

/** The photo banner at the top of inner pages, with breadcrumbs. */
export function PageHeader({ title, image, trail = [] }) {
  return (
    <section className="page-header">
      <div className="page-header-bg" style={{ backgroundImage: `url(${image})` }}></div>
      <div className="container">
        <div className="page-header__inner">
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <Link to="/">Home</Link>
            </li>
            {trail.map(([label, to]) => (
              <Fragment key={label}>
                <li>
                  <span>/</span>
                </li>
                <li>{to ? <Link to={to}>{label}</Link> : label}</li>
              </Fragment>
            ))}
          </ul>
          <h2>{title}</h2>
        </div>
      </div>
    </section>
  )
}
