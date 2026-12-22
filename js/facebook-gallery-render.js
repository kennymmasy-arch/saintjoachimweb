(function () {
  const gallery = document.getElementById("facebook-gallery");
  if (!gallery || !Array.isArray(facebookPhotos)) return;

  const fragment = document.createDocumentFragment();
  const photos = facebookPhotos.slice(0, 100).map((src) =>
    src.replace(/&ctp=s\d+x\d+(?=&|$)/, "")
  );

  photos.forEach((src, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item facebook-gallery-item";
    figure.tabIndex = 0;
    figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", "Open photo");

    const image = document.createElement("img");
    image.src = src;
    image.alt = "";
    image.loading = "eager";
    image.decoding = "async";
    image.setAttribute("draggable", "false");

    figure.appendChild(image);
    fragment.appendChild(figure);

    const openPhoto = () => openLightbox(index);
    figure.addEventListener("click", openPhoto);
    figure.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPhoto();
      }
    });
  });

  gallery.appendChild(fragment);

  const lightbox = document.createElement("div");
  lightbox.className = "photo-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Photo viewer");
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close photo viewer">&times;</button>
    <button class="lightbox-prev" type="button" aria-label="Previous photo">&#8249;</button>
    <div class="lightbox-stage"><img class="lightbox-image" alt="" /></div>
    <button class="lightbox-next" type="button" aria-label="Next photo">&#8250;</button>
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector(".lightbox-image");
  let activeIndex = 0;

  function showPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    lightboxImage.src = photos[activeIndex];
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.classList.add("is-open");
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  window.openLightbox = openLightbox;

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    lightboxImage.removeAttribute("src");
  }

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showPhoto(activeIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(activeIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
    if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
  });
})();
