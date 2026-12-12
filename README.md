# VocCoach School

Mała aplikacja do nauki słówek angielskich i polskich. Projekt szkolny, uproszczona wersja większego VocCoach.

**Autor:** Dmytro Sytnyk

## Główna idea

Słówka uczymy się w zdaniach, a nie z suchych list. Każde słowo ma własne zdanie, w którym jest ukryte w luce. Uczeń wpisuje je z pamięci, zamiast tylko czytać „słowo — tłumaczenie”. Po 10 poprawnych odpowiedziach słowo jest nauczone.

## Funkcje

- ekran startowy z pytaniem o imię i przełącznikiem języka aplikacji (polski / angielski),
- dodawanie, edycja i usuwanie słówek (angielskich i polskich) wraz ze zdaniem,
- przycisk „Znajdź przykład”, który pobiera przykładowe zdania z internetu (dictionaryapi.dev dla angielskiego, Wiktionary dla polskiego),
- tryb „Ćwicz”: wpisywanie brakującego słowa w zdaniu (uwaga na ogonki),
- tryb „Łatwy test”: wybór poprawnego słowa spośród trzech,
- gotowe zestawy startowe: 20 słów angielskich i 20 polskich,
- statystyki na stronie głównej (Uczę się / Nauczone / Dziś),
- kopia zapasowa: pobranie i wczytanie pliku JSON,
- dane zapisane tylko w przeglądarce (localStorage), bez serwera i bez logowania.

## Technologie

React, Vite, Bootstrap 5, localStorage.

## Uruchomienie

```
npm install
npm run dev
```

Budowanie wersji produkcyjnej:

```
npm run build
```

## Wdrożenie na Render (Static Site)

1. Wrzuć projekt na GitHuba.
2. W Render wybierz New, potem Static Site i połącz repozytorium.
3. Build Command: `npm ci && npm run build`
4. Publish Directory: `dist`

Aplikacja nie używa routera, więc nie trzeba dodawać żadnych reguł przekierowań.
