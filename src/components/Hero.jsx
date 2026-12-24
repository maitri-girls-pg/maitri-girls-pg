import { asset, business, telLink, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-pill">
            <span className="dot" aria-hidden="true" />
            Girls-only PG in Krishna Nagar, Lucknow
          </span>
          <h1>
            A safe, homely stay for <span className="highlight">girls</span> in Lucknow
          </h1>
          <p className="hero-text">
            Maitri Girls PG is an owner-managed paying guest home for college students and
            working women. Clean AC rooms, home-cooked vegetarian meals and 24/7 security —
            close to Krishna Nagar Metro, CMS and nearby markets.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={telLink(business.phone1)}>
              <Icon name="phone" />
              Call {business.phone1.label}
            </a>
            <a
              className="btn btn-whatsapp"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              WhatsApp Us
            </a>
            <a className="btn btn-ghost" href="#rooms">
              View rooms &amp; rent
              <Icon name="arrow" />
            </a>
          </div>

          <ul className="hero-trust" aria-label="Quick highlights">
            <li>
              <Icon name="star" />
              {business.rating} Google rating ({business.reviewCount} reviews)
            </li>
            <li>
              <Icon name="check" />
              No security deposit
            </li>
            <li>
              <Icon name="check" />
              3 meals included
            </li>
          </ul>
        </div>

        <div className="hero-art">
          <div className="logo-card">
            <img
              src={asset('logo.webp')}
              alt="Maitri Girls PG logo – Maitri Girls Paying Guest"
              width="1462"
              height="1600"
            />
          </div>

          <div className="float-card float-rating">
            <span className="float-stars" aria-hidden="true">
              ★★★★★
            </span>
            <span className="float-text">
              <strong>{business.rating} / 5</strong>
              <span>{business.reviewCount} Google reviews</span>
            </span>
          </div>

          <div className="float-card float-beds">
            <span className="float-icon">
              <Icon name="bed" />
            </span>
            <span className="float-text">
              <strong>{business.beds} beds</strong>
              <span>{business.years} years of homely stays</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
