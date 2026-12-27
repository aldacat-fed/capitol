// Privremeni podaci. U koraku 6 će ih slati server.
// busy = zauzeti termini: from je dan dolaska, to je dan odlaska

const apartments = [
  { id: 1, name: "Apartman 1", guests: 2, price: 45, busy: [{ from: "2027-01-10", to: "2027-01-15" }] },
  { id: 2, name: "Apartman 2", guests: 3, price: 55, busy: [{ from: "2027-01-12", to: "2027-01-14" }] },
  { id: 3, name: "Apartman 3", guests: 4, price: 65, busy: [] },
  { id: 4, name: "Apartman 4", guests: 5, price: 80, busy: [{ from: "2027-01-20", to: "2027-01-25" }] }
];

// Vraća true ako je apartman slobodan od dolaska do odlaska
function isFree(apartment, from, to) {
  for (const booking of apartment.busy) {
    const overlaps = from < booking.to && to > booking.from;
    if (overlaps) {
      return false;
    }
  }
  return true;
}