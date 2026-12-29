import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ArrowUpDown, Check, ChevronDown, Heart, LayoutGrid, Link2, List, RotateCcw, SearchX } from 'lucide-react'
import { Dialog, Save, type Saving } from './common'
import { apartments, defaults, filterApartments, sortOptions, type Apartment, type Order, type Filters } from './inventory'
import { useI18n, asset } from './i18n'
import { catalogCopy } from './catalogCopy'
import { FilterBar } from './Filters'

type CatalogProps = {saving: Saving, open: (a: Apartment) => void}

function Plan({unit}: {unit: Apartment}) {
  const {lang, area, unitName} = useI18n()
  return <img className="plan" loading="lazy" src={asset('plans/' + unit.rooms + '.svg')}
    alt={catalogCopy[lang].planAlt(unitName(unit), area(unit.area))}/>
}

function UnitCard({unit, open, saving}: CatalogProps & {unit: Apartment}) {
  const {lang, area, money, roomsText} = useI18n()
  const t = catalogCopy[lang]
  return <article className="unit-card">
    <div className="unit-caption">
      <button onClick={() => open(unit)} aria-label={t.viewUnit(unit.id)}>
        {roomsText(unit)} <span>·</span> {area(unit.area)}
      </button>
      <small>{t.cardBuilding(unit.building)} <i/> {t.cardFloor(unit.floor)}</small>
    </div>
    <Save unit={unit} saving={saving}/>
    <Plan unit={unit}/>
    <div className="unit-price">{money(unit.price)} <ArrowUpRight size={22}/></div>
  </article>
}

export function Catalog({saving, open}: CatalogProps) {
  const {lang, countText} = useI18n()
  const t = catalogCopy[lang]
  const [filters, setFilters] = useState<Filters>(defaults)
  const [order, setOrder] = useState<Order>('Recommended')
  const [list, setList] = useState(false)
  const [visible, setVisible] = useState(6)
  const matches = filterApartments(filters,order)
  const changed = JSON.stringify(filters) !== JSON.stringify(defaults)
  function apply(next: Filters) {
    setFilters(next)
    setVisible(6)
  }
  function show() {
    document.getElementById('apartments')!.scrollIntoView()
  }
  return <section className="wrap catalog" id="apartments" aria-label={t.search}>
    <FilterBar filters={filters} onChange={apply} count={matches.length} show={show}/>
    <div className="catalog-heading">
      <h2>{t.available}</h2>
      <div className="tools">
        <label className="sort">
          <ArrowUpDown size={17}/>
          <span>{t.order[order]}</span><ChevronDown size={16}/>
          <select aria-label={t.sort} value={order}
            onChange={e => {setOrder(e.target.value as Order); setVisible(6)}}>
            {sortOptions.map(o => <option key={o} value={o}>{t.order[o]}</option>)}
          </select>
        </label>
        <div role="group" aria-label={t.display} className="mode">
          <button aria-label={t.grid} title={t.grid} aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid size={19}/></button>
          <button aria-label={t.list} title={t.list} aria-pressed={list} onClick={() => setList(true)}><List size={21}/></button>
        </div>
      </div>
    </div>
    {changed && <div className="result-count" aria-live="polite">
      {countText(matches.length)}
      <button className="link" onClick={() => apply(defaults)}><RotateCcw size={14}/>{t.resetFilters}</button>
    </div>}
    {matches.length > 0 ?
      <div className={'units' + (list ? ' list' : '')}>
        {matches.slice(0,visible).map(unit => <UnitCard key={unit.id} unit={unit} saving={saving} open={open}/>)}
      </div> :
      <div className="empty">
        <SearchX size={38}/><h3>{t.empty}</h3>
        <p>{t.tryAgain}</p>
        <button className="button primary" onClick={() => apply(defaults)}>{t.showAll}</button>
      </div>}
    {matches.length > visible && <button className="button load" onClick={() => setVisible(visible + 6)}>
      {t.more} <ChevronDown size={18}/>
    </button>}
  </section>
}

