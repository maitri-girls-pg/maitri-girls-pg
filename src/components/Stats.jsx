import { stats } from '../config.js'

export default function Stats() {
  return (
    <section className="stats" aria-label="Maitri Girls PG at a glance">
      <div className="container">
        <dl className="stats-grid">
          {stats.map((item) => (
            <div className="stat" key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
