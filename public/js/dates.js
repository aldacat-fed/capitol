// Pomoćne funkcije za datume.
// Datum svuda čuvamo kao tekst: "2027-01-31"

const monthNames = [
  "januar", "februar", "mart", "april", "maj", "jun",
  "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"
];

// Pretvori JavaScript datum u tekst "2027-01-31"
function toDateText(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getToday() {
  return toDateText(new Date());
}

// addDays("2027-01-31", 1) vraća "2027-02-01"
function addDays(dateText, days) {
  const date = new Date(dateText + "T12:00");
  date.setDate(date.getDate() + days);
  return toDateText(date);
}

// Koliko je noći između dva datuma
function countNights(from, to) {
  const oneDay = 24 * 60 * 60 * 1000;   // dan u milisekundama
  const difference = new Date(to + "T12:00") - new Date(from + "T12:00");
  return Math.round(difference / oneDay);
}

// "2027-01-12" postaje "12. januar"
function formatDate(dateText) {
  const parts = dateText.split("-");
  const month = monthNames[Number(parts[1]) - 1];
  return `${Number(parts[2])}. ${month}`;
}

// 1 noć, 2 noći, 21 noć
function nightsText(number) {
  const isOne = number % 10 === 1 && number % 100 !== 11;
  return number + (isOne ? " noć" : " noći");
}