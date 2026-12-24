import { business, telLink, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'

export default function FloatingBar() {
  return (
    <>
      <a
        className="wa-float"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Maitri Girls PG on WhatsApp"
      >
        <Icon name="whatsapp" />
      </a>

      <div className="mobile-bar" role="navigation" aria-label="Quick contact">
        <a className="btn btn-primary btn-sm" href={telLink(business.phone1)}>
          <Icon name="phone" />
          Call Now
        </a>
        <a
          className="btn btn-whatsapp btn-sm"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" />
          WhatsApp
        </a>
      </div>
    </>
  )
}
