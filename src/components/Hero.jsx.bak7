import a from '../assets/hero/banana1.webp'
import b from '../assets/hero/straw.webp'
import c from '../assets/hero/banana2.webp'
import d from '../assets/hero/leaf1.webp'
import e from '../assets/hero/leaf2.webp'
import f from '../assets/hero/kiwi.webp'
import g from '../assets/hero/apple.webp'
import h from '../assets/hero/banana3.webp'
import i from '../assets/hero/leaf3.webp'
import plate from '../assets/hero/plate.webp'
import './hero.css'

const at = (x, y, w) => ({ left: `${x / 18.47}%`, top: `${(y - 75) / 7.77}%`, width: `${w / 18.47}%` })
// sprite, x, y, width (pixels in the reference design), bob seconds, parallax depth
const FLOATS = [[a, 1100, 112, 100, 5.5, 14], [b, 1025, 222, 93, 6.5, 22], [c, 1112, 308, 96, 4.8, 10], [d, 990, 362, 90, 4, 18], [e, 1500, 145, 50, 3.6, 26], [f, 1545, 235, 115, 6, 16], [g, 1636, 322, 120, 5.2, 24], [h, 1495, 355, 83, 4.4, 12], [i, 1708, 445, 104, 4.2, 20]]
// leaves over the blurred corner foliage: x, y, width, angle
const SPRIGS = [[-30, 85, 150, 70], [40, 70, 120, 110], [1735, 75, 150, 160], [1660, 60, 110, 125], [-25, 740, 170, 10], [110, 775, 130, -20]]
const FEATURES = [['100%', 'Natural', 'M5 19C5 10 11 5 20 4c0 9-5 15-13 15M5 20c2-5 5-8 9-10'], ['Healthy', 'Snack', 'M12 20C-4 10 6-1 12 7c6-8 16 3 0 13M4 12h5l2-3 2 6 2-3h5'], ['No Added', 'Preservatives', 'M10 3h4M11 3v6l-4 8h10l-4-8V3M4 4l16 16']]

const move = (ev) => {
  if (ev.pointerType !== 'mouse') return
  const r = ev.currentTarget.getBoundingClientRect()
  ev.currentTarget.style.setProperty('--mx', (ev.clientX - r.left) / r.width - 0.5)
  ev.currentTarget.style.setProperty('--my', (ev.clientY - r.top) / r.height - 0.5)
}

export default function Hero({ go }) {
  return (
    <section className="nh" onPointerMove={move}>
      <div className="nh-stage" aria-hidden="true"><div className="nh-canvas">
        <img className="nh-plate" src={plate} alt="" />
        <span className="nh-light" />
        {FLOATS.map(([src, x, y, w, t, z], n) => (
          <span key={n} className="nh-par" style={{ ...at(x, y, w), '--z': `${z}px` }}>
            <img className="nh-bob" src={src} alt="" style={{ animationDuration: `${t}s`, animationDelay: `${-n * 0.7}s` }} />
          </span>
        ))}
        {SPRIGS.map(([x, y, w, r], n) => <img key={n} className="nh-sprig" src={n % 2 ? d : i} alt="" style={{ ...at(x, y, w), '--r': `${r}deg`, animationDelay: `${-n * 0.9}s` }} />)}
        {Array.from({ length: 14 }, (_, n) => (
          <span key={n} className="nh-fall" style={{ left: `${(n * 37) % 100}%`, width: `${1 + (n % 4) * 0.45}%`, animationDuration: `${11 + (n % 5) * 2.5}s`, animationDelay: `${-n * 1.7}s`, filter: n % 3 ? 'none' : 'blur(2px)' }}>
            <img src={[d, e, i][n % 3]} alt="" style={{ animationDuration: `${2.6 + (n % 4) * 0.5}s` }} />
          </span>
        ))}
        {Array.from({ length: 18 }, (_, n) => <i key={n} className="nh-mote" style={{ left: `${(n * 53) % 100}%`, top: `${(n * 29) % 90}%`, animationDelay: `${-n * 0.6}s` }} />)}
      </div></div>
      <div className="nh-copy">
        <p className="nh-badge"><b>🌿</b> 100% Natural <span>•</span> No Added Sugar</p>
        <h1>Nature’s Goodness<br />in <em>Every Bite<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 20C80 6 190 2 297 11" pathLength="1" /></svg></em></h1>
        <p className="nh-text">Delicious and crispy fruit chips,<br />made from real fruits, for a healthier you.</p>
        <div className="nh-cta">
          <button onClick={() => go('/shop')}>Shop Now <span>→</span></button>
          <button onClick={() => go('/gifting')}>Explore Our Collection</button>
        </div>
        <ul>{FEATURES.map(([x, y, path]) => <li key={y}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg><span>{x}<br />{y}</span></li>)}</ul>
      </div>
    </section>
  )
}
