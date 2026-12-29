import { useEffect, useState } from 'react'
import { SHOP } from '../data/siteData.js'

// Deals pop-up shown when someone opens the website: photo on the left,
// deals list on the right, Book / Call buttons at the bottom. It shows
// once a day per visitor (remembered in localStorage) so it doesn't nag
// on every visit — change SHOW_AGAIN_AFTER to 0 to show it every time.
// The deals match the Black Friday Deals section on the homepage.
const STORAGE_KEY = 'mx-deals-popup-seen'
const SHOW_AGAIN_AFTER = 24 * 60 * 60 * 1000 // once a day

const ROWS = [
  { title: 'Phones On Sale', offer: 'ON SALE', text: 'Certified Pre-Owned smartphones, tested, unlocked & backed by a 90-day warranty' },
  { title: 'Battery Replacements', offer: '$20 OFF', text: 'Fast, same-day battery swaps for iPhone, Android, MacBook & more' },
  { title: 'All Other Repairs', offer: '10% OFF', text: 'Screens, logic boards, charging ports, laptops, tablets & consoles' },
  { title: 'Free Mobile Screen Protector', offer: 'FREE', text: 'Free with any screen repair or when buying a Certified Pre-Owned phone (while quantities last).' },
]

export default function DealsPopup({ onBook }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let seen = 0
    try { seen = Number(localStorage.getItem(STORAGE_KEY)) || 0 } catch { seen = 0 }
    if (Date.now() - seen < SHOW_AGAIN_AFTER) return undefined
    const t = setTimeout(() => setOpen(true), 1000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  })

  function close() {
    setOpen(false)
    try { localStorage.setItem(STORAGE_KEY, String(Date.now())) } catch { /* private mode */ }
  }

  if (!open) return null

  return (
    <div className="popup-overlay" onClick={close}>
      <div className="popup-card" role="dialog" aria-modal="true" aria-label="Black Friday Tech and Repair Deals" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" type="button" aria-label="Close deals pop-up" onClick={close}>✕</button>
        <div className="popup-media">
          <img src="/images/hero.jpg" alt="Technician repairing smartphones at a clean workbench" />
          <div className="popup-media-text">
            <b>MacXperts Toronto</b>
            <span>1022 St Clair Ave W · Repair · Upgrade · Solve</span>
          </div>
        </div>
        <div className="popup-body">
          <div className="popup-head">
            <p>Limited-Time Black Friday Sale</p>
            <h2>Black Friday Tech &amp; Repair Deals</h2>
          </div>
          <div className="popup-rows">
            {ROWS.map((r) => (
              <div className="popup-row" key={r.title}>
                <div className="popup-row-top"><h3>{r.title}</h3><span>{r.offer}</span></div>
                <p>{r.text}</p>
              </div>
            ))}
            <p className="popup-foot">While quantities last. Valid in-store at 1022 St Clair Ave W, Toronto.</p>
            <div className="popup-actions">
              <button className="btn btn-primary" type="button" onClick={() => { close(); onBook && onBook() }}>Book Repair Now</button>
              <a className="btn btn-outline" href={SHOP.phoneHref} onClick={close}>Call {SHOP.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
