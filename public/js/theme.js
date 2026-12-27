// 1. Nađi dugme i <html> element
const themeButton = document.querySelector("#theme-button");
const page = document.documentElement;

// 2. Uključi temu ("light" ili "dark") i zapamti izbor
function setTheme(theme) {
  page.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Dan" : "Noć";
  localStorage.setItem("theme", theme);
}

// 3. Kad se stranica otvori, vrati ono što je gost zadnji put izabrao
setTheme(localStorage.getItem("theme") || "light");

// 4. Na klik prebaci na suprotnu temu
themeButton.addEventListener("click", function () {
  if (page.dataset.theme === "dark") {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});