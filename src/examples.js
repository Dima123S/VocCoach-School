import { zawieraSlowo } from './practice.js'

const MAKSIMUM_PRZYKLADOW = 5

function usunZnaczniki(tekst) {
  const dokument = new DOMParser().parseFromString(tekst, 'text/html')
  return dokument.body.textContent.trim()
}

function przykladyAngielskie(odpowiedz) {
  const zdania = []
  for (let i = 0; i < odpowiedz.length; i = i + 1) {
    const znaczenia = odpowiedz[i].meanings
    for (let j = 0; j < znaczenia.length; j = j + 1) {
      const definicje = znaczenia[j].definitions
      for (let k = 0; k < definicje.length; k = k + 1) {
        if (typeof definicje[k].example === 'string') {
          zdania.push(definicje[k].example)
        }
      }
    }
  }
  return zdania
}

function przykladyPolskie(odpowiedz) {
  const zdania = []
  if (Array.isArray(odpowiedz.pl) === false) {
    return zdania
  }
  for (let i = 0; i < odpowiedz.pl.length; i = i + 1) {
    const definicje = odpowiedz.pl[i].definitions
    for (let j = 0; j < definicje.length; j = j + 1) {
      const przyklady = definicje[j].examples
      if (Array.isArray(przyklady) === true) {
        for (let k = 0; k < przyklady.length; k = k + 1) {
          zdania.push(usunZnaczniki(przyklady[k]))
        }
      }
    }
  }
  return zdania
}

function wybierzZdania(zdania, slowo) {
  const wybrane = []
  for (let i = 0; i < zdania.length; i = i + 1) {
    const zdanie = zdania[i].trim()
    const juzJest = wybrane.includes(zdanie)
    if (zdanie !== '' && juzJest === false && zawieraSlowo(zdanie, slowo) === true) {
      wybrane.push(zdanie)
    }
  }
  return wybrane.slice(0, MAKSIMUM_PRZYKLADOW)
}

export async function znajdzPrzyklady(slowo, jezyk) {
  const szukane = encodeURIComponent(slowo.trim().toLowerCase())

  let adres = 'https://api.dictionaryapi.dev/api/v2/entries/en/' + szukane
  if (jezyk === 'pl') {
    adres = 'https://en.wiktionary.org/api/rest_v1/page/definition/' + szukane
  }

  const odpowiedz = await fetch(adres)
  if (odpowiedz.ok === false) {
    return []
  }
  const dane = await odpowiedz.json()

  let zdania = []
  if (jezyk === 'en') {
    zdania = przykladyAngielskie(dane)
  } else {
    zdania = przykladyPolskie(dane)
  }
  return wybierzZdania(zdania, slowo)
}
