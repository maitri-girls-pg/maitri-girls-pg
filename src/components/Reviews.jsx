import { business, reviewHighlights, reviews } from '../config.js'
import { Icon } from './Icons.jsx'

const initials = (name) =>
  name
    .replace(/[^a-zA-Z ]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

export default function Reviews() {
  return (
    <section id="reviews" className="section section-white">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Reviews</span>
          <h2>Loved by our girls and their parents</h2>
          <p className="lead">
            Girls who stay with us call it safe, clean and homely. Here is what they wrote on
            Google.
          </p>
        </div>

        <div className="reviews-top">
          <div className="rating-badge">
            <span className="rating-score">{business.rating}</span>
            <span>
              <span className="rating-stars" aria-hidden="true">
                ★★★★★
              </span>
              <span className="rating-meta">
                {business.rating} out of 5 · {business.reviewCount} Google reviews
              </span>
            </span>
          </div>
          <a
            className="btn btn-ghost"
            href={business.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="star" />
            Read all reviews on Google
          </a>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <span className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <p className="review-text">“{review.text}”</p>
              <div className="review-person">
                <span className="review-avatar" aria-hidden="true">
                  {initials(review.name)}
                </span>
                <span>
                  <strong>{review.name}</strong>
                  <span>{review.meta}</span>
                </span>
              </div>
              <div className="owner-reply">
                <strong>Reply from the owner</strong>
                {review.reply}
              </div>
            </article>
          ))}
        </div>

        <ul className="review-quotes" aria-label="What reviewers mention most">
          {reviewHighlights.map((item) => (
            <li key={item}>
              <Icon name="star" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
