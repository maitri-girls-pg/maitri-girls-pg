import { useEffect, useState } from 'react'
import { asset, business, telLink } from '../config.js'
import { Icon } from './Icons.jsx'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#rooms', label: 'Rooms & Rent' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#food', label: 'Food' },
  { href: '#video', label: 'Video Tour' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#rules', label: 'Rules' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQs' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={close} aria-label="Maitri Girls PG – home">
          <img src={asset('logo.webp')} alt="" className="brand-logo" width="50" height="50" />
          <span className="brand-text">
            <strong>{business.name}</strong>
            <small>{business.locality}</small>
          </span>
        </a>

        <nav id="main-menu" className={open ? 'nav nav-open' : 'nav'} aria-label="Main menu">
          {navLinks.map((link) => (
            <a key={link.href} className="nav-link" href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary btn-sm nav-call" href={telLink(business.phone1)}>
            <Icon name="phone" />
            Call Now
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
