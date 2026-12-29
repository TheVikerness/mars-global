import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { formatters, resolveLanguage, type Lang } from './localization'

export type {Lang, Lang as Language} from './localization'
export const asset = (path: string) => import.meta.env.BASE_URL + path

const copy = {
  en: {
    language: 'Site language', home: 'Mars Global home', menu: 'Menu', close: 'Close',
    callLabel: 'Request a call', favoritesLabel: 'Favorites',
    remove: 'Remove from favorites', save: 'Save to favorites',
    sections: {
      overview: 'Overview', apartments: 'Apartments', amenities: 'Amenities',
      location: 'Location', purchase: 'How to buy',
    },
    meta: 'Explore Alma Hills, a concept residential complex in Almaty’s Bostandyk District. Browse apartments, compare layouts and explore the grounds.',
    photoNames: ['Exterior', 'Garden courtyard', 'Apartment interior', 'Residents’ lobby'],
    photoAlts: [
      'Alma Hills balconies overlooking the mountains in Almaty',
      'A path through the planted courtyard at Alma Hills',
      'Sunlit oak living room with mountain views',
      'The travertine reception desk in the lobby',
    ],
    previous: 'Previous photo', next: 'Next photo', gallery: 'Gallery', pictures: 'Project photos',
    address: 'Almaty, Bostandyk District',
    teaser: (price: string) => '1–4 room apartments from ₸' + price + 'M',
    details: 'About the project', about: 'About Alma Hills',
    introduction: 'Two eight-storey buildings share a car-free garden in Almaty’s Bostandyk District. Every apartment has a balcony facing the courtyard, the city or the mountains.',
    handover: 'Handover', date: 'Q4 2027', sizes: 'Apartment size', ceiling: 'Ceiling height', height: '3 m',
    parking: 'Parking', garage: 'Underground', browse: 'View apartments',
  },
  ru: {
    language: 'Язык сайта', home: 'Mars Global — главная', menu: 'Меню', close: 'Закрыть',
    callLabel: 'Заказать звонок', favoritesLabel: 'Избранное',
    remove: 'Удалить из избранного', save: 'Добавить в избранное',
    sections: {
      overview: 'Обзор', apartments: 'Квартиры', amenities: 'Удобства',
      location: 'Расположение', purchase: 'Как купить',
    },
    meta: 'Alma Hills — проект жилого комплекса в Бостандыкском районе Алматы. Выберите квартиру, сравните планировки и загляните во двор.',
    photoNames: ['Фасад', 'Зелёный двор', 'Интерьер квартиры', 'Лобби'],
    photoAlts: [
      'Балконы Alma Hills с видом на горы Алматы',
      'Дорожка среди деревьев во дворе Alma Hills',
      'Светлая гостиная с дубовым полом и видом на горы',
      'Стойка ресепшена из травертина в лобби',
    ],
    previous: 'Предыдущее фото', next: 'Следующее фото', gallery: 'Галерея', pictures: 'Фотографии комплекса',
    address: 'Алматы, Бостандыкский район',
    teaser: (price: string) => '1–4-комнатные квартиры от ' + price + ' млн ₸',
    details: 'О проекте', about: 'Об Alma Hills',
    introduction: 'Два восьмиэтажных дома в Бостандыкском районе Алматы объединяет зелёный двор без машин. В каждой квартире есть балкон с видом на двор, город или горы.',
    handover: 'Срок сдачи', date: 'IV квартал 2027 г.', sizes: 'Площадь квартир', ceiling: 'Высота потолков', height: '3 м',
    parking: 'Паркинг', garage: 'Подземный', browse: 'Смотреть квартиры',
  },
  kk: {
    language: 'Сайт тілі', home: 'Mars Global — басты бет', menu: 'Мәзір', close: 'Жабу',
    callLabel: 'Кері қоңырау', favoritesLabel: 'Таңдаулылар',
    remove: 'Таңдаулылардан алып тастау', save: 'Таңдаулыларға қосу',
    sections: {
      overview: 'Шолу', apartments: 'Пәтерлер', amenities: 'Жайлылық',
      location: 'Орналасуы', purchase: 'Сатып алу',
    },
    meta: 'Alma Hills — Алматының Бостандық ауданындағы тұрғын үй кешенінің жобасы. Пәтер таңдап, жоспарларын салыстырыңыз және ауласын көріңіз.',
    photoNames: ['Қасбет', 'Жасыл аула', 'Пәтер интерьері', 'Кіреберіс холы'],
    photoAlts: [
      'Алматы тауларына қарайтын Alma Hills балкондары',
      'Alma Hills ауласындағы ағаштар арасымен өтетін жол',
      'Тау көрінетін, еденіне емен тақтай төселген жарық қонақ бөлме',
      'Кіреберіс холындағы травертиннен жасалған қабылдау үстелі',
    ],
    previous: 'Алдыңғы сурет', next: 'Келесі сурет', gallery: 'Галерея', pictures: 'Кешен суреттері',
    address: 'Алматы, Бостандық ауданы',
    teaser: (price: string) => '1–4 бөлмелі пәтерлер ' + price + ' млн ₸-ден бастап',
    details: 'Жоба туралы', about: 'Alma Hills туралы',
    introduction: 'Алматының Бостандық ауданындағы сегіз қабатты екі үйге ортақ жасыл аулаға көлік кірмейді. Әр пәтерде балкон бар. Одан аула, қала немесе тау көрінеді.',
    handover: 'Тапсыру мерзімі', date: '2027 ж. IV тоқсан', sizes: 'Пәтер ауданы', ceiling: 'Төбе биіктігі', height: '3 м',
    parking: 'Автотұрақ', garage: 'Жерасты', browse: 'Пәтерлерді көру',
  },
}

const languageKey = 'alma-hills.language'
function initialLanguage() {
  let preference: string | null = null
  try { preference = localStorage.getItem(languageKey) } catch { /* Storage may be disabled. */ }
  return resolveLanguage(new URLSearchParams(location.search).get('lang'), preference, ...navigator.languages)
}

function createValue(lang: Lang, setLanguage: (lang: Lang) => void) {
  return {lang, setLanguage, ...copy[lang], ...formatters(lang)}
}
const I18n = createContext<ReturnType<typeof createValue> | null>(null)
export function useI18n() {
  const context = useContext(I18n)
  if (!context) throw new Error('LanguageProvider is missing')
  return context
}

export function LanguageProvider({children}: {children: ReactNode}) {
  const [lang, select] = useState(initialLanguage)
  const value = useMemo(() => createValue(lang, next => {
    try { localStorage.setItem(languageKey, next) } catch { /* The URL retains the selection. */ }
    const url = new URL(location.href)
    url.searchParams.set('lang', next)
    history.replaceState(history.state, '', url)
    select(next)
  }), [lang])
  useEffect(() => {
    document.documentElement.lang = lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy[lang].meta)
    const syncHistory = () => select(initialLanguage())
    window.addEventListener('popstate', syncHistory)
    return () => window.removeEventListener('popstate', syncHistory)
  }, [lang])
  return <I18n.Provider value={value}>{children}</I18n.Provider>
}
