import { roomInclusions, rooms, whatsappLink } from '../config.js'
import { Icon } from './Icons.jsx'

export default function Rooms() {
  return (
    <section id="rooms" className="section section-cream">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Rooms &amp; rent</span>
          <h2>Simple rooms, clear prices</h2>
          <p className="lead">
            Choose double, triple or four sharing. Every room has AC, and the rent includes
            your meals and Wi-Fi. No security deposit, no hidden charges.
          </p>
        </div>

        <div className="rooms-grid">
          {rooms.map((room) => (
            <article className={room.featured ? 'room-card featured' : 'room-card'} key={room.id}>
              {room.tag ? (
                <span className={room.featured ? 'room-tag dark' : 'room-tag'}>{room.tag}</span>
              ) : null}
              <div className="room-head">
                <h3 className="room-name">{room.name}</h3>
                <p className="room-people">{room.people}</p>
              </div>
              <p className="room-price">
                <strong>{room.price}</strong>
                <span>/ month</span>
              </p>
              <ul className="room-list">
                {room.perks.map((perk) => (
                  <li key={perk}>
                    <Icon name="check" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <a
                className={room.featured ? 'btn btn-primary btn-block' : 'btn btn-ghost btn-block'}
                href={whatsappLink(
                  `Hi Maitri Girls PG, I am interested in a ${room.name} room. Please share the details.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" />
                Ask about this room
              </a>
            </article>
          ))}
        </div>

        <div className="included-box">
          <div className="included-main">
            <h3>Included in every room</h3>
            <ul className="included-list">
              {roomInclusions.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="included-note">
            <strong>Good to know:</strong> Electricity is billed separately. Single sharing is
            not available. There is no security deposit. A resident must give 1 month notice
            before leaving.
          </p>
        </div>
      </div>
    </section>
  )
}
