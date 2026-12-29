import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import { About, Gallery, Header, Hero } from './Overview'
import { Catalog, Detail, Favorites } from './Catalog'
import { Project, Callback } from './Project'
import { apartments, type Apartment } from './inventory'
import { LanguageProvider } from './i18n'
import './styles.css'
import './catalog.css'
import './project.css'
import './dialogs.css'

type Panel =
  | { name: 'about' | 'favorites' }
  | { name: 'gallery', index: number }
  | { name: 'detail', unit: Apartment, fromSaved?: boolean }
  | { name: 'callback', unit?: Apartment }
  | null

const storageKey = 'alma-hills.favorites'
function loadSaved(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(ids) ? apartments.filter(a => ids.includes(a.id)).map(a => a.id) : []
  } catch {
    return []
  }
}

function initialPanel(): Panel {
  const id = new URLSearchParams(location.search).get('unit')
  const unit = apartments.find(a => a.id === id)
  return unit ? {name: 'detail', unit} : null
}

function App() {
  const [panel, setPanel] = useState<Panel>(initialPanel)
  const [saved, setSaved] = useState(loadSaved)
  const selectedId = panel?.name === 'detail' ? panel.unit.id : null
  useEffect(() => {
    const url = new URL(location.href)
    if (url.searchParams.get('unit') === selectedId) return
    if (selectedId) url.searchParams.set('unit', selectedId)
    else url.searchParams.delete('unit')
    history.replaceState(history.state, '', url)
  }, [selectedId])
  function toggle(id: string) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id]
    setSaved(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // Private browsing may restrict storage. Keep favorites for this page.
    }
  }
  const saving = { saved, toggle }
  const close = () => setPanel(null)
  const favorites = () => setPanel({name:'favorites'})
  const openGallery = (index: number) => setPanel({name:'gallery', index})
  const call = () => setPanel({name:'callback'})
  function browse() {
    close()
    requestAnimationFrame(() => document.getElementById('apartments')?.scrollIntoView())
  }
  return <>
    <Header count={saved.length} favorites={favorites} call={call}/>
    <main>
      <Hero about={() => setPanel({name:'about'})} openGallery={openGallery}/>
      <Catalog saving={saving} open={unit => setPanel({name:'detail', unit})}/>
      <Project openGallery={openGallery} call={call}/>
    </main>
    {panel?.name === 'about' && <About close={close} browse={browse}/>}
    {panel?.name === 'gallery' && <Gallery start={panel.index} close={close}/>}
    {panel?.name === 'favorites' && <Favorites close={close} browse={browse} saving={saving}
      open={unit => setPanel({name:'detail', unit, fromSaved:true})}/>}
    {panel?.name === 'detail' && <Detail close={panel.fromSaved ? favorites : close} unit={panel.unit}
      saving={saving} call={() => setPanel({name:'callback', unit:panel.unit})}/>}
    {panel?.name === 'callback' && <Callback close={close} unit={panel.unit}/>}
  </>
}

createRoot(document.getElementById('root')!).render(<LanguageProvider><App/></LanguageProvider>)
