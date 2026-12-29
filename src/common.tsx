import { useEffect, useRef, type KeyboardEventHandler, type ReactNode } from 'react'
import { Heart, Phone, X } from 'lucide-react'
import type { Apartment } from './inventory'
import { asset, useI18n } from './i18n'

export function Logo() {
  const {home} = useI18n()
  return <a className="logo" href="#overview" aria-label={home}>
    <img src={asset('mark.svg')} alt="" width="45" height="36" />Mars Global
  </a>
}

export function CallButton({ onClick }: { onClick: () => void }) {
  const {callLabel} = useI18n()
  return <button className="button primary call" aria-label={callLabel} onClick={onClick}><Phone size={17} /><span>{callLabel}</span></button>
}

export type Saving = {
  saved: string[]
  toggle: (id: string) => void
}
export function Save({unit, saving}: {unit: Apartment, saving: Saving}) {
  const active = saving.saved.includes(unit.id)
  const {remove, save} = useI18n()
  const label = (active ? remove : save) + ' · ' + unit.id
  return <button aria-pressed={active} aria-label={label} title={label} className="icon-btn save"
    onClick={() => saving.toggle(unit.id)}>
    <Heart size={21} fill={active ? 'currentColor' : 'none'} />
  </button>
}

export function Dialog({label, close, children, kind = '', onKeyDown}: {
  label: string, close: () => void, children: ReactNode, kind?: string
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const t = useI18n()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
    }
  }, [])
  return <dialog ref={ref} className={kind}
    aria-label={label} onCancel={close} onKeyDown={onKeyDown}
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="dialog-body">
      <button className="icon-btn close" onClick={close} aria-label={t.close}><X size={22}/></button>
      {children}
    </div>
  </dialog>
}
