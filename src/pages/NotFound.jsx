import React from 'react'
import { PageHeader, ThmBtn } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" image="/assets/images/backgrounds/d1.jpg" trail={[['404']]} />
      <section className="sf-notfound">
        <div className="container text-center">
          <p className="sf-notfound__code">404</p>
          <h2 className="section-title__title">Nothing is planted here</h2>
          <p>The page may have moved, or the link was mistyped.</p>
          <div className="sf-notfound__btns">
            <ThmBtn to="/">Back Home</ThmBtn>
            <ThmBtn to="/features">See Features</ThmBtn>
          </div>
        </div>
      </section>
    </>
  )
}
