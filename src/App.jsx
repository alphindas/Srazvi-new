import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Accordion, CustomCursor, EASE, Loader, Magnetic, Marquee, Modal, Reveal, ScrollProgress, TextReveal, Tilt, ToastProvider, useToast, ripple } from './components/fx'
import { PatternBg } from './components/art'
import { Button, Logo, PageIntro } from './components/ui'
import ShopHero from './components/ShopHero'
import ContactHero from './components/ContactHero'
import GiftHero from './components/GiftHero'
import { CONTACT, ROUTES, CATEGORIES, PRODUCTS, WHY, GIFTS, FAQS, GIFT_IMG } from './data'
import hero from './assets/hero.jpg'
import beet from './assets/beet.jpg'
import turmeric from './assets/turmeric.jpg'
import orange from './assets/orange.jpg'
import pouch from './assets/pouch.jpg'
import box from './assets/box.jpg'
import Hero from './components/Hero'

const read = () => window.location.hash.slice(1) || '/'
const go = (p) => { window.location.hash = p }
const mail = (s, b) => { window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}` }
const acc = (list) => list.map(([q, a]) => ({ q, a }))
const Sec = ({ title, dark, id, children }) => (
  <section className={`relative overflow-hidden ${dark ? 'bg-sraz-deep text-cream' : ''}`}>
    {dark && <PatternBg id={id} opacity={0.14} />}
    <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-20">
      {title && <TextReveal as="h2" inView text={title} className={`mb-10 font-display text-3xl md:text-5xl ${dark ? 'text-vi-soft' : 'text-sraz'}`} />}
      {children}
    </div>
  </section>
)
const Sparks = () => Array.from({ length: 16 }, (_, i) => <i key={i} className="spark" style={{ left: `${(i * 61) % 100}%`, top: `${(i * 37) % 100}%`, animationDelay: `${i * 0.4}s` }} />)

function Card({ p, s }) {
  const liked = s.wish.includes(p.name)
  return (
    <Tilt max={6} onClick={(e) => { if (!e.target.closest('button')) s.view(p) }} className="cursor-pointer gold group relative h-full rounded-3xl bg-white p-4">
      {p.tag && <span className="absolute left-6 top-6 z-10 rounded-full bg-vi px-3 py-1 text-xs">{p.tag === 'best' ? 'Bestseller' : 'New'}</span>}
      <button aria-label="Wishlist" aria-pressed={liked} onClick={() => s.like(p)} className={`absolute right-6 top-6 z-10 h-9 w-9 rounded-full bg-cream text-lg ${liked ? 'text-maroon' : 'text-ink/40'}`}>♥</button>
      <button onClick={() => s.view(p)} data-cursor="View" className="grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-2xl bg-sand">
        {p.img ? <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /> : <span className="text-sm">Photo coming soon</span>}
      </button>
      <h3 className="mt-4 font-display text-xl text-sraz">{p.name}</h3>
      <p className="mb-4 text-sm text-ink/60">{p.cat}. Price on request</p>
      <div className="flex gap-2"><Button onClick={() => s.add(p)}>Add to cart</Button><Button variant="ghost" onClick={() => s.view(p)}>Quick view</Button></div>
    </Tilt>
  )
}
const glide = (e) => {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget, r = el.getBoundingClientRect()
  const f = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width - 0.15) / 0.7))
  el.scrollLeft = f * (el.scrollWidth - el.clientWidth)
}
const Grid = ({ items, s, slide }) => (
  <div onPointerMove={slide ? glide : undefined} className={slide ? 'no-bar flex gap-6 overflow-x-auto py-2' : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'}>
    {items.map((p, i) => <Reveal key={p.name} delay={i * 0.08} className={slide ? 'w-[82%] flex-none sm:w-[340px]' : ''}><Card p={p} s={s} /></Reveal>)}
    {!items.length && <p>No snacks match. Try another word or category.</p>}
  </div>
)
const ICON = {
  leaf: 'M5 19C5 10 11 5 20 4c0 9-5 15-13 15M5 20c2-5 5-8 9-10',
  shield: 'M12 3l8 3v5c0 5-3.500 8-8 10-4.500-2-8-5-8-10V6zM8 12l3 3 5-6',
  grain: 'M12 21V4M12 9L8 5M12 9l4-4M12 14L8 10M12 14l4-4M12 19l-4-4M12 19l4-4',
  box: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',
}
function Why() {
  const [on, setOn] = useState(0)
  return (
    <Sec title="Why choose SRAZVI?"><div className="venn">{WHY.map(([t], i) => <button key={t} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-pressed={on === i} className={`ring ring${i}`}>
      <span className="lab"><svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICON[['leaf', 'shield', 'grain', 'box'][i]]} /></svg>{t}</span>
    </button>)}<b className="hub">SRAZVI</b></div>
      <p aria-live="polite" className="gold mx-auto mt-8 max-w-md rounded-xl bg-white p-5 text-center"><b className="block font-display text-xl text-sraz">{WHY[on][0]}</b>{WHY[on][1]}</p></Sec>
  )
}
const PICKS = [
  ['Guava Cubes', 'Tangy-sweet guava in a light, crunchy cube.'],
  ['Mango Cubes', 'The taste of mango season, in a crisp bite.'],
  ['Carrot Crisps', 'Mildly sweet and crunchy.'],
  ['Okra Crisps', 'Savoury bhindi with a crisp bite.'],
]
const Picks = () => (
  <Sec title="Family favourites"><p className="-mt-6 mb-10 text-ink/70">The packs that get finished first.</p>
    <ol className="steps">{PICKS.map(([t, d], i) => <motion.li key={t} initial={{ opacity: 0, scale: 0.6, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.3 }}>
      <span className="dot">{`0${i + 1}`}</span><div><h3 className="font-display text-xl text-sraz-deep">{t}</h3><p className="mt-2 text-sm text-ink/65">{d}</p></div></motion.li>)}</ol></Sec>
)
const ABOUT = [
  ['Our story', 'SRAZVI Snacks began with a simple wish: to make fruits and vegetables as exciting as any treat. So we turned them into crunchy bites and wrapped our fruit cubes like little candies. Children get the fun of unwrapping, and parents know there is real fruit inside.'],
  ['Mission', 'To make fruits and vegetables easy and enjoyable to snack on every day.'],
  ['Vision', 'To be a snack brand Indian families trust, in every tiffin box and gift basket.'],
  ['What makes us different', 'Fruit cubes individually wrapped like treats. Indian favourites such as jamun, sitaphal and amla. Snacks, kitchen powders and gifting in one place.'],
  ['Health and nutrition', 'Freeze-drying freezes the food and removes most of its water under vacuum. Because it uses little heat, it helps keep colour, flavour and many nutrients. Drying also concentrates natural sugars, so enjoy the fruit cubes in small portions. They add variety and do not replace fresh fruits and vegetables.'],
  ['Quality', 'Produce is selected, washed, cut, processed and sealed in moisture-proof packs.'],
]
const Story = () => {
  const [[, story], , , , [, health], [, quality]] = ABOUT
  return (<>
    <Sec title="Our story"><div className="max-w-3xl">
      <Reveal><p className="font-display text-xl leading-relaxed text-ink md:text-2xl">{story}</p></Reveal>
    </div></Sec>
    <Sec title="What makes us different"><div className="grid gap-8 text-center md:grid-cols-3">{[[pouch, 'Fruit cubes individually wrapped like treats'], [turmeric, 'Indian favourites such as jamun, sitaphal and amla'], [box, 'Snacks, kitchen powders and gifting in one place']].map(([img, t]) => <Reveal key={t}><img src={img} alt="" className="mx-auto h-40 w-40 rounded-full border-4 border-vi-soft object-cover" /><p className="mx-auto mt-4 max-w-[16rem] font-display text-lg text-sraz-deep">{t}</p></Reveal>)}</div></Sec>
    <Sec dark id="health" title="Health and nutrition"><p className="max-w-2xl text-lg leading-relaxed">{health}</p></Sec>
    <Sec title="Quality"><ol className="flex flex-wrap items-center gap-3">{['Selected', 'Washed', 'Cut', 'Processed', 'Sealed'].map((t) => <li key={t} className="rounded-full border-2 border-vi px-6 py-3 font-display text-lg text-sraz">{t}</li>)}</ol><p className="mt-6 text-ink/70">{quality}</p></Sec>
  </>)
}
const Survey = () => (
  <Sec title="Survey"><p className="mb-6 text-sm">Sample answers to show the layout. They are not from real customers.</p>
    <div className="grid gap-5 md:grid-cols-3">{['Many snacks I buy feel too oily after a few bites.', 'I want to know what goes into a snack before I give it to my family.', 'Finding a festive gift that is not just more sugar is hard.'].map((t) => <figure key={t} className="gold rounded-2xl bg-white p-6"><span className="font-display text-5xl text-vi">“</span><p className="italic">{t}</p><figcaption className="mt-5 text-sm text-sraz">Sample response</figcaption></figure>)}</div>
    <div className="mt-6"><Button onClick={() => mail('SRAZVI snack survey', 'What bothers you most about the snacks you buy?')}>Share your answer</Button></div>
  </Sec>
)
function CategoryCards({ pick }) {
  const [on, setOn] = useState(0)
  const name = CATEGORIES[on]
  return (
    <Sec title="Shop by category"><div className="showcase">
      <div className="stage">
        <img key={name} src={CATS[on][0]} alt={name} className="stage-item" />
      </div>
      <div>
        <div className="picks">{CATEGORIES.map((c, i) => <button key={c} onClick={() => setOn(i)} aria-pressed={on === i}><img src={CATS[i][0]} alt="" />{c}</button>)}</div>
        <p aria-live="polite" className="my-5 text-ink/75">{CATS[on][1]}</p>
        <Button onClick={() => pick(name)}>Shop {name}</Button>
      </div>
    </div></Sec>
  )
}
function Contact() {
  const toast = useToast()
  const copy = () => navigator.clipboard?.writeText(CONTACT.email).then(() => toast('Email copied'), () => toast(CONTACT.email))
  const pill = 'rounded-full border border-cream/40 px-4 py-2 text-sm hover:bg-cream/10'
  return (
    <Sec><div className="grid items-start gap-6 md:grid-cols-2">
      <div className="grid gap-4">
        <svg viewBox="0 0 400 220" role="img" aria-label="Phone with messages and an envelope" className="gold w-full rounded-2xl bg-sand">
          <ellipse cx="200" cy="112" rx="140" ry="90" fill="#b8d0b5" />
          <rect x="155" y="18" width="92" height="184" rx="16" fill="#1e4619" /><rect x="163" y="32" width="76" height="156" rx="6" fill="#f8faf7" />
          <g fill="#3b6d34"><rect x="171" y="46" width="42" height="18" rx="6" /><rect x="189" y="74" width="42" height="18" rx="6" fill="#709b6b" /><rect x="171" y="102" width="42" height="18" rx="6" /></g>
          <rect x="225" y="132" width="68" height="46" rx="6" fill="#709b6b" /><path d="M225 136l34 24 34-24" fill="none" stroke="#f8faf7" strokeWidth="3" />
          <circle cx="102" cy="80" r="32" fill="#3b6d34" /><path transform="translate(84 62) scale(1.5)" d="M6 3l3 1 2 5-3 2c1 2 3 4 5 5l2-3 5 2 1 3c0 2-2 3-4 3C9 21 3 14 3 6c0-2 1-3 3-3z" fill="#f8faf7" />
        </svg>
        <div className="rounded-2xl bg-[#1e4619] p-8 text-cream">
          <h2 className="font-display text-3xl">Talk to the people who make your snacks.</h2>
          <div className="my-6 border-y border-cream/20 py-4"><p className="text-xs text-cream/60">Email</p><p className="font-semibold">{CONTACT.email}</p>
            {CONTACT.whatsapp && <><p className="mt-3 text-xs text-cream/60">WhatsApp</p><p className="font-semibold">{CONTACT.whatsapp}</p></>}</div>
          <div className="flex flex-wrap gap-2">
            <a className={pill} target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&to=${CONTACT.email}`}>Open in Gmail</a>
            <a className={pill} href={`mailto:${CONTACT.email}`}>Open email app</a>
            <button className={pill} onClick={copy}>Copy email</button>
          </div>
        </div>
      </div>
      <div><h2 className="mb-4 font-display text-3xl text-sraz">Send us a message</h2><Form types={['Product enquiry', 'Bulk order enquiry', 'Distributorship enquiry', 'Corporate gifting enquiry']} /></div>
    </div></Sec>
  )
}
function Flash({ title, img, text, action, onAction }) {
  const [on, setOn] = useState(false)
  return (
    <div className={`fc aspect-[4/5] ${on ? 'on' : ''}`}>
      <div className="fc-in">
        <button inert={on} onClick={() => setOn(true)} aria-label={`${title}: show details`} className="fc-face gold grid place-content-center gap-3 bg-[#1e4619] p-5 text-center">
          <span className="font-display text-2xl text-vi-soft">{title}</span><span className="text-xs text-cream/70">Tap to turn</span>
        </button>
        <div inert={!on} onClick={() => setOn(false)} className="fc-face fc-back gold flex flex-col bg-white">
          <img src={img} alt="" className="min-h-0 w-full flex-1 object-cover" />
          <div className="p-4"><h3 className="font-display text-lg text-sraz">{title}</h3><p className="my-2 text-sm">{text}</p>
            <button onClick={(e) => { e.stopPropagation(); onAction() }} className="text-sm font-semibold text-sraz underline">{action}</button></div>
        </div>
      </div>
    </div>
  )
}
const CATS = [[pouch, 'Ladoos for festive boxes and everyday treats.'], [orange, 'Flavourful podis to go with your meals.'], [turmeric, 'Crunchy bites inspired by traditional recipes.'], [hero, 'Snacks made around millets.'], [beet, 'Sweet and crisp treats for any time.'], [box, 'Fruit and nut mixes, ready to share or gift.']]
const GIFT_INFO = [[box, 'Boxed assortments ready to hand over.'], [hero, 'Hampers for Diwali, Pongal and other festivals.'], [pouch, 'Gifts for teams and clients.'], [box, 'Favours to thank your wedding guests.'], [hero, 'A sweet and savoury birthday surprise.'], [pouch, 'Choose the snacks that go inside.'], [box, 'Add names, messages or your own theme.'], [hero, 'Larger quantities for events and offices.']]
const GiftBanner = () => (
  <Sec><div className="gold grid items-center gap-10 rounded-2xl bg-white p-6 md:grid-cols-2 md:p-10">
    <div><h2 className="font-display text-4xl leading-tight text-sraz-deep md:text-5xl">Gifts that taste like home</h2><p className="my-5 text-ink/70">Festive, wedding, birthday and corporate hampers, packed with care.</p>
      <Button variant="gold" onClick={() => go('/gifting')}>Explore gifting</Button></div>
    <div className="grid grid-cols-5 items-center gap-3">
      <img src={GIFT_IMG} alt="SRAZVI gift box" className="col-span-3 w-full rounded-xl" />
      <div className="col-span-2 grid gap-3"><img src={pouch} alt="Fruit and nut pouch" className="aspect-[4/3] w-full rounded-xl object-cover" /><img src={orange} alt="Karapodi" className="aspect-[4/3] w-full rounded-xl object-cover" /></div>
    </div>
  </div></Sec>
)
const HIGH = [['Traditional recipes', 'Flavours that feel like home.', turmeric], ['Chosen ingredients', 'Carefully selected and wholesome.', beet], ['Gift-ready packs', 'Made to present and share.', box], ['Bulk orders', 'For weddings, offices and events.', pouch]]
function Highlights() {
  const [on, setOn] = useState(0)
  return (
    <Sec title="Brand highlights"><div className="panels">{HIGH.map(([t, d, img], i) => <button key={t} aria-pressed={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
      <img src={img} alt="" /><span><b>{t}</b><small>{d}</small></span></button>)}</div></Sec>
  )
}
const Reviews = () => <Sec title="Customer reviews"><p className="mb-5">Tried our snacks? Tell us what you thought.</p><Button onClick={() => mail('My SRAZVI review', '')}>Write a review</Button></Sec>


function Form({ types, extra = '' }) {
  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    mail(d.type, `Name: ${d.name}\nReply to: ${d.reply}\n${extra}\n${d.message}`)
  }
  return (
    <form onSubmit={submit} className="gold grid max-w-xl gap-3 rounded-3xl bg-white p-6 text-ink">
      <input name="name" required placeholder="Your name" className="field" />
      <input name="reply" required placeholder="Email or phone" className="field" />
      <select name="type" className="field">{types.map((t) => <option key={t}>{t}</option>)}</select>
      <textarea name="message" required rows="4" placeholder="Occasion, quantity, date, card message or question" className="field" />
      <Button type="submit" glow>Open email to send</Button>
    </form>
  )
}

