function NawigacjaDolna({ teksty, aktywna, onZmien }) {
  const pozycje = [
    { klucz: 'home', ikona: '🏠', nazwa: teksty.nawigacjaHome },
    { klucz: 'cwicz', ikona: '✏️', nazwa: teksty.nawigacjaCwicz },
    { klucz: 'slowka', ikona: '📖', nazwa: teksty.nawigacjaSlowka },
    { klucz: 'about', ikona: 'ℹ️', nazwa: teksty.nawigacjaOAplikacji },
  ]

  return (
    <nav className="dolna-nawigacja">
      <div className="dolna-nawigacja-wnetrze">
        {pozycje.map((pozycja) => {
          let klasa = 'pozycja-nawigacji'
          if (pozycja.klucz === aktywna) {
            klasa = 'pozycja-nawigacji aktywna'
          }
          return (
            <button
              key={pozycja.klucz}
              type="button"
              className={klasa}
              onClick={() => onZmien(pozycja.klucz)}
            >
              <span className="ikona-nawigacji">{pozycja.ikona}</span>
              {pozycja.nazwa}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default NawigacjaDolna
