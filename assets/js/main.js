document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const nav = document.getElementById("main-nav");
const toggle = document.querySelector(".nav-toggle");

const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const setNav = (open) => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
};

toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setNav(false)));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

const searchInput = document.getElementById("class-search");
if (searchInput) {
  const cards = Array.from(document.querySelectorAll("#class-grid .class-card"));
  const countEl = document.getElementById("catalog-count");
  const emptyEl = document.getElementById("catalog-empty");

  const filterClasses = () => {
    const q = searchInput.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const title = (card.dataset.title || card.querySelector("h3")?.textContent || "").toLowerCase();
      const match = !q || title.includes(q);
      card.hidden = !match;
      if (match) visible += 1;
    });

    if (countEl) countEl.innerHTML = `Menampilkan <strong>${visible}</strong> kelas`;
    if (emptyEl) emptyEl.hidden = visible > 0;
  };

  searchInput.addEventListener("input", filterClasses);
}