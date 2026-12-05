
document.addEventListener("DOMContentLoaded", function () {

  // Animation des cartes
  const cards = document.querySelectorAll(".info-card");

  cards.forEach((card, index) => {
    card.style.animation = `fadeUp 0.7s ease ${index * 0.15}s both`;
  });

});
