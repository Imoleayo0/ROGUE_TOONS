document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("ready");

  const xUrl = "https://x.com/RogueToons";
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector("#primary-nav");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll('a[href="#mint"]').forEach((link) => {
    link.addEventListener("click", () => {
      history.replaceState(null, "", "#mint");
    });
  });

  document.querySelectorAll('a[href*="x.com/RogueToons"]').forEach((link) => {
    link.setAttribute("href", xUrl);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
});
