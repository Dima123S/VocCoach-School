import { useState } from 'react'
import { slowaJezyka, usunSlowo } from '../storage.js'
import { LIMIT_NAUCZONE } from '../practice.js'
import Naglowek from '../components/Naglowek.jsx'
import PasekPostepu from '../components/PasekPostepu.jsx'
import PrzelacznikJezyka from '../components/PrzelacznikJezyka.jsx'

function Words({ dane, teksty, jezykNauki, onZmienJezykNauki, onZmien, onDodaj, onEdytuj }) {
  const slowaWJezyku = slowaJezyka(dane, jezykNauki)
  const [zakladka, setZakladka] = useState('uczeSie')

  function usun(slowo) {
    const potwierdzone = window.confirm(teksty.potwierdzUsuniecie + ' ' + slowo.slowo)
    if (potwierdzone === true) {
      onZmien(usunSlowo(dane, slowo.id))
    }
  }

  let lista = []
  if (zakladka === 'uczeSie') {
    lista = slowaWJezyku.filter((slowo) => slowo.nauczoneData === null)
  } else {
    lista = slowaWJezyku.filter((slowo) => slowo.nauczoneData !== null)
  }

  let klasaUczeSie = 'nav-link'
  let klasaNauczone = 'nav-link'
  if (zakladka === 'uczeSie') {
    klasaUczeSie = 'nav-link active'
  } else {
    klasaNauczone = 'nav-link active'
  }

  let zawartosc = null
  if (lista.length === 0) {
    zawartosc = <p className="text-secondary text-center mt-4">{teksty.pustaLista}</p>
  } else {
    zawartosc = lista.map((slowo) => {
      let postep = slowo.poprawne
      if (postep > LIMIT_NAUCZONE) {
        postep = LIMIT_NAUCZONE
      }

      let opisBox = null
      if (slowo.opis !== '') {
        opisBox = <div className="small text-secondary mt-1">{slowo.opis}</div>
      }

      return (
        <div className="karta mb-2" key={slowo.id}>
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <div className="fw-semibold fs-5">{slowo.slowo}</div>
              <span className="etykieta-jezyka">{slowo.jezyk.toUpperCase()}</span>
              {opisBox}
            </div>
            <div className="d-flex gap-1">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => onEdytuj(slowo.id)}
              >
                {teksty.edytuj}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => usun(slowo)}
              >
                {teksty.usun}
              </button>
            </div>
          </div>
          <div className="d-flex align-items-center gap-2 mt-2">
            <span className="small text-secondary">
              {postep}/{LIMIT_NAUCZONE}
            </span>
            <div className="flex-grow-1">
              <PasekPostepu wartosc={postep} maksimum={LIMIT_NAUCZONE} klasa="pasek-slowa" />
            </div>
          </div>
        </div>
      )
    })
  }

  return (
    <div>
      <Naglowek tytul={teksty.slowka} onWroc={null} />
      <PrzelacznikJezyka teksty={teksty} jezyk={jezykNauki} onZmien={onZmienJezykNauki} />

      <ul className="nav nav-tabs nav-fill mb-3">
        <li className="nav-item">
          <button type="button" className={klasaUczeSie} onClick={() => setZakladka('uczeSie')}>
            {teksty.zakladkaUczeSie}
          </button>
        </li>
        <li className="nav-item">
          <button type="button" className={klasaNauczone} onClick={() => setZakladka('nauczone')}>
            {teksty.zakladkaNauczone}
          </button>
        </li>
      </ul>

      {zawartosc}

      <button type="button" className="przycisk-plus" onClick={onDodaj} aria-label="+">
        +
      </button>
    </div>
  )
}

export default Words
