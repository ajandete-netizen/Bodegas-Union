// ===================== CARRUSEL =====================
const track = document.getElementById("carouselTrack");
const slides = track.querySelectorAll(".carousel-slide");
const prevBtn = document.getElementById("carouselPrev");
const nextBtn = document.getElementById("carouselNext");
const dotsContainer = document.getElementById("carouselDots");

let current = 0;
let autoplay;

// Crear un punto por cada slide
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "carousel-dot";
  dot.setAttribute("aria-label", "Ir a la imagen " + (i + 1));
  dot.addEventListener("click", () => {
    goTo(i);
    restartAutoplay();
  });
  dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll(".carousel-dot");

function goTo(index) {
  // Vuelve al inicio/final al pasarse de los límites
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === current));
}

function restartAutoplay() {
  clearInterval(autoplay);
  autoplay = setInterval(() => goTo(current + 1), 5000);
}

prevBtn.addEventListener("click", () => {
  goTo(current - 1);
  restartAutoplay();
});

nextBtn.addEventListener("click", () => {
  goTo(current + 1);
  restartAutoplay();
});

goTo(0);
restartAutoplay();
