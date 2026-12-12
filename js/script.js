// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile navigation menu after a navigation link is selected.
const navLinks = document.querySelectorAll("#navbarContent .nav-link, #navbarContent .btn-nav");
const navbarMenu = document.getElementById("navbarContent");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarMenu.classList.contains("show")) {
      const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
      menu.hide();
    }
  });
});

// Highlight the active navigation link while scrolling.
const sections = document.querySelectorAll("header[id], main section[id]");
window.addEventListener("scroll", () => {
  let currentSection = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
});
