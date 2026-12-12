import { zestawy } from './starterSets.js'

export const LIMIT_NAUCZONE = 10
export const DLUGOSC_SESJI = 10

export function mieszaj(lista) {
  const kopia = [...lista]
  for (let i = kopia.length - 1; i > 0; i = i - 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const zapas = kopia[i]
    kopia[i] = kopia[j]
    kopia[j] = zapas
  }
  return kopia
}

export function zawieraSlowo(zdanie, slowo) {
  const maleZdanie = zdanie.toLowerCase()
  const maleSlowo = slowo.trim().toLowerCase()
  if (maleSlowo === '') {
    return false
  }
  return maleZdanie.includes(maleSlowo)
}

export function zamienNaLuke(zdanie, slowo) {
  const maleZdanie = zdanie.toLowerCase()
  const maleSlowo = slowo.toLowerCase()
  const miejsce = maleZdanie.indexOf(maleSlowo)
  if (miejsce === -1) {
    return zdanie + ' ____'
  }
  const poczatek = zdanie.slice(0, miejsce)
  const koniec = zdanie.slice(miejsce + slowo.length)
  return poczatek + '____' + koniec
}

export function usunOgonki(tekst) {
  let wynik = tekst.normalize('NFD')
  wynik = wynik.replace(/[\u0300-\u036f]/g, '')
  wynik = wynik.replace(/ł/g, 'l')
  wynik = wynik.replace(/Ł/g, 'L')
  return wynik
}

export function sprawdzOdpowiedz(odpowiedz, slowo) {
  const wpisane = odpowiedz.trim().toLowerCase()
  const poprawne = slowo.trim().toLowerCase()
  if (wpisane === poprawne) {
    return 'dobrze'
  }
  if (wpisane !== '' && usunOgonki(wpisane) === usunOgonki(poprawne)) {
    return 'ogonki'
  }
  return 'zle'
}

export function wybierzSlowo(slowa, poprzednieId) {
  const nienauczone = slowa.filter((slowo) => slowo.nauczoneData === null)
  if (nienauczone.length === 0) {
    return null
  }

  let kandydaci = nienauczone
  if (nienauczone.length > 1) {
    kandydaci = nienauczone.filter((slowo) => slowo.id !== poprzednieId)
  }

  let najmniej = kandydaci[0].poprawne
  for (let i = 0; i < kandydaci.length; i = i + 1) {
    if (kandydaci[i].poprawne < najmniej) {
      najmniej = kandydaci[i].poprawne
    }
  }

  const najslabsze = kandydaci.filter((slowo) => slowo.poprawne === najmniej)
  const indeks = Math.floor(Math.random() * najslabsze.length)
  return najslabsze[indeks]
}

export function wybierzOpcje(slowo, slowa) {
  const uzyte = [slowo.slowo.toLowerCase()]
  const bledne = []

  const swoje = mieszaj(slowa.filter((inne) => inne.jezyk === slowo.jezyk))
  const zestaw = mieszaj(zestawy[slowo.jezyk])
  const zrodla = [...swoje.map((inne) => inne.slowo), ...zestaw.map((inne) => inne.slowo)]

  for (let i = 0; i < zrodla.length; i = i + 1) {
    const kandydat = zrodla[i]
    if (bledne.length < 2 && uzyte.includes(kandydat.toLowerCase()) === false) {
      bledne.push(kandydat)
      uzyte.push(kandydat.toLowerCase())
    }
  }

  return mieszaj([slowo.slowo, ...bledne])
}
