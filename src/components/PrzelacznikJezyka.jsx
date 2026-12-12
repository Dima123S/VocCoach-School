function PrzelacznikJezyka({ teksty, jezyk, onZmien }) {
  let klasaEn = 'btn btn-outline-primary'
  let klasaPl = 'btn btn-outline-primary'
  if (jezyk === 'en') {
    klasaEn = 'btn btn-primary'
  } else {
    klasaPl = 'btn btn-primary'
  }

  return (
    <div className="d-flex align-items-center gap-2 mb-3">
      <span className="small text-secondary">{teksty.jezykNauki}</span>
      <div className="btn-group">
        <button type="button" className={klasaEn} onClick={() => onZmien('en')}>
          EN
        </button>
        <button type="button" className={klasaPl} onClick={() => onZmien('pl')}>
          PL
        </button>
      </div>
    </div>
  )
}

export default PrzelacznikJezyka
