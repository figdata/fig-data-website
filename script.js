// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("nav-open");
  });
}

// Scroll-reveal for sections, respects reduced-motion via CSS transition-duration override
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Header logo rolls like a little wheel as you scroll, with a slight
// bob and a gentle squash/stretch for a bit of personality.
const headerLogo = document.querySelector(".logo .logo-mark");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (headerLogo && !prefersReducedMotion) {
  let scrollTicking = false;

  const updateLogoSpin = () => {
    const rotation = (window.scrollY * 0.7) % 360;
    const bob = Math.sin(window.scrollY * 0.02) * 3;
    headerLogo.style.transform = `rotate(${rotation}deg) translateY(${bob}px)`;
    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(updateLogoSpin);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
}