const cards = document.querySelector("#cards");
const details = document.querySelector("#details");

// Napravi HTML za jednu karticu
function createCard(apartment) {
  return `
    <article class="card" data-card="${apartment.id}">
      <div class="card__image">
        <img src="${apartment.image}" alt="${apartment.name}">
        <span class="card__label" hidden></span>
      </div>
      <div class="card__title">
        <h3>${apartment.name}</h3>
        <span>${apartment.price} € / noć</span>
      </div>
      <p>${apartment.short}</p>
      <p class="card__facts">Gostiju: ${apartment.guests}, ${apartment.size} m², ${apartment.beds}</p>
      <div class="card__buttons">
        <button class="button" type="button" data-book="${apartment.id}">Rezerviši</button>
        <button class="card__button" type="button" data-details="${apartment.id}">Pogledaj detalje</button>
      </div>
    </article>
  `;
}

// Prođi kroz sve apartmane i stavi kartice u stranicu
cards.innerHTML = apartments.map(createCard).join("");

// Otvori prozor sa detaljima jednog apartmana
function openDetails(id) {
  const apartment = apartments.find((item) => item.id === Number(id));
  const amenities = apartment.amenities.map((item) => `<li>${item}</li>`).join("");

  details.innerHTML = `
    <button class="details__close" type="button" aria-label="Zatvori">×</button>
    <img src="${apartment.image}" alt="${apartment.name}">
    <div class="details__text">
      <h2>${apartment.name}</h2>
      <p>${apartment.description}</p>
      <ul class="details__list">${amenities}</ul>
      <p><strong>${apartment.price} € / noć</strong></p>
      <button class="button" type="button" data-book="${apartment.id}">Rezerviši</button>
    </div>
  `;
  details.showModal();
}

// Klik na jedno od dva dugmeta u kartici
cards.addEventListener("click", function (event) {
  const detailsButton = event.target.closest("[data-details]");
  const bookButton = event.target.closest("[data-book]");

  if (detailsButton) {
    openDetails(detailsButton.dataset.details);
  }
  if (bookButton) {
    openBooking(bookButton.dataset.book);
  }
});

// Klik na prozor na zgradi otvara isti apartman
document.querySelector("#building").addEventListener("click", function (event) {
  const unit = event.target.closest(".unit");
  if (unit) {
    openDetails(unit.dataset.apartment);
  }
});

// Zatvori na X ili na klik pored prozora, a "Rezerviši" otvara kalendar
details.addEventListener("click", function (event) {
  const bookButton = event.target.closest("[data-book]");

  if (bookButton) {
    details.close();
    openBooking(bookButton.dataset.book);
  }
  if (event.target === details || event.target.closest(".details__close")) {
    details.close();
  }
});

// Poslije pretrage napiši na karticama šta je slobodno
function updateCards(freeApartments) {
  for (const apartment of apartments) {
    const card = document.querySelector(`[data-card="${apartment.id}"]`);
    const label = card.querySelector(".card__label");
    const free = freeApartments.includes(apartment);

    card.classList.toggle("busy", !free);
    label.textContent = free ? "Slobodno" : "Nije dostupno";
    label.hidden = false;
  }
}