import plate from '../assets/hero/contact.webp'
import phone from '../assets/hero/phone.webp'
import leaf from '../assets/hero/leaf1.webp'
import leaf2 from '../assets/hero/leaf3.webp'
import { CONTACT } from '../data'
import './hero.css'
import './contact.css'

const TYPES = ['Product enquiry', 'Bulk order enquiry', 'Distributorship enquiry', 'Corporate gifting enquiry']
const SOCIAL = [['Facebook', 'f', CONTACT.facebook], ['Instagram', '◎', CONTACT.instagram], ['YouTube', '▶', CONTACT.youtube], ['LinkedIn', 'in', CONTACT.linkedin]]
const send = (e) => {
  e.preventDefault()
  const d = Object.fromEntries(new FormData(e.target))
  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(d.type)}&body=${encodeURIComponent(`Name: ${d.name}\nReply to: ${d.reply}\n${d.message}`)}`
}

export default function ContactHero() {
  return (
    <section className="ct">
      <div className="ct-stage" aria-hidden="true"><div className="ct-canvas">
        <img className="ct-plate" src={plate} alt="" />
        <img className="ct-phone" src={phone} alt="" />
        <svg className="ct-ring" viewBox="0 0 50 70"><path d="M5 30L18 6M18 45L45 30M24 62L44 66" /></svg>
        {Array.from({ length: 12 }, (_, n) => (
          <span key={n} className="nh-fall" style={{ left: `${(n * 37 + 9) % 100}%`, width: `${1 + (n % 4) * 0.4}%`, animationDuration: `${12 + (n % 5) * 2.5}s`, animationDelay: `${-n * 1.9}s` }}>
            <img src={n % 2 ? leaf : leaf2} alt="" style={{ animationDuration: `${2.6 + (n % 4) * 0.5}s` }} />
          </span>
        ))}
        {Array.from({ length: 14 }, (_, n) => <i key={n} className="nh-mote" style={{ left: `${(n * 53) % 100}%`, top: `${(n * 29) % 90}%`, animationDelay: `${-n * 0.6}s` }} />)}
      </div></div>
      <div className="ct-copy">
        <p className="ct-badge">🎧 We’re Here to Help</p>
        <h1>Get in Touch<br /><em>with Us</em></h1>
        <p className="ct-text">Have a question, feedback or need assistance?<br />We’d love to hear from you.</p>
        <ul className="ct-info">
          <li><b>✆</b><span>{CONTACT.phone || 'Phone number'}<small>{CONTACT.phone ? 'Mon – Sat, 9 AM – 6 PM' : 'to be added'}</small></span></li>
          <li><b>✉</b><span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><small>We reply within 24 hrs</small></span></li>
          <li><b>⌖</b><span>{CONTACT.address || 'Address'}<small>{CONTACT.address ? '' : 'to be added'}</small></span></li>
        </ul>
        <div className="ct-social">{SOCIAL.map(([name, icon, url]) => <a key={name} aria-label={name} href={url || undefined} target="_blank" rel="noreferrer">{icon}</a>)}</div>
        <p className="ct-script">Let’s build a healthier, happier you together!</p>
      </div>
      <form className="ct-form" onSubmit={send}>
        <h2>🌿 Send us a message</h2>
        <input name="name" required placeholder="Your name" aria-label="Your name" />
        <input name="reply" required placeholder="Email or phone" aria-label="Email or phone" />
        <select name="type" aria-label="Enquiry type">{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        <textarea name="message" required rows="4" placeholder="Occasion, quantity, date, card message or question" aria-label="Message" />
        <button type="submit">➤ Open email to send</button>
      </form>
    </section>
  )
}
