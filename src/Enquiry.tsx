import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Mail, X } from 'lucide-react'
import { WhatsAppIcon } from './Brand'
import { contact, services, whatsapp, type Service } from './content'

function Consultation({ subject }: { subject?: Service }) {
  const [name, setName] = useState('')
  const [service, setService] = useState(subject?.title ?? '')
  const [note, setNote] = useState('')
  const greeting = name.trim() ? 'My name is ' + name.trim() + '. ' : ''
  const request = 'I’d like to book a consultation' + (service ? ' about ' + service : '') + '.'
  const message = encodeURIComponent(
    ['Hello PDW Accountants,', greeting + request, note.trim(), 'Please let me know when we can meet.']
      .filter(Boolean).join('\n\n'),
  )

  return (
    <>
      <p className="eyebrow">Get in touch</p>
      <h2 id="dialog-title">Book a consultation</h2>
      <p>Prepare a request and send it in WhatsApp or your email app. We’ll reply to arrange a time.</p>
      <div className="fields">
        <label>Your name
          <input autoComplete="name" maxLength={80} value={name} onChange={event => setName(event.target.value)} />
        </label>
        <label>Service
          <select value={service} onChange={event => setService(event.target.value)}>
            <option value="">General enquiry</option>
            {services.map(item => <option key={item.title}>{item.title}</option>)}
          </select>
        </label>
        <label>Message (optional)
          <textarea rows={3} maxLength={400} placeholder="What would you like to discuss?" value={note} onChange={event => setNote(event.target.value)} />
        </label>
      </div>
      <div className="buttons">
        <a className="button navy" href={whatsapp + '?text=' + message} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> WhatsApp
        </a>
        <a className="button outlined" href={'mailto:' + contact.email + '?subject=Consultation%20request&body=' + message}>
          <Mail size={19} /> Email
        </a>
      </div>
    </>
  )
}

export function Enquiry({ service, onClose }: { service?: Service; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [booking, setBooking] = useState(!service)

  // Close while the dialog is still connected so the browser restores focus.
  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  useEffect(() => {
    if (booking && service) dialog.current?.querySelector('input')?.focus()
  }, [booking, service])

  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="dialog-body">
        <button className="close" aria-label="Close" onClick={onClose}><X /></button>
        {booking || !service ? <Consultation subject={service} /> : (
          <>
            <service.icon className="service-icon" />
            <h2 id="dialog-title">{service.title}</h2>
            <p>{service.detail}</p>
            <ul>
              {service.includes.map(line => <li key={line}><Check size={18} /> {line}</li>)}
            </ul>
            <button className="button navy" onClick={() => setBooking(true)}>
              Book a consultation <ArrowUpRight size={20} />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
