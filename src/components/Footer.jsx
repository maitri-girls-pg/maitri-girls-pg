import { asset, business, telLink, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'

const quickLinks = [
  { href: '#about', label: 'About us' },
  { href: '#rooms', label: 'Rooms & rent' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#food', label: 'Food' },
  { href: '#video', label: 'Video tour' },
  { href: '#gallery', label: 'Photo tour' },
  { href: '#rules', label: 'House rules' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQs' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={asset('logo.webp')} alt="" width="64" height="64" />
            <strong>
              {business.name} <span lang="hi">{business.nameHindi}</span>
            </strong>
            <p>
              A girls-only paying guest home in Krishna Nagar, Lucknow. Safe, clean and
              owner-managed, with home-cooked veg meals and no security deposit.
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={telLink(business.phone1)}>{business.phone1.label}</a> (Calls &amp;
                WhatsApp)
              </li>
              <li>
                <a href={telLink(business.phone2)}>{business.phone2.label}</a> (Calls)
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Message us on WhatsApp
                </a>
              </li>
              <li>Gate opens {business.gateOpen} · closes {business.gateClose}</li>
              <li>
                {business.addressLines[0]}, {business.addressLines[1]}, {business.addressLines[2]}
              </li>
            </ul>
            <a
              className="btn btn-whatsapp btn-sm footer-wa"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {business.name}. Owned &amp; managed by{' '}
            {business.owner}.
          </span>
          <span>
            {business.locality} · {business.rating}★ on Google ({business.reviewCount} reviews)
          </span>
        </div>
      </div>
    </footer>
  )
}
