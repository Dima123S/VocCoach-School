import { useState } from 'react'
import { dodajSlowo, ustawJezykNauki, zmienSlowo } from '../storage.js'
import { zawieraSlowo } from '../practice.js'
import { znajdzPrzyklady } from '../examples.js'
import Naglowek from '../components/Naglowek.jsx'

function AddWord({ dane, teksty, jezykNauki, edytowane, onZmien, onGotowe }) {
  let poczatkoweSlowo = ''
  let poczatkowyJezyk = jezykNauki
  let poczatkoweZdanie = ''
  let poczatkowyOpis = ''
  let tytul = teksty.dodajSlowo
  if (edytowane !== null) {
    poczatkoweSlowo = edytowane.slowo
    poczatkowyJezyk = edytowane.jezyk
    poczatkoweZdanie = edytowane.zdanie
    poczatkowyOpis = edytowane.opis
    tytul = teksty.edytujSlowo
  }

  const [jezyk, setJezyk] = useState(poczatkowyJezyk)
  const [slowo, setSlowo] = useState(poczatkoweSlowo)
  const [opis, setOpis] = useState(poczatkowyOpis)
  const [zdanie, setZdanie] = useState(poczatkoweZdanie)
  const [przyklady, setPrzyklady] = useState([])
  const [szukanie, setSzukanie] = useState(false)
  const [komunikatPrzykladow, setKomunikatPrzykladow] = useState('')
  const [blad, setBlad] = useState('')

  async function szukajPrzykladow() {
    if (slowo.trim() === '') {
      setKomunikatPrzykladow(teksty.najpierwSlowo)
      return
    }

    setSzukanie(true)
    setKomunikatPrzykladow('')
    setPrzyklady([])

    try {
      const wynik = await znajdzPrzyklady(slowo, jezyk)
      if (wynik.przyklady.length === 0) {
        setKomunikatPrzykladow(teksty.brakPrzykladow)
      }
      setPrzyklady(wynik.przyklady)
      if (opis.trim() === '' && wynik.opis !== '') {
        setOpis(wynik.opis)
      }
    } catch {
      setKomunikatPrzykladow(teksty.bladSieci)
    }

    setSzukanie(false)
  }

  function wybierzPrzyklad(przyklad) {
    setZdanie(przyklad.zdanie)
    if (przyklad.forma !== '') {
      setSlowo(przyklad.forma)
    }
    setBlad('')
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (slowo.trim() === '') {
      setBlad(teksty.bladPusteSlowo)
      return
    }
    if (opis.trim() === '') {
      setBlad(teksty.bladPustyOpis)
      return
    }
    if (zdanie.trim() === '') {
      setBlad(teksty.bladPusteZdanie)
      return
    }
    if (zawieraSlowo(zdanie, slowo) === false) {
      setBlad(teksty.bladZdanieBezSlowa)
      return
    }

    if (edytowane === null) {
      onZmien(
        ustawJezykNauki(dodajSlowo(dane, slowo.trim(), jezyk, zdanie.trim(), opis.trim()), jezyk),
      )
    } else {
      onZmien(
        ustawJezykNauki(
          zmienSlowo(dane, edytowane.id, slowo.trim(), jezyk, zdanie.trim(), opis.trim()),
          jezyk,
        ),
      )
    }
    onGotowe()
  }

  let przyciskEn = 'btn btn-outline-primary'
  let przyciskPl = 'btn btn-outline-primary'
  if (jezyk === 'en') {
    przyciskEn = 'btn btn-primary'
  } else {
    przyciskPl = 'btn btn-primary'
  }

  let tekstPrzycisku = teksty.znajdzPrzyklad
  if (szukanie === true) {
    tekstPrzycisku = teksty.szukam
  }

  let komunikatBox = null
  if (komunikatPrzykladow !== '') {
    komunikatBox = <div className="alert alert-secondary py-2">{komunikatPrzykladow}</div>
  }

  let listaPrzykladow = null
  if (przyklady.length > 0) {
    listaPrzykladow = (
      <div className="mb-3">
        <div className="form-text mb-1">{teksty.wybierzPrzyklad}</div>
        <div className="list-group">
          {przyklady.map((przyklad) => {
            let klasa = 'list-group-item list-group-item-action'
            if (przyklad.zdanie === zdanie) {
              klasa = 'list-group-item list-group-item-action active'
            }
            return (
              <button
                key={przyklad.zdanie}
                type="button"
                className={klasa}
                onClick={() => wybierzPrzyklad(przyklad)}
              >
                {przyklad.zdanie}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  let bladBox = null
  if (blad !== '') {
    bladBox = (
      <div className="alert alert-danger py-2" role="alert">
        {blad}
      </div>
    )
  }

  return (
    <div>
      <Naglowek tytul={tytul} onWroc={onGotowe} />

      <form className="karta" onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <span className="form-label d-block">{teksty.jezykSlowa}</span>
          <div className="btn-group">
            <button type="button" className={przyciskEn} onClick={() => setJezyk('en')}>
              EN
            </button>
            <button type="button" className={przyciskPl} onClick={() => setJezyk('pl')}>
              PL
            </button>
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="slowo" className="form-label">
            {teksty.slowo}
          </label>
          <input
            id="slowo"
            className="form-control form-control-lg"
            value={slowo}
            onChange={(e) => setSlowo(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="opis" className="form-label">
            {teksty.opis}
          </label>
          <input
            id="opis"
            className="form-control"
            placeholder={teksty.placeholderOpis}
            value={opis}
            onChange={(e) => setOpis(e.target.value)}
          />
          <div className="form-text">{teksty.podpowiedzOpis}</div>
        </div>

        <button
          type="button"
          className="btn btn-outline-primary w-100 mb-3"
          onClick={szukajPrzykladow}
          disabled={szukanie}
        >
          {tekstPrzycisku}
        </button>

        {komunikatBox}
        {listaPrzykladow}

        <div className="mb-3">
          <label htmlFor="zdanie" className="form-label">
            {teksty.zdanie}
          </label>
          <textarea
            id="zdanie"
            className="form-control"
            rows="3"
            value={zdanie}
            onChange={(e) => setZdanie(e.target.value)}
          />
        </div>

        {bladBox}

        <button type="submit" className="btn btn-primary btn-lg w-100">
          {teksty.zapisz}
        </button>
      </form>
    </div>
  )
}

export default AddWord
