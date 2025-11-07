document.querySelector("#HotSpot_x5F_Oje").addEventListener("click", updateInfoboxOje);

function updateInfoboxOje() {
  console.log("updateInfoboxOje");
  document.querySelector(".info-text .title").textContent = "Røde øjne";
  document.querySelector(".info-text .placeholder").textContent = "Hvis din bamse har røde øjne bla bla bla";
  document.querySelector("#efficiency").textContent = "bla";
  document.querySelector("#requirement").textContent = "øhhhhhhhm";
}

document.querySelector("#HotSpot_x5F_snude").addEventListener("click", updateInfoboxSnude);
function updateInfoboxSnude() {
  document.querySelector(".info-text .title").textContent = "Rød snude";
  document.querySelector(".info-text .placeholder").textContent = "Hvis din bamse har røde øjne bla bla bla";
  document.querySelector("#efficiency").textContent = "bla";
  document.querySelector("#requirement").textContent = "øhhhhhhhm";
}
