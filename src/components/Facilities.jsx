import { facilities } from '../config.js'
import { Icon } from './Icons.jsx'

export default function Facilities() {
  return (
    <section id="facilities" className="section section-white">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Facilities</span>
          <h2>Everything a girl needs to feel at home</h2>
          <p className="lead">
            From AC rooms and home-cooked meals to 24/7 security and power backup — the
            essentials are already taken care of.
          </p>
        </div>

        <ul className="facility-grid">
          {facilities.map((item) => (
            <li className="facility" key={item.title}>
              <span className="facility-icon">
                <Icon name={item.icon} />
              </span>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
