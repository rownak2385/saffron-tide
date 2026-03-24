window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        sand: "#f2e7d5",
        ember: "#b65a3c",
        ink: "#1d1d1b",
        lagoon: "#0f4c5c",
        citrus: "#f4b942"
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["Helvetica", "Arial", "sans-serif"]
      },
      boxShadow: {
        card: "0 20px 60px rgba(15, 76, 92, 0.14)"
      }
    }
  }
};
if (window.tailwind && typeof window.tailwind.refresh === "function") {
  window.tailwind.refresh();
}

document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.querySelector("[data-mobile-menu-button]");
  var mobileMenu = document.querySelector("[data-mobile-menu]");
  var mobileLinks = document.querySelectorAll("[data-mobile-link]");

  if (!menuButton || !mobileMenu) {
    return;
  }

  function setMenuState(isOpen) {
    mobileMenu.classList.toggle("hidden", !isOpen);
    menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  menuButton.addEventListener("click", function () {
    var isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuState(false);
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      setMenuState(false);
    }
  });
});
