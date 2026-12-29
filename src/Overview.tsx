import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Images, MapPin, Menu, X } from 'lucide-react'
import { CallButton, Dialog, Logo } from './common'
import { defaults } from './inventory'
import { asset, useI18n } from './i18n'
import { languages } from './localization'

const navigation = ['overview', 'apartments', 'amenities', 'location', 'purchase'] as const

function LanguageSwitcher() {
  const {lang, language, setLanguage} = useI18n()
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const active = languages.find(l => l.key === lang)!
  useEffect(() => {
    if (!open) return
    function outside(e: Event) {
      if (!container.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])
  function dismiss() {
    setOpen(false)
    trigger.current?.focus({preventScroll:true})
  }
  return <div className="language" ref={container} onKeyDown={e => {
    if (e.key === 'Escape' && open) dismiss()
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    setOpen(true)
    requestAnimationFrame(() => {
      const options = Array.from(container.current!.querySelectorAll<HTMLButtonElement>('.language-options button'))
      const current = options.findIndex(item => item === document.activeElement)
      const index = current < 0 ? languages.indexOf(active) : current + (e.key === 'ArrowDown' ? 1 : -1)
      options[(index + options.length) % options.length]?.focus()
    })
  }}>
    <button ref={trigger} className="language-trigger" type="button" aria-expanded={open}
      aria-label={language + ' · ' + active.code} aria-controls={open ? 'languages' : undefined}
      onClick={() => setOpen(!open)}>
      {active.code}<ChevronDown size={16}/>
    </button>
    {open && <div id="languages" className="language-options" role="group" aria-label={language}>
      <span>{language}</span>
      {languages.map(item => <button type="button" lang={item.key} key={item.key} aria-pressed={lang === item.key}
        onClick={() => {setLanguage(item.key); dismiss()}}>
        <b>{item.code}</b>{item.name}{lang === item.key && <Check size={17}/>}
      </button>)}
    </div>}
  </div>
}

export function Header({count, favorites, call}: {
  count: number, favorites: () => void, call: () => void
}) {
  const [active, setActive] = useState('overview')
  const [expanded, setExpanded] = useState(false)
  const {sections, favoritesLabel, menu} = useI18n()
  useEffect(() => {
    function track() {
      const nearEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const ids = [...navigation]
      const current = ids.reverse().find(id => document.getElementById(id)!.getBoundingClientRect().top <= 140)
      setActive(nearEnd ? 'purchase' : current ?? 'overview')
    }
    track()
    window.addEventListener('scroll', track, {passive: true})
    return () => window.removeEventListener('scroll', track)
  }, [])
  function dismiss() { setExpanded(false) }
  return <header className="header" onKeyDown={e => {if (e.key === 'Escape') dismiss()}}>
    {expanded && <div className="menu-backdrop" onClick={dismiss} />}
    <div className="wrap header-content" onClick={dismiss}>
      <Logo />
      <nav className={expanded ? 'expanded' : ''} id="sections">
        {navigation.map(id =>
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{sections[id]}</a>)}
      </nav>
      <div className="header-actions">
        <LanguageSwitcher/>
        <button className="icon-btn favorites" aria-label={favoritesLabel + ' (' + count + ')'} title={favoritesLabel} onClick={favorites}>
          <Heart size={21} />
          {count > 0 && <span>{count}</span>}
        </button>
        <CallButton onClick={call}/>
        <button className="icon-btn menu" aria-controls="sections" aria-expanded={expanded}
          aria-label={menu} onClick={e => {e.stopPropagation(); setExpanded(!expanded)}}>
          {expanded ? <X/> : <Menu/>}
        </button>
      </div>
    </div>
  </header>
}

export const photos = ['exterior','courtyard','interior','lobby'].map(name => ({
  image: asset('images/' + name + '.webp'),
}))

function useSlides(start: number) {
  const [index, setIndex] = useState(start)
  const touch = useRef(0)
  const step = (n: number) => setIndex(i => (i + n + photos.length) % photos.length)
  const gestures = {
    onTouchStart: (e: TouchEvent) => { touch.current = e.touches[0].clientX },
    onTouchEnd: (e: TouchEvent) => {
      const delta = touch.current - e.changedTouches[0].clientX
      if (Math.abs(delta) > 60) step(Math.sign(delta))
    },
  }
  return {index, setIndex, step, gestures}
}

function Arrows({step}: {step: (n: number) => void}) {
  const {previous,next} = useI18n()
  return <>
    <button className="icon-btn" aria-label={previous} onClick={() => step(-1)}><ArrowLeft size={21}/></button>
    <button className="icon-btn" aria-label={next} onClick={() => step(1)}><ArrowRight size={21}/></button>
  </>
}

export function Hero({about, openGallery}: {about: () => void, openGallery: (index: number) => void}) {
  const {index, step, gestures} = useSlides(0)
  const t = useI18n()
  return <section className="hero" id="overview" aria-label="Alma Hills" {...gestures}>
    {photos.map((photo,i) => <picture key={photo.image}>
      {i === 0 && <source media="(max-width:700px)" srcSet={asset('images/mobile.webp')}/>}
      <img aria-hidden={index !== i} fetchPriority={i === 0 ? 'high' : 'low'}
        className={'hero-photo photo-' + i + (index === i ? ' showing' : '')}
        src={photo.image} alt={t.photoAlts[i]} />
    </picture>)}
    <div className="wrap hero-content">
      <div className="hero-intro">
        <a href="#location" className="place"><MapPin size={19}/>{t.address}</a>
        <h1>Alma Hills</h1>
        <p>{t.teaser(t.number(defaults.price[0]))}</p>
        <button className="button project-button" onClick={about}>{t.details} <ArrowUpRight size={20}/></button>
      </div>
      <div className="hero-controls">
        <div className="slide-nav">
          <Arrows step={step}/>
          <div className="progress" aria-live="polite">
            <b>0{index + 1}</b><span><i style={{width: ((index+1) / photos.length * 100) + '%'}} /></span>0{photos.length}
          </div>
        </div>
        <button className="button gallery-button" onClick={() => openGallery(index)}><Images size={19}/>{t.gallery}</button>
      </div>
    </div>
  </section>
}

export function Gallery({start, close}: {start: number, close: () => void}) {
  const {index, setIndex, step, gestures} = useSlides(start)
  const {photoNames,photoAlts,pictures} = useI18n()
  return <Dialog label={pictures} kind="gallery" close={close} onKeyDown={e => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }}>
      <div className="gallery-image" {...gestures}>
        <img src={photos[index].image} alt={photoAlts[index]}/>
        <Arrows step={step}/>
      </div>
      <div className="gallery-caption">
        <strong aria-live="polite">{photoNames[index]}</strong>
        <div>{photos.map((photo,i) => <button key={photo.image} aria-label={photoNames[i]} aria-pressed={i === index}
          onClick={() => setIndex(i)}><img src={photo.image} alt=""/></button>)}</div>
      </div>
  </Dialog>
}

export function About({close, browse}: {close: () => void, browse: () => void}) {
  const t = useI18n()
  return <Dialog label={t.about} close={close} kind="about">
    <img className="about-cover" src={photos[1].image} alt={t.photoAlts[1]} />
    <div className="padded">
      <h2>Alma Hills</h2>
      <p>{t.introduction}</p>
      <dl className="facts">
        <div><dt>{t.handover}</dt><dd>{t.date}</dd></div>
        <div><dt>{t.sizes}</dt><dd>{t.number(defaults.area[0])}–{t.area(defaults.area[1])}</dd></div>
        <div><dt>{t.ceiling}</dt><dd>{t.height}</dd></div>
        <div><dt>{t.parking}</dt><dd>{t.garage}</dd></div>
      </dl>
      <button className="button primary wide" onClick={browse}>{t.browse} <ArrowRight size={18}/></button>
    </div>
  </Dialog>
}
