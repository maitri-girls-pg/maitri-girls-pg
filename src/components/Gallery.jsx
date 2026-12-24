import { useState } from 'react'
import { photos, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'
import PhotoLightbox from './PhotoLightbox.jsx'

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <section id="gallery" className="section section-white">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Photo tour</span>
          <h2>Inside Maitri Girls PG</h2>
          <p className="lead">
            Real photos of the rooms, shared kitchen, bathrooms and washbasin area. No
            filters, no stock pictures.
          </p>
        </div>

        {photos.length > 0 ? (
          <>
            <p className="gallery-tip">
              <Icon name="zoom" />
              Click or tap any photo to zoom in. Drag to move around the photo.
            </p>
            <div className="gallery-grid">
              {photos.map((photo, index) => (
                <button
                  type="button"
                  className="gallery-item"
                  key={photo.url}
                  onClick={() => setActive(index)}
                  aria-label={`Zoom photo: ${photo.caption}`}
                >
                  <span className="gallery-media">
                    <img src={photo.url} alt={photo.alt} loading="lazy" decoding="async" />
                    <span className="gallery-zoom" aria-hidden="true">
                      <Icon name="zoom" />
                      Zoom
                    </span>
                  </span>
                  <span className="gallery-caption">{photo.caption}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="gallery-empty">
            <span className="empty-icon">
              <Icon name="image" />
            </span>
            <h3>Photos are coming soon</h3>
            <p>
              We are adding real photos of our rooms, kitchen and washrooms here. Want to see the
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

      {active !== null && (
        <PhotoLightbox
          photos={photos}
          index={active}
          onClose={() => setActive(null)}
          onIndexChange={setActive}
        />
      )}
    </section>
  )
}
