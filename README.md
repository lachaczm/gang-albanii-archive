# Gang Albanii — archiwum / archive

Nieoficjalna, faktograficzna strona o polskiej grupie Gang Albanii (2014–2017).
An unofficial, fact-based archive of the Polish group Gang Albanii (2014–2017).

## Podgląd lokalny / Local preview

Strona to czysty HTML, CSS i JavaScript — bez budowania.

1. Otwórz `index.html` w przeglądarce (wersja polska).
2. Wersja angielska: `en/index.html`.

Opcjonalnie serwer lokalny:

```powershell
# Python 3
python -m http.server 8080
# → http://localhost:8080
```

## Struktura / Structure

```
gang-albanii-site/
├── index.html          # PL: strona główna
├── zespol.html         # PL: historia i skład
├── dyskografia.html    # PL: albumy, tracklisty, single
├── media.html          # PL: teledyski, Spotify
├── zrodla.html         # PL: bibliografia, credits, disclaimer
├── en/                 # EN: lustrzane wersje stron
├── assets/css/styles.css
├── assets/js/theme.js  # motyw przed pierwszym renderowaniem
├── assets/js/main.js   # menu, leniwe embedy, rok w stopce
└── assets/img/         # okładki, orzeł, favicon
```

## Motywy / Themes

Trzy motywy przełączane w nagłówku, zapisywane w `localStorage`:

- `glass` — Apple Liquid Glass (domyślny),
- `material` — Material You,
- `balkan` — czerń, czerwień i orzeł.

Motyw ustawiany jest atrybutem `data-theme` na `<html>`.

## Wdrożenie / Deployment

Wgraj całą zawartość katalogu `gang-albanii-site/` na dowolny hosting statyczny
(GitHub Pages, Netlify, Cloudflare Pages). Nie wymaga konfiguracji.

## Zastrzeżenia / Disclaimer

Strona nieoficjalna, niepowiązana z zespołem ani Step Records. Prawa do nazw,
tytułów i okładek należą do ich właścicieli. Twórczość zespołu zawiera treści
dla dorosłych (18+); strona opisuje ją faktograficznie, bez cytowania tekstów.
