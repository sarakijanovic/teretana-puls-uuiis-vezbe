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


// 2. Prikaz greške pored polja (prazna poruka = nema greške)
function prikaziGresku(polje, poruka) {
  polje.nextElementSibling.textContent = poruka;   // <span class="poruka"> odmah ispod polja

  if (poruka === "") {
    polje.classList.remove("greska");
  } else {
    polje.classList.add("greska");
  }
}


// 3. Provera podataka - BPMN odluka "Ispravni?"
//    Svako pravilo je jedno ograničenje atributa iz analize.
function proveriPodatke() {
  let ispravno = true;      // pretpostavka: sve je dobro, svako pravilo može da je obori

  // Ime i prezime: bar dve reči
  const ime = forma.ime.value.trim();
  if (ime.split(" ").length < 2) {
    prikaziGresku(forma.ime, "Unesite ime i prezime.");
    ispravno = false;
  } else {
    prikaziGresku(forma.ime, "");
  }

  // Email: mora da sadrži @ i tačku
  const email = forma.email.value.trim();
  if (!email.includes("@") || !email.includes(".")) {
    prikaziGresku(forma.email, "Email nije ispravan.");
    ispravno = false;
  } else {
    prikaziGresku(forma.email, "");
  }

  // Telefon: samo cifre, 9 ili 10 cifara
  const telefon = forma.telefon.value.trim();
  if (telefon.length < 9 || telefon.length > 10 || isNaN(telefon)) {
    prikaziGresku(forma.telefon, "Telefon: 9 ili 10 cifara, bez razmaka.");
    ispravno = false;
  } else {
    prikaziGresku(forma.telefon, "");
  }

  // Trening: mora biti izabran
  if (forma.trening.value === "") {
    prikaziGresku(forma.trening, "Izaberite trening.");
    ispravno = false;
  } else {
    prikaziGresku(forma.trening, "");
  }

  // Datum: mora biti izabran i ne sme biti u prošlosti
  const danas = new Date();
  danas.setHours(0, 0, 0, 0);       // poredimo samo datume, bez sati
  if (forma.datum.value === "") {
    prikaziGresku(forma.datum, "Izaberite datum.");
    ispravno = false;
  } else if (new Date(forma.datum.value) < danas) {
    prikaziGresku(forma.datum, "Datum ne može biti u prošlosti.");
    ispravno = false;
  } else {
    prikaziGresku(forma.datum, "");
  }

  // console.log(ispravno);   // provera: true ili false
  return ispravno;
}


// 7. Klik na "Rezerviši" - ceo BPMN proces
forma.addEventListener("submit", (e) => {
  e.preventDefault();               // ne šalji formu i ne osvežavaj stranicu
  // console.log("Klik na Rezerviši");   // provera: da li slušalac radi
  potvrda.textContent = "";

  if (!proveriPodatke()) {          // "Ispravni?" → ne: greške su već prikazane
    return;
  }

  // console.log("Podaci su ispravni");
});
