import React from 'react'
import { Link } from 'react-router-dom'
import { SIGN_UP } from '../config'
import { SectionTitle, ThmBtn } from '../components/ui'
import ContactForm from '../components/ContactForm'
import { SOLUTIONS } from '../data/solutions'

const SLIDES = [
  {
    bg: '/assets/images/backgrounds/COVID-19-crisis-offers-opportunities-to-upgrade-Indian-agriculture.jpg',
    sub: 'Farm management software for East Africa',
    title: 'SmartFarm',
  },
  {
    bg: '/assets/images/backgrounds/page-header-bg.jpg',
    sub: 'herds, flocks, health and production records',
    title: 'Livestock',
  },
  {
    bg: '/assets/images/backgrounds/biotechnology-woman-engineer-examining-plants-disease.jpg',
    sub: 'climate targets, sensors and equipment',
    title: 'Greenhouses',
  },
]

const MODULES_LEFT = ['Livestock records', 'Crop cycles and harvests', 'Stores and stock', 'Tasks and alerts', 'Greenhouse climate']
const MODULES_RIGHT = ['Equipment control', 'AI camera monitoring', 'Sales and invoices', 'Purchases and expenses', 'Reports and trials']

export default function Home() {
  return (
    <>
      {/*Main Slider Start*/}
      <section className="main-slider clearfix">
        <div className="swiper-container thm-swiper__slider" data-swiper-options='{"slidesPerView": 1, "loop": true, "effect": "fade", "pagination": {"el": "#main-slider-pagination", "type": "bullets", "clickable": true}, "navigation": {"nextEl": "#main-slider__swiper-button-next", "prevEl": "#main-slider__swiper-button-prev"}, "autoplay": {"delay": 5000}}'>
          <div className="swiper-wrapper">
            {SLIDES.map((s) => (
              <div className="swiper-slide" key={s.title}>
                <div className="image-layer" style={{ backgroundImage: `url(${s.bg})` }}></div>
                <div className="container">
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="main-slider__content">
                        <p className="main-slider__sub-title">{s.sub}</p>
                        <h2 className="main-slider__title">{s.title}</h2>
                        <div className="main-slider__btn-box sf-slider-btns">
                          <a href={SIGN_UP} className="thm-btn main-slider__btn">Start Free <i><span>&#8594;</span></i></a>
                          <Link to="/features" className="thm-btn main-slider__btn sf-btn-light">See Features <i><span>&#8594;</span></i></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="swiper-pagination" id="main-slider-pagination"></div>
          <div className="main-slider__nav">
            <div className="swiper-button-prev" id="main-slider__swiper-button-next">
              <i>&#8592;</i>
            </div>
            <div className="swiper-button-next" id="main-slider__swiper-button-prev">
              <i>&#8592;</i>
            </div>
          </div>
        </div>
      </section>
      {/*Main Slider End*/}

      {/*About One Start*/}
      <section className="about-one">
        <div className="about-one-shape-1 float-bob-x">
          <img src="/assets/images/shapes/about-one-shape-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row">
            <div className="col-xl-6">
              <div className="about-one__left">
                <SectionTitle tagline="Discover SmartFarm" title="One place to run every farm you manage." />
                <p className="mb-4" style={{ textAlign: 'justify' }}>SmartFarm brings your animals, crops, greenhouses, stores and money into one system that the whole team can use from a phone or a computer. The herder records milk at the parlour, the store keeper issues feed, the agronomist watches the greenhouse climate and the owner sees it all add up, on one farm or across many.</p>
                <ul className="list-unstyled sf-checks">
                  <li><span className="fa fa-check"></span>Free for one farm and five people</li>
                  <li><span className="fa fa-check"></span>No card needed and no trial that runs out</li>
                  <li><span className="fa fa-check"></span>Export your records to CSV whenever you like</li>
                </ul>
                <div className="about-one__btn-and-ceo">
                  <div className="about-one__btn-box">
                    <ThmBtn to="/about" className="about-one__btn">About More</ThmBtn>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="about-one__right">
                <div className="about-one__img-box wow slideInRight" data-wow-delay="50ms" data-wow-duration="1500ms">
                  <div className="about-one__img-one">
                    <img src="/assets/images/resources/about-one-img-1.jpg" style={{ height: '500px' }} alt="" />
                  </div>
                  <div className="about-one__img-two">
                    <img src="/assets/images/resources/about-one-img-2.jpg" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*About One End*/}

      {/*Services One Start*/}
      <section className="services-one">
        <div className="services-one__bg" style={{ backgroundImage: 'url(/assets/images/shapes/services-one-shape-1.png)' }}></div>
        <div className="container">
          <SectionTitle tagline="Who It's For" title="Built for every kind of farm" align="center" />
          <div className="row">
            {SOLUTIONS.slice(0, 3).map((s, i) => (
              <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={`${(i + 1) * 100}ms`} key={s.slug}>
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
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <ThmBtn to="/solutions">All Solutions</ThmBtn>
          </div>
        </div>
      </section>
      {/*Services One End*/}

      {/*What We Do Start*/}
      <div className="container py-lg-5 py-md-3 sf-what">
        <div className="row align-items-center">
          <div className="col-xl-6">
            <div className="about-three__left">
              <div className="row">
                <div className="col-xl-6 col-lg-6 col-md-6">
                  <div className="about-one__img-box wow slideInRight" data-wow-delay="100ms" data-wow-duration="2500ms">
                    <div className="about-three__left-single">
                      <div className="about-three__left-img">
                        <img src="/assets/images/resources/f2.jpg" alt="" />
                      </div>
                      <div className="about-three__left-img about-three__left-img--2">
                        <img src="/assets/images/resources/f3.webp" alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xl-6 col-lg-6 col-md-6">
                  <div className="about-one__img-box wow slideInRight" data-wow-delay="100ms" data-wow-duration="2500ms">
                    <div className="about-three__left-single">
                      <div className="about-three__left-img">
                        <img src="/assets/images/resources/f4.jpg" alt="" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6">
            <div className="about-three__right">
              <SectionTitle tagline="What SmartFarm Does" title="Every part of the farm, connected" />
              <p className="mb-4" style={{ textAlign: 'justify' }}>Each part works on its own, and together they share the same numbers. Feed issued to a herd comes out of the store, milk sold to the collection centre goes on an invoice, and a sensor reading outside its range becomes an alert that can turn into a task.</p>
              <div className="row g-3 sf-modules">
                <ul className="col-sm-6 list-unstyled">
                  {MODULES_LEFT.map((m) => <li key={m}><span className="fa fa-check"></span>{m}</li>)}
                </ul>
                <ul className="col-sm-6 list-unstyled">
                  {MODULES_RIGHT.map((m) => <li key={m}><span className="fa fa-check"></span>{m}</li>)}
                </ul>
              </div>
              <ThmBtn to="/features" className="mt-4">Explore Features</ThmBtn>
            </div>
          </div>
        </div>
      </div>
      {/*What We Do End*/}

      {/*Brand One Start*/}
      <section className="brand-one">
        <div className="brand-one__inner">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="brand-one__carousel thm-owl__carousel owl-theme owl-carousel" data-owl-options='{"margin": 0,"smartSpeed": 700,"loop":true,"autoplay": 6000,"nav":false,"dots":false,"responsive":{"0":{"items":1},"600":{"items":2},"800":{"items":3},"1024":{"items": 4},"1200":{"items": 5}}}'>
                  <div className="brand-one__single"><img src="/assets/images/brand/field-covered-palm-trees-grass-sunlight-blue-sky.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/intro-1648040612.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/istockphoto-905079548-170667a.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/close-up-farm-with-goats.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/istockphoto-1065874500-612x612.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/shrimp-farming.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/Mango_crop.min.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/istockphoto-1214002954-612x612.jpg" alt="" /></div>
                  <div className="brand-one__single"><img src="/assets/images/brand/istockphoto-1163834254-612x612.jpg" alt="" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Brand One End*/}

      {/*Unbeatable One Start*/}
      <section className="unbeatable-one">
        <div className="unbeatable-one__bg jarallax" data-jarallax data-speed="0.2" data-imgposition="50% 0%" style={{ backgroundImage: 'url(/assets/images/backgrounds/b4.webp)' }}></div>
        <div className="row">
          <div className="col-xl-1 col-lg-6 col-md-6"></div>
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="200ms">
            <div className="project-one__single">
              <div className="project-one__inner">
                <center>
                  <h2 className="section-title__title" style={{ color: 'white' }}>For Owners</h2>
                  <p className="mb-4" style={{ textAlign: 'justify', color: 'white' }}>See what each farm produced, spent and sold without waiting for someone to add up the notebooks. Compare this month with last, this greenhouse with the next, and know which animals and fields are paying their way. Decide who can see and change what, and see every change on the record.</p>
                </center>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-6 col-md-6"></div>
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="300ms">
            <div className="project-one__single">
              <div className="project-one__inner">
                <center>
                  <h2 className="section-title__title" style={{ color: 'white' }}>For Farm Teams</h2>
                  <p className="mb-4" style={{ textAlign: 'justify', color: 'white' }}>Record the work where it happens, on a phone. Everyone sees today's tasks, who owns them and when they are due. Alerts reach the person who can act on them, and anything that needs doing becomes a task with a name on it, so nothing waits for the next meeting.</p>
                </center>
              </div>
            </div>
          </div>
          <div className="col-xl-1 col-lg-6 col-md-6"></div>
        </div>
      </section>
      {/*Unbeatable One End*/}

      {/*Healthy Food One Start*/}
      <section className="healthy-food-one">
        <div className="healthy-food-one__bg float-bob-x" style={{ backgroundImage: 'url(/assets/images/shapes/healthy-food-one-shape-1.png)' }}></div>
        <div className="container">
          <div className="row">
            <div className="col-xl-6">
              <div className="healthy-food-one__left">
                <div className="healthy-food-one__img">
                  <img src="/assets/images/backgrounds/d5.jpg" alt="" />
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="healthy-food-one__right">
                <SectionTitle tagline="How It Works" title="From the first record to the full picture" />
                <p className="healthy-food-one__text">Create your organisation, add your farm and invite your team. Start with what you already keep in a notebook, then connect sensors and equipment when you are ready. The gateway on site keeps working through internet outages and sends everything up when the connection comes back.</p>
                <ul className="list-unstyled healthy-food-one__list">
                  <li className="healthy-food-one__single">
                    <div className="healthy-food-one__content">
                      <div className="healthy-food-one__icon">
                        <span><img src="/assets/images/icon/agriculture (1).png" alt="" /></span>
                      </div>
                      <p className="healthy-food-one__title">Record</p>
                    </div>
                  </li>
                  <li className="healthy-food-one__single">
                    <div className="healthy-food-one__content">
                      <div className="healthy-food-one__icon">
                        <span><img src="/assets/images/icon/agriculture.png" alt="" /></span>
                      </div>
                      <p className="healthy-food-one__title">Monitor</p>
                    </div>
                  </li>
                  <li className="healthy-food-one__single">
                    <div className="healthy-food-one__content">
                      <div className="healthy-food-one__icon">
                        <span><img src="/assets/images/icon/agriculture (2).png" alt="" /></span>
                      </div>
                      <p className="healthy-food-one__title">Decide</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Healthy Food One End*/}

      {/*Call One Start*/}
      <section className="call-one">
        <div className="container">
          <div className="call-one__inner wow fadeInUp" data-wow-delay="100ms">
            <div className="call-one__left">
              <h3 className="call-one__content">Free For One Farm</h3>
              <div className="call-one__icon">
                <span className="fa fa-leaf sf-call-icon"></span>
              </div>
            </div>
            <div className="call-one__right">
              <div className="call-one__contact-info">
                <p>1 farm · 5 people · 5 devices · 250 MB</p>
                <a href={SIGN_UP}>Create your account &#8594;</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Call One End*/}

      {/*Project One Start*/}
      <section className="project-one">
        <div className="project-one__bg float-bob-y-2" style={{ backgroundImage: 'url(/assets/images/shapes/project-one-shape-1.png)' }}></div>
        <div className="container">
          <div className="unbeatable-one__inner text-center">
            <div className="unbeatable-one__content">
              <div className="unbeatable-one__shape-one wow slideInLeft" data-wow-delay="100ms" data-wow-duration="2500ms">
                <img src="/assets/images/shapes/unbeatable-shape-1.png" alt="" className="float-bob-y" />
              </div>
              <div className="unbeatable-one__shape-two wow slideInRight" data-wow-delay="100ms" data-wow-duration="2500ms">
                <img src="/assets/images/shapes/unbeatable-shape-2.png" alt="" className="float-bob-y" />
              </div>
              <p className="unbeatable-one__tagline">Farm Management Software</p>
              <h3 className="unbeatable-one__title">Built For The Way <br /> East African Farms Work</h3>
              <div className="sf-project-btns">
                <a href={SIGN_UP} className="thm-btn sf-btn-yellow">Start Free <i><span>&#8594;</span></i></a>
                <Link to="/pricing" className="thm-btn sf-btn-outline">See Pricing <i><span>&#8594;</span></i></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Project One End*/}

      {/*Contact One Start*/}
      <section className="contact-one">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-lg-5">
              <div className="contact-one__left">
                <SectionTitle tagline="Contact Now" title="Talk to us about your farm" />
                <p className="contact-one__text">Moving up a plan, connecting sensors and equipment, or working out whether SmartFarm fits the way you farm. Tell us what you keep and how many sites and people you have, and a person will reply.</p>
                <ul className="list-unstyled contact-one__contact-list">
                  <li>
                    <div className="icon"><span className="fa fa-user"></span></div>
                    <div className="content">
                      <p>Rather try it first?</p>
                      <h4><a href={SIGN_UP}>Start free for one farm</a></h4>
                    </div>
                  </li>
                  <li>
                    <div className="icon"><span className="fa fa-question"></span></div>
                    <div className="content">
                      <p>Plans and limits</p>
                      <h4><Link to="/pricing">See pricing</Link></h4>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-8 col-lg-7">
              <div className="contact-one__right">
                <div className="contact-one__bg float-bob-x" style={{ backgroundImage: 'url(/assets/images/shapes/contact-one-shape-1.png)' }}></div>
                <div className="row">
                  <div className="contact-one__form-box">
                    <ContactForm variant="one" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <br />
      {/*Contact One End*/}
    </>
  )
}
