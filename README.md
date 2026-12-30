# Teretana Puls

Veb-sajt teretane Puls, primer projekta iz predmeta Uvod u inženjerstvo informacionih sistema (UUIIS), 2026/2027.

**Sajt:** https://sarakijanovic.github.io/teretana-puls-uuiis-vezbe/

## Šta sajt radi
- prikazuje grupne treninge iz JavaScript niza objekata
- filtrira treninge po kategoriji
- pretražuje treninge po nazivu i imenu trenera
- omogućava rezervaciju termina preko forme, sa proverom podataka
- čuva rezervacije u pregledaču (localStorage) i prikazuje ih u listi "Moje rezervacije"
- omogućava otkazivanje rezervacije

## Slučajevi korišćenja
| Slučaj korišćenja | Stranica | Fajl |
| --- | --- | --- |
| Pregleda treninge | treninzi.html | js/treninzi.js |
| Pretražuje treninge | treninzi.html | js/treninzi.js |
| Rezerviše termin | rezervacija.html | js/rezervacija.js |
| Otkazuje rezervaciju | rezervacija.html | js/rezervacija.js |

## Struktura projekta
- `index.html`, `treninzi.html`, `treneri.html`, `rezervacija.html` - stranice sajta
- `css/style.css` - stilovi za sve strane
- `js/podaci.js` - podaci o treninzima (niz objekata)
- `js/treninzi.js` - prikaz, filter i pretraga treninga
- `js/rezervacija.js` - provera forme, rezervacija i otkazivanje

## Pokretanje
Otvoriti `index.html` u pregledaču, ili otvoriti link do sajta iznad.

## Tehnologije
HTML, CSS, JavaScript

## Autor
Sara Kijanović