import { business, nearbyPlaces, telLink, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'

export default function Location() {
  return (
    <section id="contact" className="section section-cream">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Visit &amp; contact</span>
          <h2>Come and see your new home</h2>
          <p className="lead">
            Call or WhatsApp us any time for admission. You can visit any time too — no
            visiting hours needed.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-block">
              <span className="contact-icon">
                <Icon name="user" />
              </span>
              <div>
                <strong>{business.owner}</strong>
                <p>Owner &amp; manager, Maitri Girls PG</p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-icon">
                <Icon name="phone" />
              </span>
              <div>
                <strong>{business.phone1.label}</strong>
                <p>{business.phone1.note} — for admission and room visits</p>
                <div className="contact-actions">
                  <a className="btn btn-primary btn-sm" href={telLink(business.phone1)}>
                    <Icon name="phone" />
                    Call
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
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-icon">
                <Icon name="phone" />
              </span>
              <div>
                <strong>{business.phone2.label}</strong>
                <p>{business.phone2.note} only</p>
                <div className="contact-actions">
                  <a className="btn btn-ghost btn-sm" href={telLink(business.phone2)}>
                    <Icon name="phone" />
                    Call
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-icon">
                <Icon name="pin" />
              </span>
              <div>
                <strong>Address</strong>
                <p>
                  {business.addressLines.map((line) => (
                    <span className="address-line" key={line}>
                      {line}
                    </span>
                  ))}
                </p>
                <p className="plus-code">Plus code: {business.plusCode}</p>
                <div className="contact-actions">
                  <a
                    className="btn btn-ghost btn-sm"
                    href={business.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="pin" />
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-icon">
                <Icon name="clock" />
              </span>
              <div>
                <strong>Timings</strong>
                <p>
                  Gate opens {business.gateOpen} · Gate closes {business.gateClose} (hard
                  curfew)
                </p>
                <p>Phone calls and visits for admission: any time</p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-icon">
                <Icon name="pin" />
              </span>
              <div>
                <strong>Nearby</strong>
                <ul className="nearby-chips">
                  {nearbyPlaces.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="map-wrap">
            <iframe
              title="Maitri Girls PG location on Google Maps"
              src={business.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
