import { useState } from 'react'
import { pobierzTeksty } from './i18n.js'
import {
  dodajZestaw,
  pobierzJezykNauki,
  ustawJezykNauki,
  ustawProfil,
  wczytaj,
  zapisz,
} from './storage.js'
import NawigacjaDolna from './components/NawigacjaDolna.jsx'
import Start from './pages/Start.jsx'
import Home from './pages/Home.jsx'
import Practice from './pages/Practice.jsx'
import Quiz from './pages/Quiz.jsx'
import Words from './pages/Words.jsx'
import AddWord from './pages/AddWord.jsx'
import About from './pages/About.jsx'

function App() {
  const [dane, setDane] = useState(() => wczytaj())
  const [strona, setStrona] = useState('home')
  const [edytowaneId, setEdytowaneId] = useState(null)

  function zmienDane(noweDane) {
    zapisz(noweDane)
    setDane(noweDane)
  }

  function idzDo(nowaStrona) {
    setEdytowaneId(null)
    setStrona(nowaStrona)
  }

  function rozpocznij(imie, jezyk) {
    zmienDane(ustawProfil(dane, imie, jezyk))
    setStrona('home')
  }

  function zmienJezyk(jezyk) {
    zmienDane(ustawProfil(dane, dane.profil.imie, jezyk))
  }

  function dodajGotowyZestaw(jezyk) {
    zmienDane(dodajZestaw(dane, jezyk))
  }

  function zmienJezykNauki(jezyk) {
    zmienDane(ustawJezykNauki(dane, jezyk))
  }

  function edytujSlowo(id) {
    setEdytowaneId(id)
    setStrona('edycja')
  }

  if (dane.profil === null) {
    return <Start onStart={rozpocznij} />
  }

  const teksty = pobierzTeksty(dane.profil.jezykInterfejsu)
  const jezykNauki = pobierzJezykNauki(dane)

  let zawartosc = null
  if (strona === 'home') {
    zawartosc = (
      <Home
        dane={dane}
        teksty={teksty}
        jezykNauki={jezykNauki}
        onZmienJezykNauki={zmienJezykNauki}
        onIdz={idzDo}
        onDodajZestaw={dodajGotowyZestaw}
      />
    )
  }
  if (strona === 'cwicz') {
    zawartosc = (
      <Practice
        dane={dane}
        teksty={teksty}
        jezykNauki={jezykNauki}
        onZmien={zmienDane}
        onIdz={idzDo}
        onDodajZestaw={dodajGotowyZestaw}
      />
    )
  }
  if (strona === 'test') {
    zawartosc = (
      <Quiz
        dane={dane}
        teksty={teksty}
        jezykNauki={jezykNauki}
        onZmien={zmienDane}
        onIdz={idzDo}
        onDodajZestaw={dodajGotowyZestaw}
      />
    )
  }
  if (strona === 'slowka') {
    zawartosc = (
      <Words
        dane={dane}
        teksty={teksty}
        jezykNauki={jezykNauki}
        onZmienJezykNauki={zmienJezykNauki}
        onZmien={zmienDane}
        onDodaj={() => idzDo('dodaj')}
        onEdytuj={edytujSlowo}
      />
    )
  }
  if (strona === 'dodaj') {
    zawartosc = (
      <AddWord
        dane={dane}
        teksty={teksty}
        jezykNauki={jezykNauki}
        edytowane={null}
        onZmien={zmienDane}
        onGotowe={() => idzDo('slowka')}
      />
    )
  }
  if (strona === 'edycja') {
    const edytowane = dane.slowa.find((slowo) => slowo.id === edytowaneId)
    zawartosc = (
      <AddWord
        key={edytowaneId}
        dane={dane}
        teksty={teksty}
        jezykNauki={jezykNauki}
        edytowane={edytowane}
        onZmien={zmienDane}
        onGotowe={() => idzDo('slowka')}
      />
    )
  }
  if (strona === 'about') {
    zawartosc = (
      <About dane={dane} teksty={teksty} onZmien={zmienDane} onZmienJezyk={zmienJezyk} />
    )
  }

  let aktywna = strona
  if (strona === 'test') {
    aktywna = 'cwicz'
  }
  if (strona === 'dodaj' || strona === 'edycja') {
    aktywna = 'slowka'
  }

  return (
    <div>
      <div className="kolumna">{zawartosc}</div>
      <NawigacjaDolna teksty={teksty} aktywna={aktywna} onZmien={idzDo} />
    </div>
  )
}

export default App
