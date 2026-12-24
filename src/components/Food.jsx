import { mealTimings } from '../config.js'
import { Icon } from './Icons.jsx'

export default function Food() {
  return (
    <section id="food" className="section section-cream">
      <div className="container">
        <div className="food-grid">
          <div>
            <div className="section-head">
              <span className="eyebrow">Food at Maitri</span>
              <h2>Home-cooked, pure veg meals every day</h2>
            </div>
            <p className="food-text">
              Food is one of the things our girls praise the most. Every meal is pure
              vegetarian, fresh and cooked like home food — by the owner herself, with a
              helper, in the PG kitchen. Expect a normal North Indian vegetarian menu with
              variety through the week.
            </p>
            <p className="food-text">
              Breakfast, lunch and dinner are included in the rent for all room types. Non-veg
              food is not allowed inside the premises. If you feel like cooking something of
              your own, a separate kitchen is there for residents.
            </p>
            <div className="food-note">
              <strong>Pure veg premises</strong>
              <span>
                Non-veg food can be eaten outside the PG. A separate kitchen is available if
                you want to cook your own food.
              </span>
            </div>
          </div>

          <div className="meal-card">
            <div className="meal-card-head">
              <span className="facility-icon">
                <Icon name="utensils" />
              </span>
              <div>
                <h3>Meal timings</h3>
                <p>Served fresh every day</p>
              </div>
            </div>
            <ul className="meal-list">
              {mealTimings.map((item) => (
                <li key={item.meal}>
                  <span className="meal-name">
                    <span className="meal-dot" aria-hidden="true" />
                    {item.meal}
                  </span>
                  <span className="meal-time">{item.time}</span>
                </li>
              ))}
            </ul>
            <p className="meal-foot">
              Meals are included in the rent for double, triple and four sharing rooms.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
