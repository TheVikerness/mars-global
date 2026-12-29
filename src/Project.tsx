import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Expand, MapPin, Minus, Plus } from 'lucide-react'
import { Dialog, CallButton, Logo } from './common'
import type { Apartment } from './inventory'
import { photos } from './Overview'
import { asset, useI18n } from './i18n'
import { projectCopy } from './projectCopy'

export function Project({openGallery, call}: {openGallery: (index: number) => void, call: () => void}) {
  const { lang, photoNames, photoAlts } = useI18n()
  const t = projectCopy[lang]
  const [selected, setSelected] = useState(1)
  const [expanded, setExpanded] = useState(true)
  const [option, setOption] = useState(0)
  return <>
    <section className="project-section" id="amenities">
      <div className="wrap split">
        <div>
          <h2>{t.life}</h2>
          {photos.slice(1).map((p,i) => <div className="topic" key={p.image}>
            <button onClick={() => {
              setExpanded(selected !== i+1 || !expanded)
              setSelected(i+1)
            }} aria-expanded={expanded && selected === i+1}>
              {photoNames[i+1]}{expanded && selected === i+1 ? <Minus/> : <Plus/>}
            </button>
            {expanded && selected === i+1 && <p>{t.amenities[i]}</p>}
          </div>)}
        </div>
        <button className="feature-photo" aria-label={t.viewPhoto + ' · ' + photoNames[selected]} onClick={() => openGallery(selected)}>
          <img src={photos[selected].image} alt={photoAlts[selected]}/>
          <span><Expand size={20}/></span>
        </button>
      </div>
    </section>
    <section className="wrap split place-section" id="location">
      <div>
        <h2>{t.location}</h2>
        <h3><MapPin size={21}/>{t.district}</h3>
        <p>{t.directions}</p>
        <a className="link" href="https://www.google.com/maps/search/?api=1&query=Bostandyk+District+Almaty+Kazakhstan" target="_blank" rel="noreferrer">
          {t.explore} <ArrowUpRight size={18}/>
        </a>
      </div>
      <figure>
        <svg role="img" aria-label={t.map.alt} viewBox="0 0 740 428" width="100%" style={{borderRadius: 20}}>
          <image href={asset('district.svg')} width="740" height="428"/>
          <g fill="#5d687a" fontSize="15" textAnchor="middle">
            <text x="579" y="261" transform="rotate(3 579 261)">{t.map.avenue}</text>
            <text x="108" y="180" transform="rotate(82 108 180)">{t.map.street}</text>
            <g fill="#386c44" fontWeight="600">
              <text x="83" y="365">{t.map.park[0]}</text>
              <text x="83" y="385">{t.map.park[1]}</text>
              <text x="625" y="52">{t.map.garden}</text>
            </g>
          </g>
        </svg>
        <figcaption>{t.map.caption}</figcaption>
      </figure>
    </section>
    <section className="project-section" id="purchase">
      <div className="wrap split">
        <div>
          <h2>{t.howToBuy}</h2>
          <p>{t.viewing}</p>
          <CallButton onClick={call}/>
        </div>
        <div>
          {t.purchase.map(([name, text],i) => <div className="topic" key={name}>
            <button onClick={() => setOption(option === i ? -1 : i)} aria-expanded={option === i}>
              {name}{option === i ? <Minus/> : <Plus/>}
            </button>
            {option === i && <p>{text}</p>}
          </div>)}
        </div>
      </div>
    </section>
    <footer className="wrap">
      <Logo/>
      <small>{t.disclaimer}</small>
      <a href="#overview" className="icon-btn" aria-label={t.backToTop}><ArrowUp size={20}/></a>
    </footer>
  </>
}

export function Callback({unit, close}: {unit?: Apartment, close: () => void}) {
  const { lang, area, callLabel } = useI18n()
  const t = projectCopy[lang].callback
  const [done, setDone] = useState(false)
  const [error,setError] = useState<'nameError' | 'phoneError' | null>(null)
  return <Dialog label={callLabel} close={close} kind="callback">
    {done ? <div className="padded success">
      <Check size={40}/><h2>{t.complete}</h2>
      <p>{t.summary}</p>
      <button className="button primary wide" onClick={close}>{t.done}</button>
    </div> : <form className="padded" noValidate onSubmit={e => {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      const phone = String(data.get('phone'))
      if (!String(data.get('name')).trim()) setError('nameError')
      else if (!/^\+?[0-9 ().-]+$/.test(phone.trim()) || !/^\d{7,15}$/.test(phone.replace(/\D/g,'')))
        setError('phoneError')
      else setDone(true)
    }}>
      <h2>{callLabel}</h2>
      <p>{unit ? t.unit(unit.id, area(unit.area)) : t.intro}</p>
      <label>{t.name}<input required name="name" placeholder={t.fullName} autoComplete="name" maxLength={80}
        aria-invalid={error === 'nameError'} onChange={() => error === 'nameError' && setError(null)}/></label>
      <label>{t.phone}<input required name="phone" placeholder="+7 (___) ___ __ __" type="tel" autoComplete="tel" maxLength={30}
        aria-invalid={error === 'phoneError'} onChange={() => error === 'phoneError' && setError(null)}/></label>
      {error && <p role="alert">{t[error]}</p>}
      <button className="button primary wide">{callLabel}</button>
      <small>{t.privacy}</small>
    </form>}
  </Dialog>
}
