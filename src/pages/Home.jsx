import { liczbaOdpowiedziDzisiaj, slowaJezyka } from '../storage.js'
import ZestawyStartowe from '../components/ZestawyStartowe.jsx'
import PrzelacznikJezyka from '../components/PrzelacznikJezyka.jsx'

function Home({ dane, teksty, jezykNauki, onZmienJezykNauki, onIdz, onDodajZestaw }) {
  const slowa = slowaJezyka(dane, jezykNauki)
  const uczeSie = slowa.filter((slowo) => slowo.nauczoneData === null).length
  const nauczone = slowa.filter((slowo) => slowo.nauczoneData !== null).length
  const dzis = liczbaOdpowiedziDzisiaj(dane)

  const statystyki = [
    { nazwa: teksty.uczeSie, liczba: uczeSie, ikona: '📘' },
    { nazwa: teksty.nauczone, liczba: nauczone, ikona: '🏆' },
    { nazwa: teksty.dzis, liczba: dzis, ikona: '📅' },
  ]

  let przyciski = null
  if (slowa.length === 0) {
    przyciski = (
      <div className="karta">
        <p>{teksty.brakSlow}</p>
        <button
          type="button"
          className="btn btn-primary btn-lg w-100 mb-2"
          onClick={() => onIdz('dodaj')}
        >
          {teksty.dodajSlowo}
        </button>
        <ZestawyStartowe teksty={teksty} jezyk={jezykNauki} onDodajZestaw={onDodajZestaw} />
      </div>
    )
  } else {
    przyciski = (
      <div>
        <button
          type="button"
          className="btn btn-primary btn-lg w-100 mb-2"
          onClick={() => onIdz('cwicz')}
        >
          {teksty.cwicz}
        </button>
        <button
          type="button"
          className="btn btn-outline-primary btn-lg w-100 mb-2"
          onClick={() => onIdz('test')}
        >
          {teksty.latwyTest}
        </button>
        <button
          type="button"
          className="btn btn-outline-primary btn-lg w-100 mb-2"
          onClick={() => onIdz('dodaj')}
        >
          {teksty.dodajSlowo}
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary btn-lg w-100"
          onClick={() => onIdz('slowka')}
        >
          {teksty.nawigacjaSlowka}
        </button>
      </div>
    )
  }

  return (
    <div>
      <p className="fw-semibold mb-3">🎓 VocCoach School</p>

      <h1 className="h3">
        {teksty.czesc}, {dane.profil.imie}! 👋
      </h1>
      <p className="text-secondary">{teksty.podtytul}</p>

      <PrzelacznikJezyka teksty={teksty} jezyk={jezykNauki} onZmien={onZmienJezykNauki} />

      <div className="row g-2 mb-3">
        {statystyki.map((statystyka) => (
          <div className="col-4" key={statystyka.nazwa}>
            <div className="karta text-center px-2">
              <div>{statystyka.ikona}</div>
              <div className="small fw-semibold">{statystyka.nazwa}</div>
              <div className="liczba-statystyki">{statystyka.liczba}</div>
            </div>
          </div>
        ))}
      </div>

      {przyciski}
    </div>
  )
}

export default Home
