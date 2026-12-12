import { DLUGOSC_SESJI } from '../practice.js'

function PodsumowanieSesji({ teksty, poprawne, onJeszczeRaz, onHome }) {
  return (
    <div className="karta text-center">
      <h2 className="h4 mb-3">{teksty.koniecSesji} 🎉</h2>
      <p className="fs-5">
        {teksty.poprawnychOdpowiedzi} {poprawne} / {DLUGOSC_SESJI}
      </p>
      <button type="button" className="btn btn-primary btn-lg w-100 mb-2" onClick={onJeszczeRaz}>
        {teksty.jeszczeRaz}
      </button>
      <button type="button" className="btn btn-outline-primary btn-lg w-100" onClick={onHome}>
        {teksty.wrocDoHome}
      </button>
    </div>
  )
}

export default PodsumowanieSesji
