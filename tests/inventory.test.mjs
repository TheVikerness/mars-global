import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {apartments, defaults, filterApartments} from '../src/inventory.ts'
import {formatters, resolveLanguage} from '../src/localization.ts'

test('all listings have distinct IDs, a usable plan and valid details', () => {
  assert.equal(apartments.length, 24)
  assert.equal(new Set(apartments.map(a => a.id)).size, apartments.length)
  for (const a of apartments) {
    assert.ok(a.area > 0 && a.price > 0 && a.floor <= 8 && a.floor > 0)
    assert.ok(existsSync(new URL('../public/plans/' + a.rooms + '.svg', import.meta.url)))
  }
  assert.deepEqual(filterApartments(defaults), apartments)
})

test('selecting several room counts includes either layout', () => {
  const found = filterApartments({...defaults, rooms: [2, 4]})
  assert.equal(found.length, 12)
  assert.ok(found.every(a => [2,4].includes(a.rooms)))
})

test('ranges are inclusive and combine with building, view and layout', () => {
  const filters = { rooms:[1], price:[32.5,33], area:[42.5,42.5], floor:[2,3], building:'A', view:'Courtyard' }
  assert.deepEqual(filterApartments(filters).map(a => a.id), ['A304'])
  assert.deepEqual(filterApartments({...filters, rooms:[2]}), [])
})

test('sorting uses numeric prices and sizes and preserves the original ranking', () => {
  const original = apartments.map(a => a.id)
  for (const [order, prop, direction] of [
    ['Lowest price','price',1], ['Highest price','price',-1],
    ['Smallest area','area',1], ['Largest area','area',-1],
  ]) {
    const sorted = filterApartments(defaults,order)
    assert.ok(sorted.every((a,i) => !i || direction * (a[prop] - sorted[i-1][prop]) >= 0))
  }
  assert.deepEqual(filterApartments(defaults).map(a => a.id), original)
})

test('prices, result counts and bedrooms are labeled consistently', () => {
  const {money, countText, unitName} = formatters('en')
  assert.equal(money(32.5), '₸32,500,000')
  assert.equal(money(32.5 / 42.5), '₸764,706')
  assert.equal(countText(0), '0 apartments')
  assert.equal(countText(1), '1 apartment')
  assert.equal(unitName(apartments[0]), 'Studio')
  assert.equal(unitName(apartments[1]), '1-bedroom apartment')
})

test('language priority and Kazakh display code', () => {
  assert.equal(resolveLanguage('kz','ru','en-US'), 'kk')
  assert.equal(resolveLanguage('kk-KZ'), 'kk')
  assert.equal(resolveLanguage(undefined,'ru','kk-KZ'), 'ru')
  assert.equal(resolveLanguage(null,null,'de','ru-RU'), 'ru')
  assert.equal(resolveLanguage('unexpected'), 'en')
})

test('Russian room counts and apartment counts agree with the sentence', () => {
  const {roomsText, countText, showText} = formatters('ru')
  assert.equal(roomsText(apartments[0]), '1 комната')
  assert.equal(roomsText(apartments[1]), '2 комнаты')
  assert.equal(countText(1), '1 квартира')
  assert.equal(showText(1), 'Показать 1 квартиру')
  assert.equal(countText(2), '2 квартиры')
  assert.equal(countText(12), '12 квартир')
  assert.equal(showText(21), 'Показать 21 квартиру')
  assert.equal(showText(24), 'Показать 24 квартиры')
})

test('Russian and Kazakh prices and areas follow local conventions', () => {
  for (const lang of ['kk','ru']) {
    const {money, number, area} = formatters(lang)
    assert.equal(money(32.5).replaceAll(/\s/g,' '), '32 500 000 ₸')
    assert.equal(number(32.5), '32,5')
    assert.equal(area(42.5), '42,5 м²')
  }
  assert.equal(formatters('kk').showText(24), '24 пәтерді көрсету')
  assert.equal(formatters('kk').unitName(apartments[2]), '3 бөлмелі пәтер')
})
