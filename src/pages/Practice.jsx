import { useState } from 'react'
import { slowaJezyka, zapiszOdpowiedz } from '../storage.js'
import {
  DLUGOSC_SESJI,
  LIMIT_NAUCZONE,
  sprawdzOdpowiedz,
  wybierzSlowo,
  zamienNaLuke,
} from '../practice.js'
import Naglowek from '../components/Naglowek.jsx'
import PasekPostepu from '../components/PasekPostepu.jsx'
import Ocena from '../components/Ocena.jsx'
import BrakSlow from '../components/BrakSlow.jsx'
import PodsumowanieSesji from '../components/PodsumowanieSesji.jsx'
import Kontekst from '../components/Kontekst.jsx'

function Practice({ dane, teksty, jezykNauki, onZmien, onIdz, onDodajZestaw }) {
  const slowaWJezyku = slowaJezyka(dane, jezykNauki)

  function losujId(poprzednieId) {
    const wylosowane = wybierzSlowo(slowaWJezyku, poprzednieId)
    if (wylosowane === null) {
      return null
    }
    return wylosowane.id
  }

  const [slowoId, setSlowoId] = useState(() => losujId(null))
  const [numerPytania, setNumerPytania] = useState(1)
  const [poprawneWSesji, setPoprawneWSesji] = useState(0)
  const [odpowiedz, setOdpowiedz] = useState('')
  const [wynik, setWynik] = useState('')
  const [nauczoneTeraz, setNauczoneTeraz] = useState(false)
  const [koniec, setKoniec] = useState(false)

  function zacznijOdNowa() {
    setSlowoId(losujId(slowoId))
    setNumerPytania(1)
    setPoprawneWSesji(0)
    setOdpowiedz('')
    setWynik('')
    setNauczoneTeraz(false)
    setKoniec(false)
  }

  if (slowoId === null) {
    return (
      <div>
        <Naglowek tytul={teksty.cwicz} onWroc={() => onIdz('home')} />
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
        <Naglowek tytul={teksty.cwicz} onWroc={() => onIdz('home')} />
        <PodsumowanieSesji
          teksty={teksty}
          poprawne={poprawneWSesji}
          onJeszczeRaz={zacznijOdNowa}
          onHome={() => onIdz('home')}
        />
      </div>
    )
  }

  const slowo = dane.slowa.find((element) => element.id === slowoId)

  function sprawdz() {
    if (odpowiedz.trim() === '') {
      return
    }

    const ocena = sprawdzOdpowiedz(odpowiedz, slowo.slowo)
    let poprawnie = false
    if (ocena !== 'zle') {
      poprawnie = true
    }

    if (poprawnie === true && slowo.poprawne + 1 === LIMIT_NAUCZONE) {
      setNauczoneTeraz(true)
    }
    if (poprawnie === true) {
      setPoprawneWSesji(poprawneWSesji + 1)
    }

    setWynik(ocena)
    onZmien(zapiszOdpowiedz(dane, slowo.id, poprawnie))
  }

  function dalej() {
    const kolejneId = losujId(slowo.id)
    if (numerPytania >= DLUGOSC_SESJI || kolejneId === null) {
      setKoniec(true)
      return
    }
    setSlowoId(kolejneId)
    setNumerPytania(numerPytania + 1)
    setOdpowiedz('')
    setWynik('')
    setNauczoneTeraz(false)
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (wynik === '') {
      sprawdz()
    } else {
      dalej()
    }
  }

  let zrobione = numerPytania - 1
  if (wynik !== '') {
    zrobione = numerPytania
  }

  let tekstPrzycisku = teksty.sprawdz
  if (wynik !== '') {
    tekstPrzycisku = teksty.dalej + ' →'
  }

  return (
    <div>
      <Naglowek tytul={teksty.cwicz} onWroc={() => onIdz('home')} />
      <PasekPostepu wartosc={zrobione} maksimum={DLUGOSC_SESJI} klasa="pasek-sesji" />

      <form key={numerPytania} className="karta" onSubmit={handleSubmit}>
        <div className="d-flex justify-content-between mb-3">
          <h2 className="h6 mb-0">
            {teksty.uzupelnijZdanie} <span className="etykieta-jezyka">{jezykNauki.toUpperCase()}</span>
          </h2>
          <span className="small text-secondary">
            {teksty.pytanie} {numerPytania}/{DLUGOSC_SESJI}
          </span>
        </div>

        <p className="zdanie-z-luka">{zamienNaLuke(slowo.zdanie, slowo.slowo)}</p>

        <Kontekst teksty={teksty} opis={slowo.opis} />

        <input
          className="form-control form-control-lg mb-3"
          placeholder={teksty.placeholderOdpowiedz}
          value={odpowiedz}
          onChange={(e) => setOdpowiedz(e.target.value)}
          readOnly={wynik !== ''}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck="false"
        />

        <Ocena teksty={teksty} wynik={wynik} slowo={slowo.slowo} nauczoneTeraz={nauczoneTeraz} />

        <button type="submit" className="btn btn-primary btn-lg w-100">
          {tekstPrzycisku}
        </button>
      </form>
    </div>
  )
}

export default Practice
