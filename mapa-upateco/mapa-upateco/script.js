const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const mapFrame = document.getElementById("mapFrame");

function searchLocation() {
  const query = searchInput.value.trim();

  if (!query) {
    searchInput.focus();
    return;
  }

  const encodedQuery = encodeURIComponent(query + ", Salta, Argentina");
  mapFrame.src = `https://maps.google.com/maps?q=${encodedQuery}&z=15&output=embed`;
}

searchButton.addEventListener("click", searchLocation);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchLocation();
  }
});
