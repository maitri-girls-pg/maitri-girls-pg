import { faqs } from '../config.js'

export default function Faq() {
  return (
    <section id="faq" className="section section-white">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">FAQs</span>
          <h2>Questions parents ask us</h2>
        </div>

        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq" key={item.q}>
              <summary>{item.q}</summary>
              <div className="faq-body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
