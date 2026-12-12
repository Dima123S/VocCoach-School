import { zestawy } from './starterSets.js'
import { LIMIT_NAUCZONE } from './practice.js'

const KLUCZ = 'voccoach-school:v1'

export function pusteDane() {
  return { profil: null, slowa: [], dzienne: {} }
}

export function dzisiaj() {
  const teraz = new Date()
  const rok = teraz.getFullYear()
  const miesiac = String(teraz.getMonth() + 1).padStart(2, '0')
  const dzien = String(teraz.getDate()).padStart(2, '0')
  return rok + '-' + miesiac + '-' + dzien
}

function czyPoprawneSlowo(slowo) {
  if (slowo === null || typeof slowo !== 'object') {
    return false
  }
  if (typeof slowo.id !== 'string' || typeof slowo.slowo !== 'string') {
    return false
  }
  if (typeof slowo.zdanie !== 'string') {
    return false
  }
  if (slowo.jezyk !== 'en' && slowo.jezyk !== 'pl') {
    return false
  }
  if (typeof slowo.poprawne !== 'number' || typeof slowo.bledne !== 'number') {
    return false
  }
  return true
}

export function odczytajDane(tekst) {
  let obiekt = null
  try {
    obiekt = JSON.parse(tekst)
  } catch {
    return null
  }

  if (obiekt === null || typeof obiekt !== 'object') {
    return null
  }
  if (Array.isArray(obiekt.slowa) === false) {
    return null
  }

  let profil = null
  if (obiekt.profil !== undefined && obiekt.profil !== null) {
    profil = obiekt.profil
  }

  let dzienne = {}
  if (obiekt.dzienne !== undefined && obiekt.dzienne !== null) {
    dzienne = obiekt.dzienne
  }

  const slowa = []
  for (let i = 0; i < obiekt.slowa.length; i = i + 1) {
    const slowo = obiekt.slowa[i]
    if (czyPoprawneSlowo(slowo) === true) {
      let opis = ''
      if (typeof slowo.opis === 'string') {
        opis = slowo.opis
      }
      slowa.push({ ...slowo, opis: opis })
    }
  }
  return { profil: profil, slowa: slowa, dzienne: dzienne }
}

function uzupelnijOpisyZeZestawow(dane) {
  const slowa = []
  for (let i = 0; i < dane.slowa.length; i = i + 1) {
    const slowo = dane.slowa[i]
    if (slowo.opis !== '') {
      slowa.push(slowo)
    } else {
      let opis = ''
      const zestaw = zestawy[slowo.jezyk]
      for (let j = 0; j < zestaw.length; j = j + 1) {
        if (zestaw[j].slowo.toLowerCase() === slowo.slowo.toLowerCase()) {
          opis = zestaw[j].opis
        }
      }
      slowa.push({ ...slowo, opis: opis })
    }
  }
  return { ...dane, slowa: slowa }
}

export function wczytaj() {
  const tekst = localStorage.getItem(KLUCZ)
  if (tekst === null) {
    return pusteDane()
  }
  const dane = odczytajDane(tekst)
  if (dane === null) {
    return pusteDane()
  }
  return uzupelnijOpisyZeZestawow(dane)
}

export function zapisz(dane) {
  localStorage.setItem(KLUCZ, JSON.stringify(dane))
}

export function wyczyscWszystko() {
  localStorage.removeItem(KLUCZ)
  return pusteDane()
}

export function eksportujJson(dane) {
  return JSON.stringify(dane, null, 2)
}

export function pobierzJezykNauki(dane) {
  if (dane.profil !== null && dane.profil.jezykNauki === 'pl') {
    return 'pl'
  }
  return 'en'
}

export function slowaJezyka(dane, jezyk) {
  return dane.slowa.filter((slowo) => slowo.jezyk === jezyk)
}

export function ustawProfil(dane, imie, jezykInterfejsu) {
  const profil = {
    imie: imie,
    jezykInterfejsu: jezykInterfejsu,
    jezykNauki: pobierzJezykNauki(dane),
  }
  return { ...dane, profil: profil }
}

export function ustawJezykNauki(dane, jezykNauki) {
  return { ...dane, profil: { ...dane.profil, jezykNauki: jezykNauki } }
}

function noweSlowo(slowo, jezyk, zdanie, opis, numer) {
  return {
    id: 'w' + Date.now() + '-' + numer,
    slowo: slowo,
    jezyk: jezyk,
    zdanie: zdanie,
    opis: opis,
    poprawne: 0,
    bledne: 0,
    nauczoneData: null,
    utworzono: new Date().toISOString(),
  }
}

export function dodajSlowo(dane, slowo, jezyk, zdanie, opis) {
  const nowe = noweSlowo(slowo, jezyk, zdanie, opis, 0)
  return { ...dane, slowa: [...dane.slowa, nowe] }
}

export function zmienSlowo(dane, id, slowo, jezyk, zdanie, opis) {
  function podmien(stare) {
    if (stare.id !== id) {
      return stare
    }
    return { ...stare, slowo: slowo, jezyk: jezyk, zdanie: zdanie, opis: opis }
  }
  return { ...dane, slowa: dane.slowa.map(podmien) }
}

export function usunSlowo(dane, id) {
  return { ...dane, slowa: dane.slowa.filter((slowo) => slowo.id !== id) }
}

export function dodajZestaw(dane, jezyk) {
  const nowe = []
  const zestaw = zestawy[jezyk]
  for (let i = 0; i < zestaw.length; i = i + 1) {
    const istnieje = dane.slowa.some(
      (slowo) => slowo.jezyk === jezyk && slowo.slowo.toLowerCase() === zestaw[i].slowo.toLowerCase(),
    )
    if (istnieje === false) {
      nowe.push(noweSlowo(zestaw[i].slowo, jezyk, zestaw[i].zdanie, zestaw[i].opis, i))
    }
  }
  return { ...dane, slowa: [...dane.slowa, ...nowe] }
}

export function liczbaOdpowiedziDzisiaj(dane) {
  const klucz = dzisiaj()
  if (dane.dzienne[klucz] === undefined) {
    return 0
  }
  return dane.dzienne[klucz]
}

export function dodajOdpowiedzDzisiaj(dane) {
  const klucz = dzisiaj()
  const dzienne = { ...dane.dzienne }
  dzienne[klucz] = liczbaOdpowiedziDzisiaj(dane) + 1
  return { ...dane, dzienne: dzienne }
}

export function zapiszOdpowiedz(dane, id, poprawnie) {
  function podmien(stare) {
    if (stare.id !== id) {
      return stare
    }
    const nowe = { ...stare }
    if (poprawnie === true) {
      nowe.poprawne = stare.poprawne + 1
      if (nowe.poprawne >= LIMIT_NAUCZONE && stare.nauczoneData === null) {
        nowe.nauczoneData = new Date().toISOString()
      }
    } else {
      nowe.bledne = stare.bledne + 1
    }
    return nowe
  }
  const zmienione = { ...dane, slowa: dane.slowa.map(podmien) }
  return dodajOdpowiedzDzisiaj(zmienione)
}
