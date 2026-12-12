function ZestawyStartowe({ teksty, jezyk, onDodajZestaw }) {
  let tekstPrzycisku = teksty.zestawEn
  if (jezyk === 'pl') {
    tekstPrzycisku = teksty.zestawPl
  }

  return (
    <button
      type="button"
      className="btn btn-outline-primary btn-lg w-100"
      onClick={() => onDodajZestaw(jezyk)}
    >
      {tekstPrzycisku}
    </button>
  )
}

export default ZestawyStartowe
