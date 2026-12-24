import { business } from '../config.js'
import { Icon } from './Icons.jsx'

const usps = [
  {
    icon: 'heart',
    title: 'Owner-managed',
    text: `Run by ${business.owner} with care, not by a distant manager.`,
  },
  {
    icon: 'utensils',
    title: 'Home-cooked food',
    text: 'Fresh vegetarian meals cooked by the owner in the PG kitchen.',
  },
  {
    icon: 'shield',
    title: 'Safe for girls',
    text: 'Girls-only home with 24/7 security, CCTV and strict visitor rules.',
  },
  {
    icon: 'pin',
    title: 'Near the metro',
    text: 'Krishna Nagar Metro, CMS and nearby markets are close by.',
  },
  {
    icon: 'check',
    title: 'No security deposit',
    text: 'No deposit and no lock-in. Simple monthly rent.',
  },
  {
    icon: 'lock',
    title: '24/7 security',
    text: 'Round-the-clock security with a single entry gate.',
  },
]

export default function About() {
  return (
    <section id="about" className="section section-white">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <div className="section-head">
              <span className="eyebrow">About Maitri Girls PG</span>
              <h2>A home away from home for girls in Lucknow</h2>
            </div>
            <p>
              Maitri Girls PG is a girls-only paying guest home in LDA Colony, Sector D,
              near Krishna Nagar Metro Station. We have {business.beds} beds across double, triple and
              four sharing rooms, and we have been running for {business.years} years.
            </p>
            <p>
              Our residents are college students and working women. They stay with us because
              the house feels like a family home: the owner lives on site, cooks the meals with
              a helper, and looks after every need. The surroundings are friendly, healthy and
              safe for girls, and the metro, school and markets are close by.
            </p>
            <p>
              There is no security deposit and no lock-in. Pay one month’s rent, bring your
              documents, and move in. If you plan to leave, just tell us one month before.
            </p>

            <div className="owner-card">
              <span className="owner-avatar" aria-hidden="true">
                PS
              </span>
              <span>
                <strong>{business.owner}</strong>
                <span>Owner &amp; manager · Maitri Girls PG</span>
              </span>
            </div>
          </div>

          <ul className="feature-list" aria-label="Why girls choose Maitri Girls PG">
            {usps.map((item) => (
              <li key={item.title}>
                <span className="feature-icon">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
