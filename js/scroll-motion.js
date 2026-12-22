(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    document.documentElement.classList.add("reduced-motion");
    return;
  }

  document.documentElement.classList.add("scroll-motion-ready");

  const targets = document.querySelectorAll(
    "main > section, main > article, main > div, .feature-card, .card, .stat, .review-card"
  );

  targets.forEach((target, index) => {
    if (
      !target.classList.contains("inquiry-bar") &&
      !target.classList.contains("facebook-gallery-item") &&
      !target.classList.contains("facebook-gallery-section")
    ) {
      target.classList.add("reveal");
      target.classList.add(index % 2 === 0 ? "reveal-left" : "reveal-right");
      target.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  targets.forEach((target) => observer.observe(target));

  const hero = document.querySelector(".hero");
  const pageBanner = document.querySelector(".page-banner");

  let ticking = false;
  function updateScrollMedia() {
    const y = window.scrollY;
    if (hero) {
      hero.style.setProperty("--hero-scroll-offset", `${Math.min(y * 0.16, 90)}px`);
    }
    if (pageBanner) {
      pageBanner.style.setProperty("--banner-scroll-offset", `${Math.min(y * 0.08, 45)}px`);
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollMedia);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateScrollMedia();
})();
