import type { Apartment } from './inventory'

export const languages = [
  {key: 'kk', code: 'KZ', name: 'Қазақша'},
  {key: 'ru', code: 'RU', name: 'Русский'},
  {key: 'en', code: 'EN', name: 'English'},
] as const

export type Lang = typeof languages[number]['key']

export function resolveLanguage(...values: (string | null | undefined)[]): Lang {
  for (const value of values) {
    const key = value?.toLowerCase().split('-')[0]
    if (key === 'kz') return 'kk'
    if (key === 'kk' || key === 'en' || key === 'ru') return key
  }
  return 'en'
}

export function formatters(lang: Lang) {
  // Both KZ locales use space grouping and a decimal comma. Use the same data
  // for both since some Chromium builds silently format kk-KZ like US English.
  const locale = lang === 'en' ? 'en-US' : 'ru-KZ'
  const price = new Intl.NumberFormat(locale, {maximumFractionDigits: 0})
  const decimal = new Intl.NumberFormat(locale, {useGrouping:false, maximumFractionDigits: 2})
  const plural = new Intl.PluralRules(locale)
  const number = (n: number) => decimal.format(n)
  const money = (millions: number) => {
    const value = price.format(Math.round(millions * 1e6))
    return lang === 'en' ? '₸' + value : value + ' ₸'
  }
  function countText(n: number, accusative = false) {
    if (lang === 'kk') return n + ' пәтер'
    if (lang === 'en') return n + (n === 1 ? ' apartment' : ' apartments')
    const form = plural.select(n)
    const noun = form === 'one' ? (accusative ? 'квартиру' : 'квартира') :
      form === 'few' ? 'квартиры' : 'квартир'
    return n + ' ' + noun
  }
  const showText = (n: number) => {
    if (lang === 'kk') return n + ' пәтерді көрсету'
    return lang === 'ru' ? 'Показать ' + countText(n, true) : 'Show ' + countText(n)
  }
  const area = (n: number) => number(n) + (lang === 'en' ? ' m²' : ' м²')
  function roomsText({rooms}: Apartment) {
    if (lang === 'kk') return rooms + ' бөлме'
    if (lang === 'ru') return rooms + (rooms === 1 ? ' комната' : ' комнаты')
    return rooms + (rooms === 1 ? ' room' : ' rooms')
  }
  function unitName({rooms}: Apartment) {
    if (rooms === 1) return lang === 'en' ? 'Studio' : 'Студия'
    if (lang === 'ru') return rooms + '-комнатная квартира'
    if (lang === 'kk') return rooms + ' бөлмелі пәтер'
    return (rooms - 1) + '-bedroom apartment'
  }
  return {number, area, money, countText, showText, roomsText, unitName}
}
