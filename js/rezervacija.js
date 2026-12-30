// SLUČAJ KORIŠĆENJA: "Rezerviše termin"
// Korisnička priča: Kao član teretane, želim da rezervišem mesto na treningu
// preko sajta, kako ne bih morao da zovem recepciju.

const forma = document.querySelector("#forma-rezervacija");
const izborTreninga = document.querySelector("#trening");
const potvrda = document.querySelector("#potvrda");


// 1. Padajuća lista treninga se puni iz niza (isti podaci kao na strani Treninzi)
treninzi.forEach((t) => {
  izborTreninga.innerHTML += `<option value="${t.id}">${t.naziv} (${t.dan}, ${t.vreme})</option>`;
});
// console.log(izborTreninga.options.length);   // provera: 9 opcija (prazna + 8 treninga)


// 7. Klik na "Rezerviši" - ceo BPMN proces
forma.addEventListener("submit", (e) => {
  e.preventDefault();               // ne šalji formu i ne osvežavaj stranicu
  // console.log("Klik na Rezerviši");   // provera: da li slušalac radi
  potvrda.textContent = "";
});
