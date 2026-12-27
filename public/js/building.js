// Učita SVG crtež i stavi ga u stranicu,
// da bismo mogli da palimo prozore pomoću CSS-a
async function loadDrawing(file, selector) {
  const response = await fetch(file);
  document.querySelector(selector).innerHTML = await response.text();
}

loadDrawing("img/planine.svg", "#sky");
loadDrawing("img/zgrada.svg", "#building");

// Upali svjetlo u slobodnim, spusti roletne u zauzetim apartmanima
function updateLights(freeApartments) {
  for (const apartment of apartments) {
    const unit = document.querySelector(`[data-apartment="${apartment.id}"]`);
    const free = freeApartments.includes(apartment);

    unit.classList.toggle("free", free);
    unit.classList.toggle("busy", !free);
  }
}