// Menu mobile (hamburger) dan penanda menu aktif
const tombol = document.querySelector('header button[aria-expanded]');
const panel = document.getElementById('menu-mobile');
const menu = document.querySelectorAll('header nav a');
const garis = tombol.querySelectorAll('span span');

function bukaMenu(buka) {
  panel.hidden = !buka;
  tombol.setAttribute('aria-expanded', buka);
  garis[0].classList.toggle('translate-y-[5px]', buka);
  garis[0].classList.toggle('rotate-45', buka);
  garis[1].classList.toggle('opacity-0', buka);
  garis[2].classList.toggle('-translate-y-[5px]', buka);
  garis[2].classList.toggle('-rotate-45', buka);
}

function tandaiAktif(href) {
  menu.forEach((a) => {
    const aktif = a.getAttribute('href') === href;
    a.classList.toggle('bg-[var(--color-teal-deep)]', aktif);
    aktif ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
}

tombol.addEventListener('click', () => bukaMenu(panel.hidden));
menu.forEach((a) => a.addEventListener('click', () => {
  tandaiAktif(a.getAttribute('href'));
  bukaMenu(false);
}));

// === SCROLLSPY NAVBAR ===
const navLinks = document.querySelectorAll('header nav a[href^="#"]');
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const activeClass = "bg-[var(--color-teal-deep)]";

function updateActiveNav() {
  const scrollPosition = window.scrollY + 180;
  let currentSectionId = "";

  if (sections.length > 0 && scrollPosition < sections[0].offsetTop) {
    currentSectionId = "";
  } else {
    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    if (
      window.innerHeight + Math.round(window.scrollY) >=
      document.body.offsetHeight - 10
    ) {
      currentSectionId = sections[sections.length - 1].getAttribute("id");
    }
  }

  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href").substring(1);
    if (targetId === currentSectionId) {
      link.classList.add(activeClass);
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove(activeClass);
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

// === SCROLL REVEAL ANIMATION ===
const revealTargets = document.querySelectorAll(
  "main section .site-container > div, main section article, main section .tentang-intro-wrap"
);

// Beri class awal secara otomatis ke elemen-elemen di dalam section
revealTargets.forEach((el, index) => {
  // Lewati section Hero paling atas agar langsung terlihat saat halaman dibuka
  if (el.closest("main > section:first-child")) return;

  el.classList.add("reveal-item");

  // Tambahkan sedikit jeda berurutan untuk kartu (<article>) yang bersebelahan
  if (el.tagName === "ARTICLE") {
    const siblingArticles = Array.from(el.parentElement.children);
    const position = siblingArticles.indexOf(el);
    if (position === 1) el.classList.add("reveal-delay-1");
    if (position === 2) el.classList.add("reveal-delay-2");
    if (position >= 3) el.classList.add("reveal-delay-3");
  }
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        // Hentikan pantauan setelah muncul sekali agar tidak berkedip saat scroll naik-turun
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12, // Muncul saat 12% bagian elemen sudah masuk ke layar
    rootMargin: "0px 0px -40px 0px",
  }
);

document
  .querySelectorAll(".reveal-item")
  .forEach((el) => revealObserver.observe(el));

const navbarPill = document.getElementById("navbar-pill");
if (navbarPill) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbarPill.classList.add("navbar-liquid");
    } else {
      navbarPill.classList.remove("navbar-liquid");
    }
  }, { passive: true });
}