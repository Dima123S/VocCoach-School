function ZestawyStartowe({ teksty, onDodajZestaw }) {
  return (
    <div>
      <button
        type="button"
        className="btn btn-outline-primary btn-lg w-100 mb-2"
        onClick={() => onDodajZestaw('en')}
      >
        {teksty.zestawEn}
      </button>
      <button
        type="button"
        className="btn btn-outline-primary btn-lg w-100"
        onClick={() => onDodajZestaw('pl')}
      >
        {teksty.zestawPl}
      </button>
    </div>
  )
}

export default ZestawyStartowe
