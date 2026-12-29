import { SHOP } from '../data/siteData.js'

// Black Friday offers — same four deals, titles and wording as the
// deals pop-up (DealsPopup.jsx), so the section and the pop-up match.
const DEALS = [
  { title: 'Phones On Sale', offer: 'ON SALE', text: 'Certified Pre-Owned smartphones, tested, unlocked & backed by a 90-day warranty', cta: 'Buy a Phone', href: '#/buy-a-phone' },
  { title: 'Battery Replacements', offer: '$20 OFF', text: 'Fast, same-day battery swaps for iPhone, Android, MacBook & more', cta: 'Book a Repair', href: '#booking' },
  { title: 'All Other Repairs', offer: '10% OFF', text: 'Screens, logic boards, charging ports, laptops, tablets & consoles', cta: 'Book a Repair', href: '#booking' },
  { title: 'Free Mobile Screen Protector', offer: 'FREE', text: 'Free with any screen repair or when buying a Certified Pre-Owned phone (while quantities last).', cta: 'Book a Repair', href: '#booking' },
]

export default function BlackFridayDeals() {
  return (
    <section id="deals" className="soft" style={{ paddingTop: 56, paddingBottom: 56 }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow center">Limited Time</p>
          <h2>Black Friday Deals</h2>
          <p>Our Black Friday offers, in store at MacXperts Toronto. Mention the deal when you come in or call us at {SHOP.phoneDisplay}.</p>
        </div>
        <div className="bf-grid">
          {DEALS.map((d) => (
            <div className="bf-card reveal" key={d.title}>
              <span className="bf-tag">Black Friday</span>
              <h3 className="bf-title">{d.title}</h3>
              <span className="bf-offer">{d.offer}</span>
              <p>{d.text}</p>
              {d.href
                ? <a className="btn btn-primary btn-sm" href={d.href}>{d.cta} →</a>
                : <a className="btn btn-sm bf-call" href={SHOP.phoneHref}>{d.cta}</a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
