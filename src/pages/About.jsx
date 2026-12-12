import { useState } from 'react'
import { eksportujJson, odczytajDane, wyczyscWszystko } from '../storage.js'
import Naglowek from '../components/Naglowek.jsx'

function About({ dane, teksty, onZmien, onZmienJezyk }) {
  const [komunikat, setKomunikat] = useState('')
  const [komunikatBlad, setKomunikatBlad] = useState(false)

  function pobierz() {
    const plik = new Blob([eksportujJson(dane)], { type: 'application/json' })
    const adres = URL.createObjectURL(plik)
    const link = document.createElement('a')
    link.href = adres
    link.download = 'voccoach-school-kopia.json'
    link.click()
    URL.revokeObjectURL(adres)
  }

  async function wczytaj(e) {
    const plik = e.target.files[0]
    if (plik === undefined) {
      return
    }

    const tekst = await plik.text()
    const kopia = odczytajDane(tekst)
    e.target.value = ''

    if (kopia === null) {
      setKomunikatBlad(true)
      setKomunikat(teksty.kopiaBlad)
      return
    }

    if (kopia.profil === null) {
      kopia.profil = dane.profil
    }
    onZmien(kopia)
    setKomunikatBlad(false)
    setKomunikat(teksty.kopiaWczytana)
  }

  function wyczysc() {
    const potwierdzone = window.confirm(teksty.potwierdzWyczysc)
    if (potwierdzone === true) {
      onZmien(wyczyscWszystko())
    }
  }

  let komunikatBox = null
  if (komunikat !== '') {
    let klasa = 'alert alert-success py-2 mt-3 mb-0'
    if (komunikatBlad === true) {
      klasa = 'alert alert-danger py-2 mt-3 mb-0'
    }
    komunikatBox = <div className={klasa}>{komunikat}</div>
  }

  let przyciskPl = 'btn btn-outline-primary'
  let przyciskEn = 'btn btn-outline-primary'
  if (dane.profil.jezykInterfejsu === 'en') {
    przyciskEn = 'btn btn-primary'
  } else {
    przyciskPl = 'btn btn-primary'
  }

  const bloki = [
    { tytul: teksty.blok1Tytul, tekst: teksty.blok1Tekst, ikona: '📝' },
    { tytul: teksty.blok2Tytul, tekst: teksty.blok2Tekst, ikona: '🧠' },
    { tytul: teksty.blok3Tytul, tekst: teksty.blok3Tekst, ikona: '🏆' },
  ]

  return (
    <div>
      <Naglowek tytul={teksty.oAplikacji} onWroc={null} />

      <div className="karta mb-3">
        <h2 className="h5">{teksty.hasloGlowne}</h2>
        <p className="mb-0">{teksty.opisGlowny}</p>
      </div>

      {bloki.map((blok) => (
        <div className="karta mb-2" key={blok.tytul}>
          <div className="fw-semibold">
            {blok.ikona} {blok.tytul}
          </div>
          <div className="text-secondary">{blok.tekst}</div>
        </div>
      ))}

      <div className="karta my-3">
        <h2 className="h6">{teksty.malaWersja}</h2>
        <p className="mb-1 fw-semibold">{teksty.autor}</p>
        <p className="mb-1">{teksty.stos}</p>
        <a href="https://github.com/Dima123S/VocCoach-School" target="_blank" rel="noreferrer">
          {teksty.kod}
        </a>
      </div>

      <div className="karta mb-3">
        <h2 className="h6">{teksty.jezykAplikacji}</h2>
        <div className="btn-group">
          <button type="button" className={przyciskPl} onClick={() => onZmienJezyk('pl')}>
            PL
          </button>
          <button type="button" className={przyciskEn} onClick={() => onZmienJezyk('en')}>
            EN
          </button>
        </div>
      </div>

      <div className="karta">
        <h2 className="h5">{teksty.kopiaZapasowa}</h2>
        <div className="alert alert-warning py-2">{teksty.ostrzezenie}</div>

        <button type="button" className="btn btn-primary btn-lg w-100 mb-2" onClick={pobierz}>
          {teksty.pobierzKopie}
        </button>

        <label htmlFor="plik-kopii" className="form-label">
          {teksty.wczytajKopie}
        </label>
        <input
          id="plik-kopii"
          type="file"
          accept="application/json,.json"
          className="form-control mb-3"
          onChange={wczytaj}
        />

        <button type="button" className="btn btn-outline-danger w-100" onClick={wyczysc}>
          {teksty.wyczyscWszystko}
        </button>

        {komunikatBox}
      </div>
    </div>
  )
}

export default About
