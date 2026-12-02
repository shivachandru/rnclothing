import { useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Brand } from './Brand'

export function Footer() {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true) }
  return <>
    <section className="contact-section" id="contact">
      <div className="contact-shell">
        <div className="contact-heading"><p className="eyebrow">05 — COME SAY HELLO</p><h2>Good style<br /><em>starts here.</em></h2><p>Questions about a piece? We're just a call<br />or message away.</p></div>
        <div className="contact-details">
          <span className="contact-label">VISIT THE CLUB</span>
          <p>RN Clothing Club<br />No. 64, Kamarajar High Road,<br />Mettukuppam, Nerkundram,<br />Chennai – 600107, Tamil Nadu</p>
          <a className="contact-map" href="https://maps.google.com/?q=No.+64,+Kamarajar+High+Road,+Mettukuppam,+Nerkundram,+Chennai+600107" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15}/></a>
          <span className="contact-label contact-label--phone">GIVE US A CALL</span>
          <a className="contact-phone" href="tel:+917092002255">+91 70920 02255</a>
          <a className="contact-phone" href="tel:+917092003355">+91 70920 03355</a>
          <a className="whatsapp-button" href="https://wa.me/917092002255?text=Hi%20RN%20Clothing%20Club%2C%20I%27d%20love%20to%20know%20more." target="_blank" rel="noreferrer">WhatsApp the club <ArrowUpRight size={15}/></a>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>Your name<input required name="name" placeholder="How should we call you?" /></label>
          <label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label>
          <label>A little note<textarea required name="message" rows={2} placeholder="Tell us what you're looking for…" /></label>
          <button className="button button--dark" type="submit">{sent ? <>Message noted <Check size={16}/></> : <>Send a note <ArrowRight size={16}/></>}</button>
          {sent && <span className="form-note" role="status">Thanks for reaching out. Call or WhatsApp for a quick reply.</span>}
        </form>
      </div>
    </section>
    <footer className="site-footer">
      <div className="footer-main"><div className="footer-lockup"><Brand/><p>Wear what feels like you.<br />The rest can wait.</p><a className="instagram-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".8"/></svg></a></div>
        <div className="footer-nav"><span>TAKE A LOOK</span><a href="#home">Home</a><a href="#story">Our point of view</a><a href="#collections">Collections</a><a href="#products">The RN edit</a></div>
        <div className="footer-nav"><span>THE LINEUP</span><a href="#collections">Shirts</a><a href="#collections">Denim</a><a href="#collections">T-shirts</a><a href="#collections">Track pants</a><a href="#collections">Shorts</a></div>
        <div className="footer-manifesto">BE YOUR<br /><em>OWN ORIGINAL.</em><span>RNCC / CHENNAI, INDIA</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} RN CLOTHING CLUB</span><a href="#home">BACK TO TOP ↑</a><span>MADE FOR EVERY DAY</span></div>
    </footer>
  </>
}
