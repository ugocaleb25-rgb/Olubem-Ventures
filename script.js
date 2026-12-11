// Olubem Ventures shared JavaScript
// This file is used by every page. Each feature checks that its elements exist
// before attaching events, so pages without a search box or product cards work too.

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation menu
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    // Keep the button's accessibility state in sync with the menu.
    menuToggle.setAttribute("aria-controls", "mainNav");
    menuToggle.setAttribute("aria-expanded", "false");

    const closeMenu = () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      menuToggle.textContent = "☰";
    };

    const openMenu = () => {
      mainNav.classList.add("open");
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation menu");
      menuToggle.textContent = "✕";
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.contains("open");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close the mobile menu after a navigation link is selected.
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Allow keyboard users to close the menu with Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mainNav.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Product/category search (only runs on pages that contain these elements).
  const searchInput = document.querySelector(".search input");
  const categoryCards = document.querySelectorAll(".category-card");

  if (searchInput && categoryCards.length > 0) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();

      categoryCards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();
        card.hidden = !cardText.includes(query);
      });
    });
  }
});
