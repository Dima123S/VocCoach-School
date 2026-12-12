import ZestawyStartowe from './ZestawyStartowe.jsx'

function BrakSlow({ teksty, jezyk, liczbaSlow, onDodajSlowo, onDodajZestaw }) {
  let komunikat = teksty.wszystkoNauczone
  if (liczbaSlow === 0) {
    komunikat = teksty.brakSlow
  }

  return (
    <div className="karta">
      <p>{komunikat}</p>
      <button type="button" className="btn btn-primary btn-lg w-100 mb-2" onClick={onDodajSlowo}>
        {teksty.dodajSlowo}
      </button>
      <ZestawyStartowe teksty={teksty} jezyk={jezyk} onDodajZestaw={onDodajZestaw} />
    </div>
  )
}

export default BrakSlow
