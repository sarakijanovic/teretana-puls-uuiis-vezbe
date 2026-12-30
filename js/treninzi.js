// SLUČAJ KORIŠĆENJA: "Pregleda treninge"
// Korisnička priča: Kao član, želim da vidim sve treninge sa danom, trenerom
// i cenom, kako bih izabrao onaj koji mi odgovara.

// 1. Pronađi element u koji ubacujemo kartice (isti selektor kao u CSS-u).
const lista = document.querySelector("#lista-treninga");
const brojac = document.querySelector("#brojac");

// 2. Funkcija prima NIZ treninga i od svakog pravi jednu karticu.
//    Prima niz kao parametar, da bismo istu funkciju koristili i za filter i za pretragu.
function prikaziTreninge(niz) {
  lista.innerHTML = "";                      // isprazni listu, inače bi se kartice dodavale dva puta

  niz.forEach((t) => {                       // kao foreach u C#-u
    lista.innerHTML += `
      <article class="kartica">
        <span class="oznaka">${t.kategorija}</span>
        <h3>${t.naziv}</h3>
        <ul class="detalji">
          <li>${t.dan}, ${t.vreme}</li>
          <li>Trener: ${t.trener}</li>
          <li>Trajanje: ${t.trajanje} min</li>
        </ul>
        <div class="kartica-dno">
          <span class="cena">${t.cena} din</span>
          <span class="mesta">${t.mesta} mesta</span>
        </div>
        <a href="rezervacija.html" class="dugme">Rezerviši</a>
      </article>`;
  });

  // 3. Podatak (niz) → informacija za korisnika (rečenica).
  brojac.textContent = `Prikazano ${niz.length} od ${treninzi.length} treninga`;

  // console.log(niz);   // provera: koji niz je funkcija dobila
}

// 4. Pozovi funkciju sa svim treninzima.
prikaziTreninge(treninzi);


// SLUČAJ KORIŠĆENJA: "Pretražuje treninge"

// Filter po kategoriji
const dugmad = document.querySelectorAll("#filter button");

dugmad.forEach((dugme) => {
  dugme.addEventListener("click", () => {
    dugmad.forEach((d) => d.classList.remove("aktivan"));   // skini oznaku sa svih
    dugme.classList.add("aktivan");                          // označi kliknuto

    const kategorija = dugme.dataset.kategorija;   // čita data-kategorija iz HTML-a
    // console.log(kategorija);   // provera: šta je pročitano iz data-kategorija

    if (kategorija === "sve") {
      prikaziTreninge(treninzi);
    } else {
      const izabrani = treninzi.filter((t) => t.kategorija === kategorija);
      // console.log(izabrani);   // provera: nov niz posle filter()
      prikaziTreninge(izabrani);
    }
  });
});

// Pretraga po nazivu treninga ili imenu trenera
const pretraga = document.querySelector("#pretraga");

pretraga.addEventListener("input", () => {          // "input" = na svako slovo
  const tekst = pretraga.value.toLowerCase();
  const pronadjeni = treninzi.filter((t) =>
    t.naziv.toLowerCase().includes(tekst) ||
    t.trener.toLowerCase().includes(tekst)
  );
  // console.log(tekst, pronadjeni);   // provera: šta je otkucano i šta je pronađeno
  prikaziTreninge(pronadjeni);
});
