const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuButton && navbar) {
  menuButton.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });
}

const searchInput = document.querySelector("#ulos-search");
const searchableItems = document.querySelectorAll(".searchable-item");
const emptyMessage = document.querySelector(".empty-message");

if (searchInput && searchableItems.length) {
  searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.trim().toLocaleLowerCase("id");
    let visibleCount = 0;

    searchableItems.forEach((item) => {
      const isMatch = item.textContent.toLocaleLowerCase("id").includes(keyword);
      item.hidden = !isMatch;
      if (isMatch) visibleCount += 1;
    });

    if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
  });
}

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const closeLightbox = lightbox?.querySelector(".lightbox-close");

document.querySelectorAll("[data-gallery-image]").forEach((button) => {
  button.addEventListener("click", () => {
    const imagePath = button.dataset.galleryImage;

    if (lightbox && lightboxImage) {
      lightboxImage.src = imagePath;
      lightboxImage.alt = button.textContent.trim() || "Foto Ulos";
      lightbox.showModal();
    }
  });
});

if (closeLightbox && lightbox) {
  closeLightbox.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const status = contactForm.querySelector(".form-status");
    if (status) status.textContent = "Terima kasih. Formulir contoh berhasil diperiksa di browser.";

    contactForm.reset();
  });
}
const formulirKontak = document.querySelector(".form-kontak");

if (formulirKontak) {
    formulirKontak.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = formulirKontak.querySelector('[name="nama"]');
        const email = formulirKontak.querySelector('[name="email"]');
        const pesan = formulirKontak.querySelector('[name="pesan"]');

        if (!nama || !email || !pesan) {
            alert("Formulir belum memiliki kolom yang lengkap.");
            return;
        }

        if (
            nama.value.trim() === "" ||
            email.value.trim() === "" ||
            pesan.value.trim() === ""
        ) {
            alert("Silakan lengkapi semua kolom.");
            return;
        }

        alert("Terima kasih, formulir berhasil diperiksa.");
        formulirKontak.reset();
    });
}
