import { rules } from '../config.js'
import { Icon } from './Icons.jsx'

export default function Rules() {
  return (
    <section id="rules" className="section section-cream">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">House rules</span>
          <h2>Clear rules that keep every girl safe</h2>
          <p className="lead">
            A few simple rules keep Maitri Girls PG peaceful, safe and homely for everyone.
            Please read them before you join.
          </p>
        </div>

        <ul className="rules-grid">
          {rules.map((rule) => (
            <li className="rule" key={rule.title}>
              <span className="rule-icon">
                <Icon name={rule.icon} />
              </span>
              <div>
                <strong>{rule.title}</strong>
                <p>{rule.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
