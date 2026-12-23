import plate from '../assets/hero/shop.webp'
import packet from '../assets/hero/packet.webp'
import c1 from '../assets/hero/banana1.webp'
import c2 from '../assets/hero/banana2.webp'
import leaf from '../assets/hero/leaf1.webp'
import leaf2 from '../assets/hero/leaf3.webp'
import './hero.css'
import './shop.css'

const ICONS = [['100%', 'Natural', 'M7 17C7 10 11 7 18 7c0 7-4 11-11 10M7 17l6-6'], ['Nutritious', 'Choices', 'M12 18C1 10 8 3 12 9c4-6 11 1 0 9'], ['Premium', 'Quality', 'M8 7h8l3 4-7 8-7-8zM5 11h14M9 11l3 8 3-8-3-4z'], ['A Healthier', 'You', 'M8 9v1M16 9v1M7 14c3 4 7 4 10 0']]

export default function ShopHero() {
  return (
    <section className="sh">
      <div className="sh-stage" aria-hidden="true"><div className="sh-canvas">
        <img className="sh-plate" src={plate} alt="" />
        <div className="sh-behind"><img className="sh-packet" src={packet} alt="" /></div>
        {Array.from({ length: 9 }, (_, n) => <img key={n} className="sh-chip" src={n % 2 ? c1 : c2} alt="" style={{ animationDelay: `${-n * 0.3}s`, marginLeft: `${((n * 7) % 5 - 2) * 0.45}%` }} />)}
        {Array.from({ length: 9 }, (_, n) => (
          <span key={n} className="nh-fall" style={{ left: `${(n * 37 + 9) % 100}%`, width: `${1.2 + (n % 4) * 0.4}%`, animationDuration: `${12 + (n % 5) * 2.5}s`, animationDelay: `${-n * 1.9}s` }}>
            <img src={n % 2 ? leaf : leaf2} alt="" style={{ animationDuration: `${2.6 + (n % 4) * 0.5}s` }} />
          </span>
        ))}
      </div></div>
      <div className="sh-copy">
        <h1>Style It. Taste It. Gift It.</h1>
        <ul>{ICONS.map(([x, y, d]) => <li key={y}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" /><path d={d} /></svg>{x}<br />{y}</li>)}</ul>
      </div>
    </section>
  )
}
