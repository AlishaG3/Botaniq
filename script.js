document.addEventListener("DOMContentLoaded", () => {
    const stepCards = document.querySelectorAll(".step-card");
    const navDots = document.querySelectorAll(".nav-dot");

    const highlightStep = (index) => {
        stepCards.forEach((card, i) => {
            card.classList.toggle("active", i === index);
        });
        navDots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
        });
    };

    navDots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            highlightStep(index);
            stepCards[index].scrollIntoView({ behavior: "smooth", block: "center" });
        });
    });

    highlightStep(0);
});
