document.addEventListener("DOMContentLoaded", function () {

  const track = document.querySelector(".card-row");
  const cards = document.querySelectorAll(".card-column");

  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  let currentIndex = 0;

  // ✅ Decide how many cards to show using if-else
  function getVisibleCards() {
    if (window.innerWidth <= 767) {
      return 2;
    } else {
      return 4;
    }
  }

  // ✅ Move the cards
  function updateCarousel() {
    const cardWidth = cards[0].offsetWidth + 14; // include gap
    const maxIndex = cards.length - getVisibleCards();

    if (currentIndex < 0) currentIndex = 0;
    if (currentIndex > maxIndex) currentIndex = maxIndex;

    track.style.transform = "translateX(-" + (currentIndex * cardWidth) + "px)";
  }

  // ✅ Next button
  nextBtn.addEventListener("click", function () {
    currentIndex++;
    updateCarousel();
  });

  // ✅ Previous button
  prevBtn.addEventListener("click", function () {
    currentIndex--;
    updateCarousel();
  });

  // ✅ Recalculate on resize
  window.addEventListener("resize", function () {
    updateCarousel();
  });

  // Initial position
  updateCarousel();

});
