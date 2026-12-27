// Privremeni podaci. U koraku 6 će ih slati server.
// Cijene, kvadrature i opisi su primjeri dok ne stignu pravi.
// busy = zauzeti termini: from je dan dolaska, to je dan odlaska

const apartments = [
  {
    id: 1,
    name: "Apartman 1",
    short: "Miran studio za dvoje",
    description: "Kompaktan prostor u kojem je sve nadohvat ruke. Dobar izbor za par ili poslovno putovanje.",
    image: "img/apartman-1.svg",
    guests: 2,
    size: 32,
    beds: "1 bračni krevet",
    price: 45,
    amenities: ["Wi-Fi", "Klima", "Kuhinja", "TV", "Radni sto"],
    busy: [{ from: "2027-01-10", to: "2027-01-15" }]
  },
  {
    id: 2,
    name: "Apartman 2",
    short: "Dnevna soba okrenuta gradu",
    description: "Odvojena spavaća soba i udoban kauč na razvlačenje.",
    image: "img/apartman-2.svg",
    guests: 3,
    size: 44,
    beds: "1 bračni krevet, 1 kauč",
    price: 55,
    amenities: ["Wi-Fi", "Klima", "Kuhinja", "TV", "Aparat za kafu"],
    busy: [{ from: "2027-01-12", to: "2027-01-14" }]
  },
  {
    id: 3,
    name: "Apartman 3",
    short: "Za porodicu i duži boravak",
    description: "Velika trpezarija, puna kuhinja i mašina za veš.",
    image: "img/apartman-3.svg",
    guests: 4,
    size: 56,
    beds: "1 bračni i 2 odvojena kreveta",
    price: 65,
    amenities: ["Wi-Fi", "Klima", "Kuhinja", "TV", "Mašina za veš"],
    busy: []
  },
  {
    id: 4,
    name: "Apartman 4",
    short: "Najveći apartman u kući",
    description: "Prostran apartman sa dvije spavaće sobe i mnogo svjetla.",
    image: "img/apartman-4.svg",
    guests: 5,
    size: 68,
    beds: "2 bračna kreveta, 1 kauč",
    price: 80,
    amenities: ["Wi-Fi", "Klima", "Kuhinja", "TV", "Mašina za veš", "Fen"],
    busy: [{ from: "2027-01-20", to: "2027-01-25" }]
  }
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