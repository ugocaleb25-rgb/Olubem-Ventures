const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));

const searchInput = document.querySelector(".search input");
const categoryCards = document.querySelectorAll(".category-card");
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  categoryCards.forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(query) ? "" : "none";
  });
});
