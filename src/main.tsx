import { StrictMode, useEffect, useRef, useState, type MouseEventHandler } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ArrowUp, ArrowUpRight, Mail, MapPin, Menu, Phone, Plus, X } from 'lucide-react'
import { Brand, WhatsAppIcon } from './Brand'
import { contact, faqs, phoneNumber, services, whatsapp, type Service } from './content'
import { Enquiry } from './Enquiry'
import './styles.css'

const links = {
  home: 'Home',
  services: 'Services',
  about: 'About us',
  faqs: 'FAQs',
  contact: 'Contact',
}

function Header() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = Object.keys(links).map(id => document.getElementById(id)!)
    function update() {
      const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      // On tall screens several anchor links can share the same final scroll position.
      if (last) {
        const anchor = sections.find(section => '#' + section.id === window.location.hash)
        const visible = anchor && anchor.getBoundingClientRect().top >= -2
        setActive(visible ? anchor.id : 'contact')
        return
      }
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * .32)
      setActive(current.at(-1)?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menu.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap masthead" onClick={event => {
        if ((event.target as Element).closest('a')) setOpen(false)
      }}>
        <Brand />
        <button className="toggle" ref={menu} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'visible' : ''} aria-label="Main" id="navigation">
          {Object.entries(links).map(([id, label]) =>
            <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined}>{label}</a>
          )}
        </nav>
        <a href="#contact" className="button navy">Get in touch <ArrowUpRight size={19} /></a>
      </div>
    </header>
  )
}

function BookButton({ onClick }: { onClick: MouseEventHandler<HTMLButtonElement> }) {
  return (
    <button className="button gold" onClick={onClick}>
      Book a consultation <ArrowUpRight size={20} />
    </button>
  )
}

function App() {
  const [dialog, setDialog] = useState<Service | 'booking' | null>(null)
  function openDialog(trigger: HTMLButtonElement, request: Service | 'booking') {
    // Some browsers don't focus buttons on a pointer click.
    trigger.focus({ preventScroll: true })
    setDialog(request)
  }
  const book: MouseEventHandler<HTMLButtonElement> = event => openDialog(event.currentTarget, 'booking')

  return (
    <>
      <a href="#home" className="skip">Skip to content</a>
      <Header />
      <main>
        <section className="hero" id="home" aria-labelledby="title" tabIndex={-1}>
          <img src={import.meta.env.BASE_URL + 'assets/accountant.jpg'} alt="" fetchPriority="high" />
          <div className="wrap">
            <p className="eyebrow">Registered Accountant &amp; Tax Practitioner</p>
            <h1 id="title">Accounting you<br />can <em>count on.</em></h1>
            <p className="intro">Personalised accounting, tax and payroll services for individuals and businesses in Three Rivers and beyond.</p>
            <div className="buttons">
              <BookButton onClick={book} />
              <a className="button outlined" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="services wrap" id="services" aria-labelledby="services-title">
          <p className="eyebrow">What we do</p>
          <h2 id="services-title">Our services</h2>
          <div className="service-list">
            {services.map(service => (
              <article key={service.title}>
                <service.icon className="service-icon" />
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <button className="text-link" onClick={event => openDialog(event.currentTarget, service)}
                  aria-label={'Learn more about ' + service.title} aria-haspopup="dialog">
                  Learn more <ArrowRight size={17} />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title">
          <div className="wrap about">
            <img loading="lazy" src={import.meta.env.BASE_URL + 'assets/desk.jpg'} alt="" width="1448" height="1086" />
            <div>
              <p className="eyebrow">About PDW Accountants</p>
              <h2 id="about-title">Personal support from Three Rivers</h2>
              <p>At PDW Accountants, we work with individuals and business owners who want to understand their numbers. We explain what’s due, what your accounts show and what to plan for next.</p>
              <p>Bring us a single tax question or ask us to look after your books each month. We’ll start with a conversation about what you need.</p>
              <button className="text-link" onClick={book}>Book a consultation <ArrowUpRight size={19} /></button>
            </div>
          </div>
        </section>

        <section className="wrap split faq" id="faqs" aria-labelledby="faq-title">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
          <div>
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question} <Plus size={21} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Contact us</p>
              <h2 id="contact-title">Get in touch</h2>
              <BookButton onClick={book} />
            </div>
            <address>
              <div><Phone />
                <a href={'tel:' + phoneNumber(contact.mobile)}>{contact.mobile}</a>
                <a href={'tel:' + phoneNumber(contact.office)}>{contact.office}</a>
              </div>
              <div><WhatsAppIcon /><a href={whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={17} /></a></div>
              <div><Mail /><a href={'mailto:' + contact.email}>{contact.email}</a></div>
              <div><MapPin /><a href={'https://maps.google.com/?q=' + encodeURIComponent(contact.address + ', South Africa')} target="_blank" rel="noopener noreferrer">
                {contact.address} <ArrowUpRight size={17} />
              </a></div>
            </address>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          <span>© {new Date().getFullYear()} PDW Accountants</span>
          <a href="#home" className="text-link">Back to top <ArrowUp size={17} /></a>
        </div>
      </footer>
      {dialog && <Enquiry service={dialog === 'booking' ? undefined : dialog} onClose={() => setDialog(null)} />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
