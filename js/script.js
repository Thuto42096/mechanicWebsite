/* =========================================================
   Ntonta Mobile Workshop — site script
   ========================================================= */
(function () {
  "use strict";

  // ---- Year stamp ----------------------------------------------------------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Mobile nav toggle ---------------------------------------------------
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  if (nav && toggle && links) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // close menu when a link is tapped
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- Brand tiles ---------------------------------------------------------
  // Logos pulled from simpleicons CDN — no local assets needed.
  const brands = [
    { name: "Toyota",        slug: "toyota" },
    { name: "Volkswagen",    slug: "volkswagen" },
    { name: "BMW",           slug: "bmw" },
    { name: "Mercedes-Benz", slug: "mercedes" },
    { name: "Audi",          slug: "audi" },
    { name: "Ford",          slug: "ford" },
    { name: "Nissan",        slug: "nissan" },
    { name: "Hyundai",       slug: "hyundai" },
    { name: "Kia",           slug: "kia" },
    { name: "Honda",         slug: "honda" },
    { name: "Mazda",         slug: "mazda" },
    { name: "Renault",       slug: "renault" },
    { name: "Peugeot",       slug: "peugeot" },
    { name: "Suzuki",        slug: "suzuki" },
    { name: "Isuzu",         slug: "isuzu" },
    { name: "Land Rover",    slug: "landrover" }
  ];

  const brandsGrid = document.getElementById("brandsGrid");
  if (brandsGrid) {
    const frag = document.createDocumentFragment();
    brands.forEach((b) => {
      const tile = document.createElement("div");
      tile.className = "brand-tile";
      tile.innerHTML =
        '<img src="https://cdn.simpleicons.org/' + b.slug + '" alt="' + b.name + ' logo" loading="lazy" />' +
        '<span>' + b.name + '</span>';
      frag.appendChild(tile);
    });
    brandsGrid.appendChild(frag);
  }

  // ---- Scroll reveal -------------------------------------------------------
  const revealTargets = document.querySelectorAll(
    ".section-head, .card, .brand-tile, .location-info, .map, .about-block, .hero-inner"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    // graceful fallback
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
})();
