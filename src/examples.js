import { zawieraSlowo } from './practice.js'

const MAKSIMUM_PRZYKLADOW = 5
const MAKSYMALNA_DLUGOSC = 140
const MAKSYMALNA_DLUGOSC_OPISU = 90

function skrocOpis(tekst) {
  const czysty = tekst.trim()
  if (czysty.length <= MAKSYMALNA_DLUGOSC_OPISU) {
    return czysty
  }
  return czysty.slice(0, MAKSYMALNA_DLUGOSC_OPISU - 1).trim() + '…'
}

function opisAngielski(odpowiedz) {
  for (let i = 0; i < odpowiedz.length; i = i + 1) {
    const znaczenia = odpowiedz[i].meanings
    for (let j = 0; j < znaczenia.length; j = j + 1) {
      const definicje = znaczenia[j].definitions
      for (let k = 0; k < definicje.length; k = k + 1) {
        if (typeof definicje[k].definition === 'string' && definicje[k].definition.trim() !== '') {
          return skrocOpis(definicje[k].definition)
        }
      }
    }
  }
  return ''
}

function przykladyAngielskie(odpowiedz) {
  const zdania = []
  for (let i = 0; i < odpowiedz.length; i = i + 1) {
    const znaczenia = odpowiedz[i].meanings
    for (let j = 0; j < znaczenia.length; j = j + 1) {
      const definicje = znaczenia[j].definitions
      for (let k = 0; k < definicje.length; k = k + 1) {
        if (typeof definicje[k].example === 'string') {
          zdania.push({ zdanie: definicje[k].example.trim(), forma: '' })
        }
      }
    }
  }
  return zdania
}

function zamienLinki(tekst) {
  let wynik = tekst.replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, '$2')
  wynik = wynik.replace(/\[\[([^\]]*)\]\]/g, '$1')
  wynik = wynik.replace(/'{2,}/g, '')
  wynik = wynik.replace(/\{\{[^}]*\}\}/g, '')
  wynik = wynik.replace(/<ref[^>]*>.*?<\/ref>/g, '')
  wynik = wynik.replace(/<[^>]*>/g, '')
  return wynik.trim()
}

function znajdzForme(linia, slowo) {
  const wzor = /\[\[([^\]|]*)(?:\|([^\]]*))?\]\](\p{L}*)/gu
  const szukane = slowo.trim().toLowerCase()
  let trafienie = wzor.exec(linia)
  while (trafienie !== null) {
    if (trafienie[1].toLowerCase() === szukane) {
      let tekst = trafienie[1]
      if (trafienie[2] !== undefined) {
        tekst = trafienie[2]
      }
      return (zamienLinki(tekst) + trafienie[3]).toLowerCase()
    }
    trafienie = wzor.exec(linia)
  }
  return ''
}

function fragmentPolski(tekst) {
  const poczatek = tekst.indexOf('({{język polski}})')
  if (poczatek === -1) {
    return ''
  }
  const nastepny = tekst.indexOf('\n== ', poczatek + 1)
  if (nastepny === -1) {
    return tekst.slice(poczatek)
  }
  return tekst.slice(poczatek, nastepny)
}

function opisPolski(tekst) {
  const linie = fragmentPolski(tekst).split('\n')
  let wZnaczeniach = false
  for (let i = 0; i < linie.length; i = i + 1) {
    const linia = linie[i].trim()
    if (linia === '{{znaczenia}}') {
      wZnaczeniach = true
    } else if (linia.startsWith('{{') === true) {
      wZnaczeniach = false
    } else if (wZnaczeniach === true && linia.startsWith(':') === true) {
      const bezNumeru = linia.replace(/^:\s*(\([^)]*\)\s*)?/, '')
      const opis = zamienLinki(bezNumeru)
      if (opis !== '') {
        return skrocOpis(opis)
      }
    }
  }
  return ''
}

function przykladyPolskie(tekst, slowo) {
  const wyniki = []
  const linie = fragmentPolski(tekst).split('\n')
  let wPrzykladach = false
  for (let i = 0; i < linie.length; i = i + 1) {
    const linia = linie[i].trim()
    if (linia === '{{przykłady}}') {
      wPrzykladach = true
    } else if (linia.startsWith('{{') === true) {
      wPrzykladach = false
    } else if (wPrzykladach === true && linia.startsWith(':') === true) {
      const bezNumeru = linia.replace(/^:\s*(\([^)]*\)\s*)?/, '')
      wyniki.push({ zdanie: zamienLinki(bezNumeru), forma: znajdzForme(bezNumeru, slowo) })
    }
  }
  return wyniki
}

function wybierzZdania(przyklady, slowo) {
  const wybrane = []
  const uzyte = []
  for (let i = 0; i < przyklady.length; i = i + 1) {
    const przyklad = przyklady[i]
    const juzJest = uzyte.includes(przyklad.zdanie)
    let pasuje = zawieraSlowo(przyklad.zdanie, slowo)
    if (przyklad.forma !== '') {
      pasuje = true
    }
    const krotkie = przyklad.zdanie.length <= MAKSYMALNA_DLUGOSC
    if (przyklad.zdanie !== '' && juzJest === false && pasuje === true && krotkie === true) {
      wybrane.push(przyklad)
      uzyte.push(przyklad.zdanie)
    }
  }
  return wybrane.slice(0, MAKSIMUM_PRZYKLADOW)
}

async function pobierzAngielskie(szukane, slowo) {
  const adres = 'https://api.dictionaryapi.dev/api/v2/entries/en/' + szukane
  const odpowiedz = await fetch(adres)
  if (odpowiedz.ok === false) {
    return { przyklady: [], opis: '' }
  }
  const dane = await odpowiedz.json()
  return {
    przyklady: wybierzZdania(przykladyAngielskie(dane), slowo),
    opis: opisAngielski(dane),
  }
}

async function pobierzPolskie(szukane, slowo) {
  const adres =
    'https://pl.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content' +
    '&rvslots=main&format=json&origin=*&titles=' +
    szukane
  const odpowiedz = await fetch(adres)
  if (odpowiedz.ok === false) {
    return { przyklady: [], opis: '' }
  }
  const dane = await odpowiedz.json()
  const strony = Object.values(dane.query.pages)
  const strona = strony[0]
  if (strona.revisions === undefined) {
    return { przyklady: [], opis: '' }
  }
  const tekst = strona.revisions[0].slots.main['*']
  return {
    przyklady: wybierzZdania(przykladyPolskie(tekst, slowo), slowo),
    opis: opisPolski(tekst),
  }
}

export async function znajdzPrzyklady(slowo, jezyk) {
  const szukane = encodeURIComponent(slowo.trim().toLowerCase())
  if (jezyk === 'pl') {
    return pobierzPolskie(szukane, slowo)
  }
  return pobierzAngielskie(szukane, slowo)
}
