// ===== NAVBAR ACTIVE LINK =====

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ===== ABOUT SECTION ANIMATION =====

window.addEventListener("load", function() {

    const aboutSection = document.querySelector(".about-section");

    aboutSection.style.opacity = "0";

    setTimeout(function() {

        aboutSection.style.transition = "opacity 1.5s ease";

        aboutSection.style.opacity = "1";

    }, 200);

});


// ===== WHY CHOOSE US CARDS =====

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", function() {

        this.style.transform = "scale(1.05)";

        setTimeout(() => {

            this.style.transform = "scale(1)";

        }, 300);

    });

});


// ===== WELCOME MESSAGE =====

window.addEventListener("load", function() {

    console.log("Welcome to Egypt Travel!");

});