function Site() {
  const toast = useToast()
  const [path, setPath] = useState(read)
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [cart, setCart] = useState({})
  const [wish, setWish] = useState([])
  const [box, setBox] = useState([])
  const [item, setItem] = useState(null)
  const [panel, setPanel] = useState(null)
  const [menu, setMenu] = useState(false)
  const [y, setY] = useState(0)
  useEffect(() => {
    const h = () => { setPath(read()); setMenu(false); window.scrollTo(0, 0) }
    const sc = () => setY(window.scrollY)
    window.addEventListener('hashchange', h)
    window.addEventListener('scroll', sc, { passive: true })
    return () => { window.removeEventListener('hashchange', h); window.removeEventListener('scroll', sc) }
  }, [])
  const close = useCallback(() => { setItem(null); setPanel(null) }, [])
  const bump = (n, d) => setCart((c) => { const x = { ...c, [n]: (c[n] || 0) + d }; if (x[n] < 1) delete x[n]; return x })
  const s = {
    wish,
    view: setItem,
    add: (p) => { bump(p.name, 1); toast(`${p.name} added to cart`) },
    like: (p) => setWish((w) => (w.includes(p.name) ? w.filter((n) => n !== p.name) : [...w, p.name])),
  }
  const order = (c) => mail('SRAZVI order', Object.entries(c).map(([n, k]) => `${k} x ${n}`).join('\n') + '\n\nName:\nPhone:\nAddress:')
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const by = (t) => PRODUCTS.filter((p) => p.tag === t)
  const shown = PRODUCTS.filter((p) => (cat === 'All' || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()))
  const pick = (c) => { setCat(c); setQ(''); go('/shop') }

  const pages = {
    '/': <>
      <Hero go={go} />
      <CategoryCards pick={pick} />
      <Highlights />
      <Picks />
      <Sec title="New arrivals"><Grid slide items={by('new')} s={s} /></Sec>
      <GiftBanner />
    </>,
    '/shop': <>
      <ShopHero />
      <CategoryCards pick={(c) => { setCat(c); document.getElementById('list')?.scrollIntoView() }} />
      <div id="list" />
      <Sec>
        <input className="field mb-5 w-full max-w-md" list="names" placeholder="Search snacks" aria-label="Search snacks" value={q} onChange={(e) => setQ(e.target.value)} />
        <datalist id="names">{PRODUCTS.map((p) => <option key={p.name} value={p.name} />)}</datalist>
        <div className="mb-10 flex flex-wrap gap-2">{['All', ...CATEGORIES].map((c) => <Button key={c} variant={c === cat ? 'solid' : 'ghost'} onClick={() => setCat(c)}>{c}</Button>)}</div>
        <Grid items={shown} s={s} />
      </Sec>
    </>,
    '/about': <>
      <PageIntro patternId="about" title="About SRAZVI Snacks">Making fruits and vegetables as exciting as any treat.</PageIntro>
      <Story />
      <Why />
      <Survey />
      <Sec title="Health, sourcing and quality"><Accordion items={acc([['Health and nutrition', 'Nutritional details are listed per product.'], ['Ingredient sourcing', 'Ingredients are carefully selected for quality.'], ['Traditional preparation', 'Our recipes take inspiration from traditional methods.'], ['Quality and hygiene', 'Quality-focused preparation and packaging that protects freshness.'], ['Certifications and FSSAI licence', CONTACT.fssai || 'Licence details will be published here.']])} /></Sec>
      <Reviews />
    </>,
    '/gifting': <>
      <GiftHero />
      <Sec title="Gifting for every occasion"><div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{GIFTS.map((g, i) => <Flash key={g} title={g} img={GIFT_INFO[i][0]} text={GIFT_INFO[i][1]} action="Request a quote" onAction={() => document.getElementById('hamper')?.scrollIntoView()} />)}</div></Sec>
      <GiftBanner />
      <div id="hamper" /><Sec title="Build your hamper"><p className="mb-5">Tap snacks to add them, then send the quote form.</p><div className="mb-6 flex flex-wrap gap-2">{PRODUCTS.map((p) => <Button key={p.name} variant={box.includes(p.name) ? 'gold' : 'ghost'} onClick={() => setBox((b) => (b.includes(p.name) ? b.filter((n) => n !== p.name) : [...b, p.name]))}>{p.name}</Button>)}</div><Form types={GIFTS} extra={`Hamper: ${box.join(', ') || 'not chosen'}`} /></Sec>
    </>,
    '/contact': <>
      <ContactHero />
      <Sec title="Questions"><Accordion items={acc(FAQS)} /></Sec>
    </>,
  }
  const page = pages[path] ? path : '/'

  return (
    <>
      <Loader /><ScrollProgress /><CustomCursor />
      <header className={`sticky top-0 z-40 border-b border-vi/30 bg-cream/90 backdrop-blur ${y > 20 ? 'shadow-[0_10px_30px_-12px_rgba(112,155,107,0.55)]' : ''}`}>
        <div className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 transition-all ${y > 20 ? 'py-1.5' : 'py-3'}`}>
          <Logo />
          <nav className="hidden items-center gap-7 md:flex">{ROUTES.map(([p, l]) => (
            <div key={p} className="group">
              <a href={`#${p}`} className={`relative block py-2 text-sm ${page === p ? 'text-sraz' : 'text-ink/70'}`}>{l}{page === p && <motion.span layoutId="line" className="absolute inset-x-0 bottom-0 h-0.5 bg-vi" />}</a>
              {p === '/shop' && <div className="invisible absolute inset-x-0 top-full border-b border-vi/30 bg-cream opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"><div className="mx-auto grid max-w-3xl grid-cols-3 gap-4 p-6">{CATEGORIES.map((c) => <button key={c} onClick={() => pick(c)} className="text-left font-display text-lg text-sraz hover:text-vi">{c}</button>)}</div></div>}
            </div>
          ))}</nav>
          <div className="flex gap-3 text-sm text-sraz">
            <button onClick={() => setPanel('search')}>Search</button>
            <button onClick={() => setPanel('wish')}>♥ {wish.length}</button>
            <button onClick={() => setPanel('cart')}>Cart ({count})</button>
            <button className="md:hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
          </div>
        </div>
        <AnimatePresence>{menu && <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden px-6 md:hidden">{ROUTES.map(([p, l]) => <a key={p} href={`#${p}`} className="block py-3">{l}</a>)}</motion.nav>}</AnimatePresence>
      </header>
      <AnimatePresence mode="wait">
        <motion.main key={page} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: EASE }}>{pages[page]}</motion.main>
      </AnimatePresence>
      <footer className="bg-sraz-deep text-cream"><div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-3">
        <div><Logo light /><p className="mt-3 text-sm text-cream/70">Healthy and premium snacks.</p></div>
        <div className="grid content-start gap-2 text-sm">{ROUTES.map(([p, l]) => <a key={p} href={`#${p}`}>{l}</a>)}</div>
        <div className="grid content-start gap-2 text-sm">{CATEGORIES.map((c) => <button key={c} className="text-left" onClick={() => pick(c)}>{c}</button>)}</div>
      </div><p className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">© {new Date().getFullYear()} SRAZVI</p></footer>
      {y > 600 && <Magnetic className="fixed bottom-5 right-5 z-40"><button onPointerDown={ripple} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="glow-pulse relative overflow-hidden rounded-full bg-sraz px-5 py-3 text-sm text-cream">Back to top</button></Magnetic>}
      <Modal open={!!item} onClose={close} title={item?.name}>
        {item && <div className="p-2">
          {item.img && <img src={item.img} alt="" className="mb-4 w-full rounded-2xl transition hover:scale-105" />}
          <Accordion items={acc([['Price and weight', 'To be confirmed'], ['Ingredients', item.ingredients || 'To be confirmed'], ['Nutritional information', item.nutrition || 'To be confirmed'], ['Ratings', 'No ratings yet']])} />
          <div className="mt-4 flex gap-2"><Button onClick={() => { s.add(item); close() }}>Add to cart</Button><Button variant="gold" onClick={() => order({ [item.name]: 1 })}>Buy now</Button></div>
        </div>}
      </Modal>
      <AnimatePresence>{panel && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-50 bg-black/50">
          <motion.aside role="dialog" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} onClick={(e) => e.stopPropagation()} className="ml-auto h-full w-full max-w-sm overflow-auto bg-cream p-6">
            <button onClick={close} className="mb-5 underline">Close</button>
            {panel === 'search' && <>
              <input autoFocus className="field w-full" placeholder="Search snacks" value={q} onChange={(e) => { setQ(e.target.value); setCat('All') }} />
              {PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).map((p) => <button key={p.name} className="block py-2" onClick={() => { close(); setItem(p) }}>{p.name}</button>)}
            </>}
            {panel === 'wish' && (wish.length ? wish.map((n) => <p key={n} className="mb-3 flex justify-between">{n}<Button onClick={() => { bump(n, 1); toast(`${n} added to cart`) }}>Add to cart</Button></p>) : <p>Tap a heart to save a snack here.</p>)}
            {panel === 'cart' && (count ? <>
              {Object.entries(cart).map(([n, k]) => <p key={n} className="mb-3 flex items-center justify-between gap-3">{n}<span className="flex gap-3"><button aria-label="Less" onClick={() => bump(n, -1)}>−</button>{k}<button aria-label="More" onClick={() => bump(n, 1)}>+</button></span></p>)}
              <Button glow onClick={() => order(cart)}>Send order by email</Button>
            </> : <p>Your cart is empty. Add a snack from the shop.</p>)}
          </motion.aside>
        </motion.div>
      )}</AnimatePresence>
    </>
  )
}
export default function App() {
  return <ToastProvider><Site /></ToastProvider>
}
