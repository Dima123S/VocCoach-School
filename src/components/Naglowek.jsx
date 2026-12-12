function Naglowek({ tytul, onWroc }) {
  let przyciskWroc = null
  if (onWroc !== null) {
    przyciskWroc = (
      <button type="button" className="przycisk-powrotu" onClick={onWroc} aria-label="←">
        ←
      </button>
    )
  }

  return (
    <div className="naglowek">
      {przyciskWroc}
      <h1 className="naglowek-tytul">{tytul}</h1>
    </div>
  )
}

export default Naglowek
