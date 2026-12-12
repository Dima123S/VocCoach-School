function PasekPostepu({ wartosc, maksimum, klasa }) {
  let procent = 0
  if (maksimum > 0) {
    procent = Math.round((wartosc / maksimum) * 100)
  }
  if (procent > 100) {
    procent = 100
  }

  return (
    <div className={'progress ' + klasa}>
      <div
        className="progress-bar"
        role="progressbar"
        style={{ width: procent + '%' }}
        aria-valuenow={wartosc}
        aria-valuemin="0"
        aria-valuemax={maksimum}
      ></div>
    </div>
  )
}

export default PasekPostepu
