const bookingDialog = document.querySelector("#booking");
const bookingTitle = document.querySelector("#booking-title");
const bookingGuests = document.querySelector("#booking-guests");
const bookingPrice = document.querySelector("#booking-price");

// Otvori prozor za rezervaciju jednog apartmana
function openBooking(id) {
  const apartment = apartments.find((item) => item.id === Number(id));

  booking.apartment = apartment;
  booking.from = "";
  booking.to = "";

  // Ako je gost već izabrao datume gore u pretrazi, iskoristi ih
  const from = dateFrom.value;
  const to = dateTo.value;
  if (from >= getToday() && to > from && isFree(apartment, from, to)) {
    booking.from = from;
    booking.to = to;
  }

  // Kalendar počinje od mjeseca dolaska, ili od ovog mjeseca
  const start = booking.from || getToday();
  visibleMonth = start.slice(0, 8) + "01";

  bookingTitle.textContent = apartment.name;
  fillGuests(apartment);
  drawCalendar();
  drawPrice();
  bookingDialog.showModal();
}

// Ponudi samo onoliko gostiju koliko stane u apartman
function fillGuests(apartment) {
  let html = "";
  for (let number = 1; number <= apartment.guests; number++) {
    html += `<option>${number}</option>`;
  }
  bookingGuests.innerHTML = html;
  bookingGuests.value = Math.min(Number(guests.value), apartment.guests);
}

// Izračunaj i prikaži cijenu
function drawPrice() {
  const price = booking.apartment.price;

  if (!booking.to) {
    bookingPrice.innerHTML = `<p>${price} € / noć</p>`;
    return;
  }

  const nights = countNights(booking.from, booking.to);
  const total = nights * price;

  bookingPrice.innerHTML = `
    <p>${nightsText(nights)} × ${price} €</p>
    <p class="booking__total">Ukupno <strong>${total} €</strong></p>
  `;
}

document.querySelector("#booking-close").addEventListener("click", function () {
  bookingDialog.close();
});