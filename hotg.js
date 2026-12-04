const slider = document.getElementById("episodeSlider");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const cards = document.querySelectorAll(".epibox");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        // Temporarily remove focus from every card
        cards.forEach(otherCard => {
            otherCard.classList.remove("hover-focus");
            otherCard.classList.remove("active");
        });

        // Focus the card being hovered
        card.classList.add("hover-focus");
    });

    card.addEventListener("mouseleave", () => {
        // Remove temporary hover focus
        card.classList.remove("hover-focus");

        // Restore the original slider-focused card
        updateActiveCard();
    });
});

let currentIndex = 0;
let autoSlide;

// Set the active card
function updateActiveCard() {
    cards.forEach(card => {
        card.classList.remove("active");
    });

    cards[currentIndex].classList.add("active");
}

// Move to next episode
function nextSlide() {

    currentIndex++;

    if (currentIndex >= cards.length) {
        currentIndex = 0;
    }

    const cardWidth = cards[0].offsetWidth + 20;

    slider.scrollTo({
        left: currentIndex * cardWidth,
        behavior: "smooth"
    });

    updateActiveCard();

}

// Move to previous episode
function prevSlide() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = cards.length - 1;
    }

    const cardWidth = cards[0].offsetWidth + 20;

    slider.scrollTo({
        left: currentIndex * cardWidth,
        behavior: "smooth"
    });

    updateActiveCard();

}

// Autoplay
function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
    clearInterval(autoSlide);
}

// Buttons
nextBtn.addEventListener("click", () => {
    nextSlide();
    stopAutoSlide();
    startAutoSlide();
});

prevBtn.addEventListener("click", () => {
    prevSlide();
    stopAutoSlide();
    startAutoSlide();
});

// Pause on hover
slider.addEventListener("mouseenter", stopAutoSlide);
slider.addEventListener("mouseleave", startAutoSlide);

// Initialize
updateActiveCard();
startAutoSlide();