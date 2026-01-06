let slideIndex = 0;
let slides;

document.addEventListener("DOMContentLoaded", () => {
  slides = document.querySelectorAll(".hero-image");
  showSlide(slideIndex);

  setInterval(autoSlide, 5000);
});

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

function changeSlide(direction) {
  slideIndex = (slideIndex + direction + slides.length) % slides.length;
  showSlide(slideIndex);
}

function autoSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}
const home = document.querySelector('.logo');
home.addEventListener('click', ()=>{
  window.location.href = 'index.html';
});
