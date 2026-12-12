import { useState } from 'react'
import { dodajOdpowiedzDzisiaj, slowaJezyka } from '../storage.js'
import { DLUGOSC_SESJI, wybierzOpcje, wybierzSlowo, zamienNaLuke } from '../practice.js'
import Naglowek from '../components/Naglowek.jsx'
import PasekPostepu from '../components/PasekPostepu.jsx'
import Ocena from '../components/Ocena.jsx'
import BrakSlow from '../components/BrakSlow.jsx'
import PodsumowanieSesji from '../components/PodsumowanieSesji.jsx'
import Kontekst from '../components/Kontekst.jsx'

function Quiz({ dane, teksty, jezykNauki, onZmien, onIdz, onDodajZestaw }) {
  const slowaWJezyku = slowaJezyka(dane, jezykNauki)

  function utworzZadanie(poprzednieId) {
    const wylosowane = wybierzSlowo(slowaWJezyku, poprzednieId)
    if (wylosowane === null) {
      return null
    }
    return { slowoId: wylosowane.id, opcje: wybierzOpcje(wylosowane, dane.slowa) }
  }

  const [zadanie, setZadanie] = useState(() => utworzZadanie(null))
  const [numerPytania, setNumerPytania] = useState(1)
  const [poprawneWSesji, setPoprawneWSesji] = useState(0)
  const [wybrana, setWybrana] = useState('')
  const [koniec, setKoniec] = useState(false)

  function zacznijOdNowa() {
    let poprzednieId = null
    if (zadanie !== null) {
      poprzednieId = zadanie.slowoId
    }
    setZadanie(utworzZadanie(poprzednieId))
    setNumerPytania(1)
    setPoprawneWSesji(0)
    setWybrana('')
    setKoniec(false)
  }

  if (zadanie === null) {
    return (
      <div>
        <Naglowek tytul={teksty.latwyTest} onWroc={() => onIdz('home')} />
        <BrakSlow
          teksty={teksty}
          jezyk={jezykNauki}
          liczbaSlow={slowaWJezyku.length}
          onDodajSlowo={() => onIdz('dodaj')}
          onDodajZestaw={onDodajZestaw}
        />
      </div>
    )
  }

  if (koniec === true) {
    return (
      <div>
        <Naglowek tytul={teksty.latwyTest} onWroc={() => onIdz('home')} />
        <PodsumowanieSesji
          teksty={teksty}
          poprawne={poprawneWSesji}
          onJeszczeRaz={zacznijOdNowa}
          onHome={() => onIdz('home')}
        />
      </div>
    )
  }

  const slowo = dane.slowa.find((element) => element.id === zadanie.slowoId)

  function wybierzOdpowiedz(opcja) {
    if (wybrana !== '') {
      return
    }
    setWybrana(opcja)
    if (opcja === slowo.slowo) {
      setPoprawneWSesji(poprawneWSesji + 1)
    }
    onZmien(dodajOdpowiedzDzisiaj(dane))
  }

  function dalej() {
    const kolejne = utworzZadanie(slowo.id)
    if (numerPytania >= DLUGOSC_SESJI || kolejne === null) {
      setKoniec(true)
      return
    }
    setZadanie(kolejne)
    setNumerPytania(numerPytania + 1)
    setWybrana('')
  }

  let zrobione = numerPytania - 1
  if (wybrana !== '') {
    zrobione = numerPytania
  }

  let wynik = ''
  if (wybrana !== '') {
    if (wybrana === slowo.slowo) {
      wynik = 'dobrze'
    } else {
      wynik = 'zle'
    }
  }

  let przyciskDalej = null
  if (wybrana !== '') {
    przyciskDalej = (
      <button type="button" className="btn btn-primary btn-lg w-100" onClick={dalej}>
        {teksty.dalej} →
      </button>
    )
  }

  return (
    <div>
      <Naglowek tytul={teksty.latwyTest} onWroc={() => onIdz('home')} />
      <PasekPostepu wartosc={zrobione} maksimum={DLUGOSC_SESJI} klasa="pasek-sesji" />

      <div className="karta">
        <div className="d-flex justify-content-between mb-3">
          <h2 className="h6 mb-0">
            {teksty.wybierzPoprawneSlowo}{' '}
            <span className="etykieta-jezyka">{jezykNauki.toUpperCase()}</span>
          </h2>
          <span className="small text-secondary">
            {teksty.pytanie} {numerPytania}/{DLUGOSC_SESJI}
          </span>
        </div>

        <p className="zdanie-z-luka">{zamienNaLuke(slowo.zdanie, slowo.slowo)}</p>

        <Kontekst teksty={teksty} opis={slowo.opis} />

        {zadanie.opcje.map((opcja) => {
          let klasa = 'form-check opcja-testu'
          if (wybrana !== '' && opcja === slowo.slowo) {
            klasa = 'form-check opcja-testu opcja-dobra'
          }
          if (wybrana !== '' && opcja === wybrana && opcja !== slowo.slowo) {
            klasa = 'form-check opcja-testu opcja-zla'
          }
          return (
            <div className={klasa} key={numerPytania + opcja}>
              <input
                id={'opcja-' + opcja}
                type="radio"
                name="opcja"
                className="form-check-input"
                checked={wybrana === opcja}
                disabled={wybrana !== ''}
                onChange={() => wybierzOdpowiedz(opcja)}
              />
              <label htmlFor={'opcja-' + opcja} className="form-check-label stretched-link">
                {opcja}
              </label>
            </div>
          )
        })}

        <div className="mt-3">
          <Ocena teksty={teksty} wynik={wynik} slowo={slowo.slowo} nauczoneTeraz={false} />
          {przyciskDalej}
        </div>
      </div>
    </div>
  )
}

export default Quiz
