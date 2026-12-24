import { photos, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'

export default function Gallery() {
  return (
    <section id="gallery" className="section section-white">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Photo tour</span>
          <h2>Inside Maitri Girls PG</h2>
          <p className="lead">
            Real photos of the rooms, kitchen, dining area and food. No filters, no stock
            pictures.
          </p>
        </div>

        {photos.length > 0 ? (
          <div className="gallery-grid">
            {photos.map((photo) => (
              <figure className="gallery-item" key={photo.url}>
                <img src={photo.url} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="gallery-empty">
            <span className="empty-icon">
              <Icon name="image" />
            </span>
            <h3>Photos are coming soon</h3>
            <p>
              We are adding real photos of our rooms, kitchen and food here. Want to see the
              rooms right now? WhatsApp us and we will send current photos and a live video
              tour.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-whatsapp"
                href={whatsappLink('Hi Maitri Girls PG, please send me photos of the rooms.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" />
                Get photos on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
