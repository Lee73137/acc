// Aurora Commercial Corporation V3 — shared site behavior

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const backToTop = document.querySelector(".back-to-top");

  const onScroll = () => {
    if (backToTop) backToTop.classList.toggle("show", window.scrollY > 600);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      const icon = navToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
      }
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        const icon = navToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      })
    );
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Reveal-on-scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // "Why choose Aurora" auto-rotating wave-band slides
  const slides = document.querySelectorAll(".wave-slide");
  const dots = document.querySelectorAll(".wave-dots span");
  if (slides.length > 1) {
    let active = 0;
    const show = (i) => {
      slides.forEach((s, idx) => s.style.display = idx === i ? "block" : "none");
      dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
      active = i;
    };
    show(0);
    dots.forEach((d, idx) => d.addEventListener("click", () => show(idx)));
    setInterval(() => show((active + 1) % slides.length), 5000);
  }

  // Contact form: no backend wired up yet
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = document.querySelector("#form-status");
      if (note) {
        note.textContent =
          "Thanks! This form isn't connected to email yet — please call or message us on Facebook for now.";
        note.style.color = "#2159d1";
      }
      contactForm.reset();
    });
  }

  // Newsletter box: same — decorative only for now
  const newsletterForm = document.querySelector("#newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = document.querySelector("#newsletter-status");
      if (note) note.textContent = "Thanks for your interest! Email sign-up isn't wired up yet.";
      newsletterForm.reset();
    });
  }
});
