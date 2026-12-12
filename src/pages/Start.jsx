import { useState } from 'react'
import { pobierzTeksty } from '../i18n.js'

function Start({ onStart }) {
  const [imie, setImie] = useState('')
  const [jezyk, setJezyk] = useState('pl')
  const [blad, setBlad] = useState('')

  const teksty = pobierzTeksty(jezyk)

  function handleSubmit(e) {
    e.preventDefault()

    if (imie.trim() === '') {
      setBlad(teksty.bladImie)
      return
    }

    onStart(imie.trim(), jezyk)
  }

  let imieClass = 'form-control form-control-lg'
  let bladBox = null
  if (blad !== '') {
    imieClass = 'form-control form-control-lg is-invalid'
    bladBox = <div className="invalid-feedback">{blad}</div>
  }

  let przyciskPl = 'btn btn-outline-primary'
  let przyciskEn = 'btn btn-outline-primary'
  if (jezyk === 'pl') {
    przyciskPl = 'btn btn-primary'
  } else {
    przyciskEn = 'btn btn-primary'
  }

  return (
    <div className="kolumna">
      <div className="text-center mt-4 mb-4">
        <div style={{ fontSize: '3rem' }}>🎓</div>
        <h1 className="h2">VocCoach School</h1>
        <p className="text-secondary">{teksty.haslo}</p>
      </div>

      <form className="karta" onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="imie" className="form-label">
            {teksty.pytanieImie}
          </label>
          <input
            id="imie"
            className={imieClass}
            placeholder={teksty.placeholderImie}
            value={imie}
            onChange={(e) => setImie(e.target.value)}
            autoFocus
          />
          {bladBox}
        </div>

        <div className="mb-3">
          <span className="form-label d-block">{teksty.jezykAplikacji}</span>
          <div className="btn-group">
            <button type="button" className={przyciskPl} onClick={() => setJezyk('pl')}>
              PL
            </button>
            <button type="button" className={przyciskEn} onClick={() => setJezyk('en')}>
              EN
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg w-100">
          {teksty.zaczynamy}
        </button>
      </form>
    </div>
  )
}

export default Start
