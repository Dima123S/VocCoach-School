function Kontekst({ teksty, opis }) {
  if (opis === undefined || opis === null || opis.trim() === '') {
    return null
  }

  return (
    <div className="kontekst-box mb-3">
      <div className="small text-secondary fw-semibold mb-1">{teksty.kontekst}</div>
      <div>{opis}</div>
    </div>
  )
}

export default Kontekst
