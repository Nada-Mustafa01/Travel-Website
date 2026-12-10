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