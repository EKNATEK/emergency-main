const body = document.body;
const btn = document.getElementById("toggle-darkmode");

// 1. Hent brugerens gemte tema
const saved = localStorage.getItem("theme");

if (saved === "dark") {
  body.classList.add("dark");
  if (btn) btn.checked = true;
}

// 2. Lyt efter ændringer på knappen
if (btn) {
  btn.addEventListener("change", () => {
    if (btn.checked) {
      body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      body.classList.remove("dark");
      localStorage.removeItem("theme");
    }
  });
}
