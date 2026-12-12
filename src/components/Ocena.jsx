function Ocena({ teksty, wynik, slowo, nauczoneTeraz }) {
  if (wynik === '') {
    return null
  }

  let klasa = 'alert alert-success py-2'
  let tekst = teksty.dobrze
  if (wynik === 'ogonki') {
    tekst = teksty.dobrze + ' ' + teksty.uwagaOgonki + ': ' + slowo
  }
  if (wynik === 'zle') {
    klasa = 'alert alert-danger py-2'
    tekst = teksty.zle + ' ' + teksty.poprawnie + ' ' + slowo
  }

  let nauczoneBox = null
  if (nauczoneTeraz === true) {
    nauczoneBox = <div className="fw-semibold mt-1">🎉 {teksty.nauczoneKomunikat}</div>
  }

  return (
    <div className={klasa} role="alert">
      {tekst}
      {nauczoneBox}
    </div>
  )
}

export default Ocena
