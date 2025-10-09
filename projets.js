// Animation burger menu
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});



// Liste des images
const imgUrls = [
  "https://i.imgur.com/wxVVOlw.jpeg",
  "https://i.imgur.com/dOR6PVP.jpeg",
  "https://i.imgur.com/7treL6I.jpeg",
  "https://i.imgur.com/xkmHRan.jpeg",
];
let current = 0; // index de l'image centrale

// Déclare track et isAnimating
const track = document.querySelector(".carousel-track");
let isAnimating = false;


 function updateCarousel() {
  // Animation fade out
  track.style.opacity = "0.2";
  isAnimating = true;

  setTimeout(() => {
    track.innerHTML = "";

    // indices des images à afficher
    const left = (current - 1 + imgUrls.length) % imgUrls.length;
    const center = current;
    const right = (current + 1) % imgUrls.length;

    // Image gauche
    const imgLeft = document.createElement("img");
    imgLeft.src = imgUrls[left];
    imgLeft.className = "carousel-img";
    imgLeft.alt = `Image ${left + 1}`;
    track.appendChild(imgLeft);

    // Image centre
    const imgCenter = document.createElement("img");
    imgCenter.src = imgUrls[center];
    imgCenter.className = "carousel-img center";
    imgCenter.alt = `Image ${center + 1}`;
    track.appendChild(imgCenter);

    // Image droite
    const imgRight = document.createElement("img");
    imgRight.src = imgUrls[right];
    imgRight.className = "carousel-img";
    imgRight.alt = `Image ${right + 1}`;
    track.appendChild(imgRight);

    // Animation fade in
    track.style.opacity = "1";
    isAnimating = false;
  }, 300); // durée du fade-out (0.3s)
}

// Navigation : empêcher le spam pendant l'animation
document.querySelector(".next").onclick = () => {
  if (isAnimating) return;
  current = (current + 1) % imgUrls.length;
  updateCarousel();
};

document.querySelector(".prev").onclick = () => {
  if (isAnimating) return;
  current = (current - 1 + imgUrls.length) % imgUrls.length;
  updateCarousel();
};


// Initial display
updateCarousel();

document.querySelector(".next").onclick = () => {
  if (isAnimating) return;
  current = (current + 1) % imgUrls.length;
  updateCarousel();
};
document.querySelector(".prev").onclick = () => {
  if (isAnimating) return;
  current = (current - 1 + imgUrls.length) % imgUrls.length;
  updateCarousel();
};
updateCarousel();
