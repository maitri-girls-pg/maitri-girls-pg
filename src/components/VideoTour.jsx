import { useState } from 'react'
import { asset, business, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'

export default function VideoTour() {
  const [playing, setPlaying] = useState(false)
  const videoId = business.youtubeVideoId
  const localVideo = business.videoFile ? asset(business.videoFile) : ''

  return (
    <section id="video" className="section section-dark">
      <div className="container video-inner">
        <div className="video-copy">
          <span className="eyebrow eyebrow-light">Video tour</span>
          <h2>See the PG before you visit</h2>
          <p>
            Take a look at the rooms, the kitchen and the dining space from your phone. Want to
            see more? Ask us for a live video tour on WhatsApp and we will show you around.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-light"
              href={whatsappLink(
                'Hi Maitri Girls PG, I want to see the PG on a live video call.',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              Ask for a live video tour
            </a>
          </div>
        </div>

        <div className={!videoId && localVideo ? 'video-frame portrait' : 'video-frame'}>
          {playing && videoId ? (
            <iframe
              className="video-iframe"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={`${business.name} video tour`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : playing && localVideo ? (
            <video
              className="video-el"
              src={localVideo}
              title={`${business.name} video tour`}
              controls
              autoPlay
              playsInline
            />
          ) : videoId || localVideo ? (
            <button
              type="button"
              className="video-poster"
              onClick={() => setPlaying(true)}
              aria-label="Play the Maitri Girls PG video tour"
            >
              <img src={asset('logo.webp')} alt="" className="video-poster-logo" />
              <span className="video-play">
                <Icon name="play" />
              </span>
              <span className="video-poster-text">
                Play video tour{business.videoLength ? ` · ${business.videoLength}` : ''}
              </span>
            </button>
          ) : (
            <div className="video-empty">
              <span className="video-play video-play-static" aria-hidden="true">
                <Icon name="play" />
              </span>
              <h3>Video tour coming soon</h3>
              <p>
                We are making a short YouTube video of the rooms, kitchen and meals. Until it
                is ready, ask us for a live video tour on WhatsApp.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
