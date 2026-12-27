const searchForm = document.querySelector("#search-form");
const dateFrom = document.querySelector("#date-from");
const dateTo = document.querySelector("#date-to");
const guests = document.querySelector("#guests");
const searchResult = document.querySelector("#search-result");

// Današnji datum u obliku 2027-01-31. Prošli dani se ne mogu izabrati.
dateFrom.min = new Date().toLocaleDateString("sv-SE");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();   // ne osvježavaj stranicu

  if (dateTo.value <= dateFrom.value) {
    searchResult.textContent = "Odlazak mora biti poslije dolaska.";
    return;
  }

  // Ostavi samo apartmane koji su slobodni i dovoljno veliki
  const freeApartments = apartments.filter(function (apartment) {
    const bigEnough = apartment.guests >= Number(guests.value);
    return bigEnough && isFree(apartment, dateFrom.value, dateTo.value);
  });

  updateLights(freeApartments);
  updateCards(freeApartments);

  if (freeApartments.length === 0) {
    searchResult.textContent = "Za ove datume nema slobodnih apartmana.";
  } else {
    const names = freeApartments.map((apartment) => apartment.name);
    searchResult.textContent = "Slobodno: " + names.join(", ");
  }
});