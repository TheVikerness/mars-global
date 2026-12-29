import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { defaults, filterApartments, views, type Filters, type Range } from './inventory'
import { Dialog } from './common'
import { useI18n } from './i18n'
import { catalogCopy } from './catalogCopy'

type RangeField = 'price' | 'area' | 'floor'

function NumberField({value, label, bound, commit}: {
  value: string, label: string, bound: string, commit: (value: number) => void
}) {
  const [text, setText] = useState<string | null>(null)
  return <label>
    {bound}
    <input type="text" inputMode="decimal" aria-label={label + ' ' + bound.toLowerCase()}
      value={text ?? value}
      onFocus={e => e.currentTarget.select()}
      onChange={e => setText(e.target.value)}
      onBlur={() => {
        if (text?.trim()) {
          const next = Number(text.replace(',', '.'))
          if (Number.isFinite(next)) commit(next)
        }
        setText(null)
      }}
      onKeyDown={e => {
        if (e.key === 'Enter') e.currentTarget.blur()
        if (e.key === 'Escape') setText(null)
      }}/>
  </label>
}

function RangeFilter({field, value, change}: {
  field: RangeField, value: Range, change: (next: Range) => void
}) {
  const {lang, number} = useI18n()
  const t = catalogCopy[lang]
  const [min, max] = defaults[field]
  const [from, to] = value
  const label = t[field]
  function commit(i: number, input: number) {
    const step = field === 'floor' ? 1 : 10
    const next = Math.round(input * step) / step
    change(i === 0 ? [Math.min(to, Math.max(min, next)), to] : [from, Math.max(from, Math.min(max, next))])
  }
  const percent = (n: number) => (n - min) / (max - min) * 100
  return <div className="field">
    <span className="field-label">{label}</span>
    <div className="range">
      <NumberField value={number(from)} label={label} bound={t.from} commit={n => commit(0,n)}/>
      <NumberField value={number(to)} label={label} bound={t.to} commit={n => commit(1,n)}/>
      <div className="range-track">
        <div style={{left:percent(from)+'%', right: (100-percent(to))+'%'}} />
        {value.map((n,i) => <input key={i} type="range" aria-label={(i ? t.maximum : t.minimum) + ' ' + label}
          aria-valuetext={number(n)}
          min={min} max={max} step={field === 'floor' ? 1 : .1} value={n}
          style={{zIndex: i === 0 && to === max ? 2 : 1}}
          onChange={e => commit(i,Number(e.target.value))}/>)}
      </div>
    </div>
  </div>
}

function BasicFilters({filters, set}: {filters: Filters, set: (filters: Filters) => void}) {
  const {lang} = useI18n()
  const t = catalogCopy[lang]
  const {rooms} = filters
  return <>
    <div className="field room-field">
      <span className="field-label">{t.rooms}</span>
      <div className="choices" role="group" aria-label={t.rooms}>
        {([1,2,3,4] as const).map(n => <button key={n} aria-pressed={rooms.includes(n)}
          onClick={() => set({...filters, rooms: rooms.includes(n) ? rooms.filter(r => r !== n) : [...rooms,n]})}>{n}</button>)}
      </div>
    </div>
    {(['price', 'area'] as const).map(field => <RangeFilter key={field} field={field} value={filters[field]}
      change={next => set({...filters, [field]: next})}/>)}
  </>
}

export function FilterBar({filters, onChange, show, count}: {
  filters: Filters, onChange: (filters: Filters) => void, show: () => void, count: number
}) {
  const {lang, showText} = useI18n()
  const t = catalogCopy[lang]
  const [draft,setDraft] = useState<Filters | null>(null)
  const extra = Number(!!filters.view) + Number(!!filters.building) +
    Number(filters.floor.some((n,i) => n !== defaults.floor[i]))
  return <div className="filter-bar">
    <BasicFilters filters={filters} set={onChange}/>
    <button className={'button more-filters' + (extra ? ' applied' : '')} onClick={() => setDraft(filters)}>
      <SlidersHorizontal size={18}/> <span>{t.allFilters}{extra > 0 && <span className="extra-count"> ({extra})</span>}</span>
    </button>
    <button className="button primary submit" onClick={show}>
      {count ? showText(count) : t.results}
    </button>
    {draft && <Dialog label={t.allFilters} kind="filter-modal" close={() => setDraft(null)}>
      <div className="padded">
        <h2>{t.allFilters}</h2>
        <BasicFilters filters={draft} set={setDraft}/>
        <RangeFilter field="floor" value={draft.floor} change={floor => setDraft({...draft, floor})}/>
        <div className="field">
          <span className="field-label">{t.building}</span>
          <div className="choices" role="group" aria-label={t.building}>
            {['','A','B'].map(building => <button key={building} aria-pressed={draft.building === building}
              onClick={() => setDraft({...draft, building})}>{building || t.any}</button>)}
          </div>
        </div>
        <div className="field">
          <span className="field-label">{t.view}</span>
          <div className="choices view-options" role="group" aria-label={t.view}>
            {(['', ...views] as const).map(view => <button key={view} aria-pressed={draft.view === view}
              onClick={() => setDraft({...draft, view})}>{view ? t.views[view] : t.any}</button>)}
          </div>
        </div>
        <div className="filter-actions">
          <button className="link" onClick={() => setDraft(defaults)}>{t.resetAll}</button>
          <button className="button primary" onClick={() => {
            onChange(draft)
            setDraft(null)
            requestAnimationFrame(show)
          }}>{showText(filterApartments(draft).length)}</button>
        </div>
      </div>
    </Dialog>}
  </div>
}
