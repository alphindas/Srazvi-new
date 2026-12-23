import plate from '../assets/hero/gift.webp'
import leaf from '../assets/hero/leaf1.webp'
import leaf2 from '../assets/hero/leaf3.webp'
import './hero.css'
import './gift.css'

const SPRIGS = [[-2, 4, 8, 60], [3, 2, 6, 120], [93, 0, 8, 160], [-1, 82, 9, 10], [94, 55, 7, 200]]
const ICONS = [['100%', 'Natural', 'M5 19C5 10 11 5 20 4c0 9-5 15-13 15M5 20c2-5 5-8 9-10'], ['Healthy', 'Snack', 'M12 20C-4 10 6-1 12 7c6-8 16 3 0 13M4 12h5l2-3 2 6 2-3h5'], ['Perfect', 'for Every Occasion', 'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C7 7 6 3 9 3s3 4 3 4 0-4 3-4 2 4-3 4']]

export default function GiftHero() {
  return (
    <section className="nh gift">
      <div className="nh-stage" aria-hidden="true"><div className="nh-canvas">
        <img className="nh-plate" src={plate} alt="" />
        <span className="nh-light" />
        <span className="gift-sheen" />
        {SPRIGS.map(([x, y, w, r], n) => <img key={n} className="nh-sprig" src={n % 2 ? leaf : leaf2} alt="" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, '--r': `${r}deg`, animationDelay: `${-n}s` }} />)}
        {Array.from({ length: 12 }, (_, n) => (
          <span key={n} className="nh-fall" style={{ left: `${(n * 37 + 9) % 100}%`, width: `${1 + (n % 4) * 0.4}%`, animationDuration: `${12 + (n % 5) * 2.5}s`, animationDelay: `${-n * 1.9}s` }}>
            <img src={n % 2 ? leaf : leaf2} alt="" style={{ animationDuration: `${2.6 + (n % 4) * 0.5}s` }} />
          </span>
        ))}
        {Array.from({ length: 16 }, (_, n) => <i key={n} className="nh-mote" style={{ left: `${(n * 53) % 100}%`, top: `${(n * 29) % 90}%`, animationDelay: `${-n * 0.6}s` }} />)}
      </div></div>
      <div className="nh-copy">
        <p className="nh-badge">🎁 Thoughtful. Healthy. Delicious.</p>
        <h1>Premium Fruit Chips<br /><em>Gifting<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 20C80 6 190 2 297 11" pathLength="1" /></svg></em></h1>
        <p className="nh-text">Share the goodness of nature with our<br />premium fruit chips gift hampers —<br />perfect for every occasion.</p>
        <div className="nh-cta"><button onClick={() => document.getElementById('hamper')?.scrollIntoView()}>Explore Gift Hampers <span>→</span></button></div>
        <ul>{ICONS.map(([x, y, d]) => <li key={y}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg><span>{x}<br />{y}</span></li>)}</ul>
      </div>
    </section>
  )
}
