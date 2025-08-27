document.addEventListener("DOMContentLoaded", function () {
  const images = Array.from(document.querySelectorAll(".gallery img"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.querySelector(".lightbox .close");
  const prevBtn = document.querySelector(".lightbox .prev");
  const nextBtn = document.querySelector(".lightbox .next");

  let currentIndex = 0;
  let zoomLevel = 1;

  function updateZoom() {
    lightboxImg.style.transform = `scale(${zoomLevel})`;
  }

  function showImage(index) {
    const img = images[index];
    if (!img) return;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    caption.textContent = img.alt || "Gambar";
    currentIndex = index;

    zoomLevel = 1;
    updateZoom();

    lightbox.style.display = "flex";
    setTimeout(() => {
      lightbox.classList.add("show");
    }, 10);
  }

  // Klik gambar galeri
  images.forEach((img, i) => {
    img.addEventListener("click", () => {
      showImage(i);
    });
  });

  // Tutup lightbox
  function closeLightbox() {
    lightbox.classList.remove("show");
    setTimeout(() => {
      lightbox.style.display = "none";
      lightboxImg.src = "";
      caption.textContent = "";
      zoomLevel = 1;
      updateZoom();
    }, 300);
  }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target !== lightboxImg && e.target !== nextBtn && e.target !== prevBtn) {
      closeLightbox();
    }
  });

  // Navigasi
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % images.length;
    showImage(nextIndex);
  });

  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(prevIndex);
  });

  // Scroll untuk zoom
  lightboxImg.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      zoomLevel += 0.1;
    } else {
      zoomLevel = Math.max(1, zoomLevel - 0.1);
    }
    updateZoom();
  });

  // Navigasi pakai keyboard
  document.addEventListener("keydown", function (e) {
    if (lightbox.style.display === "flex") {
      if (e.key === "ArrowRight") {
        showImage((currentIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft") {
        showImage((currentIndex - 1 + images.length) % images.length);
      } else if (e.key === "Escape") {
        closeLightbox();
      }
    }
  });
});
// Hero Slider Otomatis
let slides = document.querySelectorAll('.slide');
let currentSlide = 0;

setInterval(() => {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}, 5000);
// Tombol Back to Top
const backToTop = document.getElementById("backToTop");

window.onscroll = function () {
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
};

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
// Animasi transisi halaman masuk
window.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("page-loaded");
});
const links = document.querySelectorAll("a[href]");

links.forEach(link => {
  link.addEventListener("click", function (e) {
    const target = link.getAttribute("href");

    if (target && !target.startsWith("#") && !link.hasAttribute("target")) {
      e.preventDefault();
      document.body.classList.remove("page-loaded");

      setTimeout(() => {
        window.location.href = target;
      }, 300);
    }
  });
});
// Ripple Effect on Button Click
document.querySelectorAll(".ripple-button").forEach(button => {
  button.addEventListener("click", function (e) {
    const circle = document.createElement("span");
    circle.classList.add("ripple");

    const rect = button.getBoundingClientRect();
    circle.style.left = `${e.clientX - rect.left}px`;
    circle.style.top = `${e.clientY - rect.top}px`;

    this.appendChild(circle);

    setTimeout(() => {
      circle.remove();
    }, 600);
  });
});