function ApartmentLink({id}: {id: string}) {
  const {lang} = useI18n()
  const t = catalogCopy[lang]
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const url = new URL(location.pathname, location.origin)
  url.searchParams.set('unit', id)
  url.searchParams.set('lang', lang)
  async function copy() {
    try {
      await navigator.clipboard.writeText(url.href)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }
  if (status === 'manual') return <input className="share-url" aria-label={t.link}
    value={url.href} readOnly autoFocus onFocus={e => e.target.select()}/>
  return <button className="link copy-link" onClick={copy} aria-live="polite">
    {status === 'copied' ? <><Check size={16}/>{t.copied}</> : <><Link2 size={16}/>{t.copy}</>}
  </button>
}

export function Detail({unit, saving, close, call}: {
  unit: Apartment, saving: Saving, close: () => void, call: () => void
}) {
  const {lang, area, money, roomsText, unitName, callLabel, handover, date} = useI18n()
  const t = catalogCopy[lang]
  const [zoom, setZoom] = useState(false)
  return <Dialog label={t.unitTitle(unit.id)} close={close} kind={'detail' + (zoom ? ' zoom' : '')}>
    <button className="plan-preview" onClick={() => setZoom(!zoom)} aria-label={zoom ? t.reduce : t.enlarge}>
      <Plan unit={unit}/>
    </button>
    <div className="padded">
      <div className="detail-code">Alma Hills · {t.unitTitle(unit.id)} <Save saving={saving} unit={unit}/></div>
      <h2>{roomsText(unit)} · {area(unit.area)}</h2>
      <p>{t.balcony(unitName(unit))}</p>
      <dl className="facts">
        <div><dt>{t.building}</dt><dd>{unit.building}</dd></div>
        <div><dt>{t.floor}</dt><dd>{t.floorOf(unit.floor)}</dd></div>
        <div><dt>{t.view}</dt><dd>{t.views[unit.view]}</dd></div>
        <div><dt>{t.baths}</dt><dd>{unit.rooms > 2 ? 2 : 1}</dd></div>
        <div><dt>{t.perMeter}</dt><dd>{money(unit.price / unit.area)}</dd></div>
        <div><dt>{handover}</dt><dd>{date}</dd></div>
      </dl>
      <div className="total"><strong>{money(unit.price)}</strong><ApartmentLink id={unit.id}/></div>
      <button className="button primary wide" onClick={call}>{callLabel} <ArrowRight size={18}/></button>
      <small>{t.illustrative}</small>
    </div>
  </Dialog>
}

export function Favorites({saving, open, close, browse}: CatalogProps & {close: () => void, browse: () => void}) {
  const {lang, money, area, favoritesLabel} = useI18n()
  const t = catalogCopy[lang]
  const units = apartments.filter(a => saving.saved.includes(a.id))
  return <Dialog label={favoritesLabel} close={close} kind="saved">
    <div className="padded">
      <h2>{favoritesLabel}</h2>
      {units.length === 0 ? <div className="empty">
        <Heart size={36}/><h3>{t.noSaved}</h3>
        <p>{t.tapHeart}</p>
      </div> : <>
        <p>{units.length > 1 ? t.compare : t.addOne}</p>
        <div className="comparison">
          {units.map(unit => <article key={unit.id}>
            <header><h3>{unit.id}</h3><Save saving={saving} unit={unit}/></header>
            <button aria-label={t.openUnit(unit.id)} onClick={() => open(unit)}><Plan unit={unit}/></button>
            <strong>{money(unit.price)}</strong>
            <dl>
              <div><dt>{t.rooms}</dt><dd>{unit.rooms}</dd></div>
              <div><dt>{t.areaShort}</dt><dd>{area(unit.area)}</dd></div>
              <div><dt>{t.floor}</dt><dd>{t.floorOf(unit.floor)}</dd></div>
              <div><dt>{t.view}</dt><dd>{t.views[unit.view]}</dd></div>
              <div><dt>{t.perMeterShort}</dt><dd>{money(unit.price / unit.area)}</dd></div>
            </dl>
            <button className="link" onClick={() => open(unit)}>{t.details} <ArrowUpRight size={16}/></button>
          </article>)}
        </div>
      </>}
      <button className="button primary" onClick={browse}>{t.browse} <ArrowRight size={17}/></button>
    </div>
  </Dialog>
}
