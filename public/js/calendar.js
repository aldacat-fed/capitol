const calendarDays = document.querySelector("#calendar-days");
const calendarHint = document.querySelector("#calendar-hint");
const monthName = document.querySelector("#month-name");
const prevMonth = document.querySelector("#prev-month");
const nextMonth = document.querySelector("#next-month");

// Ovdje pamtimo šta je gost izabrao
const booking = { apartment: null, from: "", to: "" };

// Prvi dan mjeseca koji se vidi, npr. "2027-01-01"
let visibleMonth = "";

// Smije li gost da klikne na ovaj dan?
function canPick(day) {
  if (day < getToday()) {
    return false;
  }

  // Dolazak je izabran, sada biramo odlazak: sve noći do tada moraju biti slobodne
  const choosingEnd = booking.from && !booking.to && day > booking.from;
  if (choosingEnd) {
    return isFree(booking.apartment, booking.from, day);
  }

  // Biramo dolazak: ta jedna noć mora biti slobodna
  return isFree(booking.apartment, day, addDays(day, 1));
}

// Koju CSS klasu dobija dan
function dayClass(day) {
  if (day === booking.from || day === booking.to) {
    return "selected";
  }
  if (booking.to && day > booking.from && day < booking.to) {
    return "between";
  }
  return "";
}

function drawCalendar() {
  const year = Number(visibleMonth.slice(0, 4));
  const month = Number(visibleMonth.slice(5, 7));

  // Dan 0 sljedećeg mjeseca je posljednji dan ovog mjeseca
  const daysInMonth = new Date(year, month, 0).getDate();

  // getDay() broji od nedjelje. Ovako je ponedjeljak 0, a nedjelja 6.
  const firstWeekday = (new Date(year, month - 1, 1).getDay() + 6) % 7;

  // Prazna mjesta prije prvog dana u mjesecu
  let html = "<span></span>".repeat(firstWeekday);

  for (let number = 1; number <= daysInMonth; number++) {
    const day = addDays(visibleMonth, number - 1);
    const disabled = canPick(day) ? "" : "disabled";
    html += `<button type="button" data-day="${day}" class="${dayClass(day)}" ${disabled}>${number}</button>`;
  }

  calendarDays.innerHTML = html;
  monthName.textContent = `${monthNames[month - 1]} ${year}.`;
  prevMonth.disabled = visibleMonth <= getToday();

  if (!booking.from) {
    calendarHint.textContent = "Izaberite dan dolaska";
  } else if (!booking.to) {
    calendarHint.textContent = "Sada izaberite dan odlaska";
  } else {
    calendarHint.textContent = `${formatDate(booking.from)} – ${formatDate(booking.to)}`;
  }
}

// Klik na dan
calendarDays.addEventListener("click", function (event) {
  const button = event.target.closest("[data-day]");
  if (!button) {
    return;
  }

  const day = button.dataset.day;
  const startAgain = !booking.from || booking.to || day <= booking.from;

  if (startAgain) {
    booking.from = day;
    booking.to = "";
  } else {
    booking.to = day;
  }

  drawCalendar();
  drawPrice();
});

// Strelice za mjesec
function changeMonth(step) {
  const date = new Date(visibleMonth + "T12:00");
  date.setMonth(date.getMonth() + step);
  visibleMonth = toDateText(date);
  drawCalendar();
}

prevMonth.addEventListener("click", function () {
  changeMonth(-1);
});

nextMonth.addEventListener("click", function () {
  changeMonth(1);
});